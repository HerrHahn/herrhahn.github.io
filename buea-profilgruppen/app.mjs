import {profiles,labels,ranks,dates,flags,optionsFor,minor,visible,todayInHesse,blank,reviewStates,steps,fields,isOptional,sample,normalize,validate,settings,propose,demoRows,validPlan} from './schema.mjs?v=aufnahme-1';
import {languages,translate} from './lang.mjs?v=aufnahme-1';
import {apiOrigin} from './config.mjs?v=aufnahme-1';
const main=document.querySelector('main'), langSelect=document.querySelector('#lang');
const key='vbs-buea-demo-v1';
const $=(s,root=main)=>root.querySelector(s);
const e=value=>String(value??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const t=k=>translate(lang,k);
const arr=v=>Array.from(v);
const directionArrow='<svg class="arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
function getLocal(k,fallback){try{return JSON.parse(sessionStorage.getItem(k))??fallback;}catch{return fallback;}}
function putLocal(k,v){try{sessionStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}}
let lang=getLocal(key+'-language','de'); if(!languages.includes(lang))lang='de';
let unavailable=false,cloud=false,live=false,source='local',token='',step=0,draft={...sample},errors=[],status='',saving=false,complete=false,submitted=null,receipt=crypto.randomUUID();
let admin=null, dirty=false,configDirty=false,search='',detailId='',adminStatus='',adminBusy=false;
const demo=getLocal(key,{rows:[],plan:null});
demo.reviews??={};
let filterState='';
function href(path){return apiOrigin.replace(/\/$/,'')+path;}
async function request(path,method='GET',body,auth=false){
 const headers={};if(body!==undefined)headers['Content-Type']='application/json';if(auth)headers.Authorization='Bearer '+token;
 const r=await fetch(href(path),{method,headers,cache:'no-store',credentials:'omit',body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(10000)});
 if(!r.ok){const err=new Error(String(r.status));err.code=r.status;throw err;}
 return r.json();
}
function localAdmin(){const rows=[...demoRows(),...demo.rows].map(row=>({...row,review:demo.reviews[row.id]?.state||'received',reviewVersion:demo.reviews[row.id]?.version||0})),p=demo.plan;return {rows,groups:p?.groups||settings(4),placed:p?.placed||{},version:0,count:rows.length};}
function selectOptions(items,current){return items.map(v=>'<option value="'+e(v)+'"'+(v===current?' selected':'')+'>'+e(t(v))+'</option>').join('');}
function common(){
 document.title=t('title1')+' '+t('title2')+' · BÜA | VBS Lauterbach';document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';langSelect.value=lang;langSelect.setAttribute('aria-label',t('language'));
 document.querySelector('#skip').textContent=t('skip');document.querySelector('#footname').innerHTML='<span>'+e(t('schoolName'))+'</span> <a class="footlink" href="#leitung">'+e(t('management'))+'</a>';
 const manage=document.querySelector('#manageLink');manage.textContent=t(route()==='form'?'management':'form');manage.href=route()==='form'?'#leitung':'#form';
}
function route(){return ({'#planung':'preview','#leitung':'admin','#form':'form'})[location.hash]||'form';}
function focusHeading(){const h=$('[data-focus]');if(h){h.focus({preventScroll:true});h.scrollIntoView({block:'nearest'});}}
function hero(){return '<section class="hero"><div class="wrap"><div class="heroText"><p class="kicker">'+e(t('eyebrow'))+'</p><h1>'+e(t('title1'))+' <em>'+e(t('title2'))+'</em></h1><p>'+e(t('intro'))+'</p></div><div class="heroArt"><img src="./assets/campus.webp" alt="" width="1200" height="484" fetchpriority="high"></div></div></section>';}
const formUrl='https://www.vogelsbergschule.de/fileadmin/downloads/Anmeldeformulare/20260924_Anmeldung_B%C3%9CA.pdf';
const contactKeys={Role:'roleLabel',First:'first',Last:'last',Address:'addressLabel',Street:'street',Zip:'zip',Town:'town',Mail:'mailContact',PhoneOK:'guardianPhoneOK',Phone:'phone',Mobile:'mobile'};
function fieldLabel(key) {
 const match=/^g([12])(.*)$/.exec(key);
 return match?t(contactKeys[match[2]]):t(key);
}
function display(key,value,data) {
 if(!value)return '—';
 if(optionsFor(key,data)||flags.includes(key))return t(value);
 if(dates.includes(key))return new Intl.DateTimeFormat(lang,{dateStyle:'medium',timeZone:'UTC'}).format(new Date(value+'T12:00:00Z'));
 return value;
}
function field(key) {
 const v=draft[key]||'',isErr=errors.includes(key),id='v-'+key;
 const opts=optionsFor(key,draft), opt=isOptional(key,draft);
 const attrs=`id="${id}" name="${key}" ${opt?'':'required'} aria-invalid="${isErr}" ${isErr?'aria-describedby="err-'+key+'"':''}`;
 const error=isErr?`<p class="error" id="err-${key}">${e(t('invalid'))}</p>`:'';
 const badge=opt?' <small>('+e(t('optional'))+')</small>':'';
 let element;
 if(flags.includes(key)){
   return `<div class="field wide check"><label for="${id}"><input type="checkbox" ${attrs} ${v==='yes'?'checked':''}><span>${e(fieldLabel(key))}${badge}</span></label>${key==='contactOK'?'<p class="consentHelp">'+e(t('contactHelp'))+'</p>':''}</div>`;
 }
 if(opts){
   const ranked=ranks.find(keys=>keys.includes(key));
   const used=ranked?ranked.slice(0,ranked.indexOf(key)).map(other=>draft[other]):[];
   element=`<select ${attrs}><option value="">${e(t('empty'))}</option>${opts.map(o=>`<option value="${e(o)}" ${o===v?'selected':''} ${used.includes(o)?'disabled':''}>${e(t(o))}</option>`).join('')}</select>`;
 }else{
   const type=dates.includes(key)?'date':key==='english'?'number':/email|Mail$/.test(key)?'email':/phone|mobile|Phone$|Mobile$/.test(key)?'tel':'text';
   const limits=type==='date'?`min="1900-01-01" max="${todayInHesse()}"`:type==='number'?'inputmode="numeric" min="0" max="15" step="1"':'maxlength="140"';
   element=`<input type="${type}" ${attrs} ${limits} value="${e(v)}">`;
 }
 const wide=!!opts||['school','street','club'].includes(key);
 return `<div class="field ${wide?'wide':''}"><label for="${id}">${e(fieldLabel(key))}${badge}</label>${element}${error}</div>`;
}
const groupTitles={g1Role:'contactOne',g2Role:'contactTwo',area1:'officialAreas',profile:'internalProfiles'};
function formFields(keys){
 return keys.filter(k=>visible(k,draft)).map(k=>(groupTitles[k]?`<h3 class="fieldGroup wide">${e(t(groupTitles[k]))}</h3>`:'')+field(k)).join('');
}
function summary(keys,data){
 return keys.filter(k=>visible(k,data)&&data[k]!==undefined&&(!flags.includes(k)||data[k]==='yes'||k==='application')).map(k=>
   (groupTitles[k]?`<div class="wide summarySub"><dt>${e(t(groupTitles[k]))}</dt></div>`:'')+
   `<div><dt>${e(fieldLabel(k))}</dt><dd dir="auto">${e(display(k,data[k],data))}</dd></div>`).join('');
}
function groupedSummary(data,edit=false){
 return steps.slice(0,-1).map((keys,i)=>`<section class="review"><div class="reviewHead"><h3>${e(t(labels[i]))}</h3>${edit?`<button class="textbutton" type="button" data-edit="${i}">${e(t('editStep'))}</button>`:''}</div><dl class="confirmList">${summary(keys,data)||'<div><dd>'+e(t('noStored'))+'</dd></div>'}</dl></section>`).join('');
}
function paperNote(){
 return `<section class="paperNote"><h3>${e(t('paperHead'))}</h3><p>${e(t('paperText'))}</p><a href="${formUrl}" target="_blank" rel="noopener noreferrer">${e(t('schoolForm'))}</a></section>`;
}
function goToStep(index) {
 if(saving)return;
 step=index;errors=[];status='';render();focusHeading();
}
function formView(){
 if(complete){
  main.innerHTML=hero()+`<section class="wrap"><div class="success"><h2 tabindex="-1" data-focus>${e(t(live?'successLive':'success'))}</h2><p>${e(t(submitted==='cloud'?'successCloud':'successLocal'))}</p>${paperNote()}<div class="adminActions"><button class="btn primary" id="restart">${e(t(live?'restartLive':'restart'))}</button>${!live?'<a class="btn" href="#planung">'+e(t('adminDemo'))+'</a>':''}</div></div></section>`;
  $('#restart').onclick=()=>{resetDraft();render();focusHeading();};return;
 }
 const last=step===steps.length-1;
 const description=step===1?(minor(draft)?'familyMinor':'familyAdult'):labels[step]+'Desc';
 const bar='<div class="progressline" aria-hidden="true">'+labels.map((_,i)=>'<i class="'+(i===step?'current':i<step?'active':'')+'"></i>').join('')+'</div>';
 const side='<aside class="side"><h3>'+e(t('overview'))+'</h3><ol>'+labels.map((l,i)=>'<li class="'+(i===step?'active':i<step?'done':'')+'"><span>'+(i<step?'✓':i+1)+'</span>'+e(t(l))+'</li>').join('')+'</ol><p>'+e(t('grouping'))+'</p>'+(!live?'<a class="inlineLink" href="#planung">'+e(t('preview'))+'</a>':'')+'</aside>';
 const notice=live?'':`<div class="notice"><strong>${e(t('demo'))}</strong><span>${e(t(unavailable?'offline':cloud?'demoCloud':'demoLocal'))}</span></div>`;
 main.innerHTML=hero()+`<div class="wrap layout"><section>${notice}${bar}<div class="heading"><span class="counter">${e(t('step'))} ${step+1} ${e(t('of'))} ${steps.length}</span><h2 tabindex="-1" data-focus>${e(t(labels[step]))}</h2><p>${e(t(description))}</p></div><form novalidate autocomplete="off"><fieldset ${saving?'disabled':''}><div class="fields">${formFields(steps[step])}</div>${last?groupedSummary(draft,true)+paperNote():''}<p class="alert" role="alert">${e(status?t(status):'')}</p><div class="actions">${step?'<button type="button" class="btn" id="back">'+e(t('back'))+'</button>':'<span></span>'}<button type="submit" class="btn primary">${e(t(saving?'sending':last?live?'sendLive':'send':'next'))}${directionArrow}</button></div></fieldset></form></section>${side}</div>`;
 const form=$('form');
 function update(el) {
   if(!fields.includes(el.name))return;
   if(el.name==='birthday'&&el.value&&draft.birthday&&minor(draft)!==minor({birthday:el.value})){
     draft.familyCount='';for(const k of steps[1].slice(1))draft[k]='';
   }
   draft[el.name]=el.type==='checkbox'?(el.checked?'yes':'no'):el.value;
 }
 form.oninput=ev=>update(ev.target);
 form.onchange=ev=>{
   const el=ev.target,key=el.name;update(el);
   const ranked=ranks.find(keys=>keys.includes(key));
   if(ranked){
     const used=new Set();
     for(const k of ranked){if(used.has(draft[k]))draft[k]='';if(draft[k])used.add(draft[k]);}
   }
   if(ranked||key==='preclass'||key==='familyCount'||key.endsWith('Address')||key.endsWith('OK')){
     draft=normalize(draft);render();$('#v-'+key)?.focus({preventScroll:true});
   }
 };
 if(step)$('#back').onclick=()=>goToStep(step-1);
 for(const button of form.querySelectorAll('[data-edit]'))button.onclick=()=>goToStep(Number(button.dataset.edit));
 form.onsubmit=async ev=>{
   ev.preventDefault();if(saving)return;
   for(const el of form.elements)update(el);
   draft=normalize(draft);
   errors=validate(draft).filter(k=>last||steps[step].includes(k));
   if(errors.length){step=steps.findIndex(keys=>keys.includes(errors[0]));status='invalidTop';render();$('#v-'+errors[0])?.focus();return;}
   if(!last){goToStep(step+1);return;}
   saving=true;status='';render();
   try{
     if(unavailable)throw Error();
     if(cloud){await request('/api/register','POST',{id:receipt,data:draft});submitted='cloud';}
     else{
       if(!demo.rows.some(r=>r.id===receipt))demo.rows.push({id:receipt,...draft});
       if(!putLocal(key,demo))throw Error();
       submitted='local';
     }
     complete=true;draft=blank();
   }catch{status='offline';}finally{saving=false;render();focusHeading();}
 };
}
function resetDraft(){draft=live?blank():{...sample};step=0;complete=false;receipt=crypto.randomUUID();errors=[];status='';}
function loginView(){
 main.innerHTML='<div class="wrap"><section class="login"><p class="kicker">VBS · BÜA</p><h1>'+e(t('management'))+'</h1><p>'+e(t(cloud?'locked':'localLocked'))+'</p>'+(cloud?'<form><label for="key">'+e(t('key'))+'</label><input id="key" type="password" required autocomplete="off"><button class="btn dark" type="submit">'+e(t('login'))+'</button><p role="alert" id="loginmsg"></p></form>':'')+'<div class="loginlinks"><a class="btn primary" href="#planung">'+e(t('adminDemo'))+directionArrow+'</a></div><a class="inlineLink" href="#form">'+e(t('back'))+'</a></section></div>';
 if(cloud)$('form').onsubmit=async ev=>{ev.preventDefault();token=$('#key').value;const btn=$('form button');btn.disabled=true;const ok=await loadAdmin();if(!ok&&route()==='admin'){token='';$('#loginmsg').textContent=t('denied');btn.disabled=false;}};
}
async function loadAdmin(){
 try{const r=await request('/api/plan','GET',undefined,true);if(route()!=='admin')return false;source='cloud';admin=r;dirty=false;configDirty=false;adminStatus='';detailId='';render();return true;}catch{return false;}
}
function groupName(g){return t(g.profile)+' '+g.id.split('-')[1];}
function exportIntake(rows) {
 const cell=value=>{
   let text=String(value??'');
   if(/^[\s\uFEFF]*[=+@-]/.test(text))text="'"+text;
   return '"'+text.replaceAll('"','""')+'"';
 };
 const header=[t('overviewAdmin'),...fields.map(k=>{
   const contact=/^g([12])/.exec(k);
   return (contact?t(contact[1]==='1'?'contactOne':'contactTwo')+' · ':'')+fieldLabel(k);
 })];
 const lines=[header,...rows.map(row=>[t(row.review||'received'),...fields.map(k=>
   visible(k,row)&&row[k]?display(k,row[k],row):'')])];
 const file=new Blob(['\uFEFF',lines.map(line=>line.map(cell).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'});
 const url=URL.createObjectURL(file),link=document.createElement('a');
 link.href=url;link.download='BUEA-Aufnahme-'+todayInHesse()+'.csv';link.click();
 setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function reviewControl(row){
 return '<form class="reviewControl" data-record="'+e(row.id)+'"><label>'+e(t('overviewAdmin'))+'<select name="state">'+selectOptions(reviewStates,row.review||'received')+'</select></label><button class="btn" type="submit">'+e(t('changeState'))+'</button><span role="status"></span></form>';
}
function panel(){
 const a=admin, counts=new Map(a.groups.map(g=>[g.id,0]));
 for(const group of Object.values(a.placed))if(counts.has(group))counts.set(group,counts.get(group)+1);
 const count=Object.keys(a.placed).length;
 main.innerHTML='<div class="wrap admin"><div class="adminHead"><p class="kicker">BÜA / '+e(t(source==='cloud'?'management':'demoOnly'))+'</p>'+(source==='cloud'?'<button class="textbutton" id="logout">'+e(t('logout'))+'</button>':'<a href="#form">'+e(t('form'))+'</a>')+'</div><h1>'+e(t('adminTitle'))+'</h1><p class="lead">'+e(t('adminIntro'))+'</p><div class="stats">'+[['records',a.rows.length],['assigned',count],['pending',a.rows.length-count]].map(([k,n])=>'<div class="stat"><b>'+n+'</b>'+e(t(k))+'</div>').join('')+'</div><details class="config"><summary>'+e(t('capacities'))+'</summary><div id="options"></div></details><div class="adminActions"><button class="btn primary" id="generate">'+e(t('generate'))+'</button><button class="btn" id="save" '+(!dirty||configDirty||adminBusy?'disabled':'')+'>'+e(t('save'))+'</button>'+(source==='cloud'?'<button class="textbutton" id="reload">'+e(t('reload'))+'</button>':'')+'</div><div class="adminStatus" role="status">'+e(t(adminStatus||(dirty?'dirty':'profileRuleRank')))+'</div><div class="listHead"><h2>'+e(t('roster'))+'</h2><input class="searchInput" type="search" aria-label="'+e(t('search'))+'" placeholder="'+e(t('search'))+'" value="'+e(search)+'"></div><label class="filterState">'+e(t('overviewAdmin'))+'<select id="stateFilter"><option value="">'+e(t('allStates'))+'</option>'+selectOptions(reviewStates,filterState)+'</select></label><button class="textbutton" type="button" id="exportList">'+e(t('exportList'))+'</button><div id="list"></div></div>';
 const optionArea=$('#options');
 for(const profile of profiles){
  const grp=a.groups.filter(g=>g.profile===profile);optionArea.insertAdjacentHTML('beforeend','<div class="capBox"><b>'+e(t(profile))+'</b><label>'+e(t('groups'))+'<input autocomplete="off" type="number" min="0" max="8" value="'+grp.length+'" data-n="'+profile+'"></label><label>'+e(t('places'))+'<input autocomplete="off" type="number" min="1" max="40" value="'+(grp[0]?.capacity||16)+'" data-cap="'+profile+'"></label></div>');
 }
 optionArea.oninput=()=>{configDirty=true;$('#save').disabled=true;$('.adminStatus').textContent=t('capacityChanged');};
 $('#generate').onclick=()=>{
  const gs=[];for(const p of profiles){const num=$('[data-n="'+p+'"]').valueAsNumber,cap=$('[data-cap="'+p+'"]').valueAsNumber;if(!Number.isInteger(num)||num<0||num>8||!Number.isInteger(cap)||cap<1||cap>40){$('.adminStatus').textContent=t('groupError');return;}for(let i=1;i<=num;i++)gs.push({id:p+'-'+i,profile:p,capacity:cap});}
  if(!gs.length){$('.adminStatus').textContent=t('groupError');return;}if(Object.keys(a.placed).length&&!window.confirm(t('regenerate')))return;
  a.groups=gs;a.placed=propose(a.rows,gs);dirty=true;configDirty=false;adminStatus='dirty';render();
 };
 $('#save').onclick=async()=>{if(adminBusy||configDirty)return;adminBusy=true;$('#save').disabled=true;try{
  if(!validPlan(a.groups,a.placed,new Set(a.rows.map(v=>v.id))))throw Error();
  if(source==='local'){demo.plan={groups:a.groups,placed:a.placed};putLocal(key,demo);}
  else{const r=await request('/api/plan','PUT',{groups:a.groups,placed:a.placed,version:a.version,count:a.count},true);a.version=r.version;}
  dirty=false;adminStatus='saved';
 }catch(err){adminStatus=err.code===409?'conflict':'offline';}finally{adminBusy=false;render();}};
 if($('#logout'))$('#logout').onclick=()=>{token='';admin=null;dirty=false;render();};
 if($('#reload'))$('#reload').onclick=async()=>{if(dirty&&!window.confirm(t('regenerate')))return;if(!await loadAdmin())$('.adminStatus').textContent=t('denied');};
 const drawRows=()=>{
  const list=$('#list'),q=search.toLocaleLowerCase().trim();
  const match=a.rows.filter(r=>(!filterState||(r.review||'received')===filterState)&&(r.first+' '+r.last+' '+r.first).toLocaleLowerCase().includes(q));
  $('#exportList').disabled=!match.length;$('#exportList').onclick=()=>exportIntake(match);
  list.innerHTML=match.map((r)=>{
   const current=a.placed[r.id]||'',chosen=a.groups.find(g=>g.id===current);const rankKey=chosen?['profile','profile2','profile3'].find(k=>r[k]===chosen.profile):null;
   const options=a.groups.map(g=>{const full=counts.get(g.id)>=g.capacity&&g.id!==current;return '<option value="'+e(g.id)+'" '+(current===g.id?'selected ':'')+(full?'disabled':'')+'>'+e(groupName(g))+' · '+counts.get(g.id)+'/'+g.capacity+(full?' ('+e(t('full'))+')':'')+'</option>';}).join('');
   return '<div class="rosterRow"><strong dir="auto">'+e(r.first+' '+r.last)+'<small>'+e(t(r.review||'received'))+'</small></strong><div class="candidate">'+['profile','profile2','profile3'].filter(k=>r[k]).map((k,i)=>e((i+1)+'. '+t(r[k]))).join(' · ')+(chosen?'<small>'+e(t(rankKey||'different'))+'</small>':'')+'</div><select class="shift" aria-label="'+e(t('move')+' · '+r.first+' '+r.last)+'" data-id="'+e(r.id)+'"><option value="">'+e(t('pending'))+'</option>'+options+'</select><button class="textbutton" data-details="'+e(r.id)+'" aria-expanded="'+(detailId===r.id)+'">'+e(t(detailId===r.id?'close':'details'))+'</button>'+(detailId===r.id?'<div class="detailrow">'+reviewControl(r)+groupedSummary(r)+'</div>':'')+'</div>';}).join('')||'<p>'+e(t('noResults'))+'</p>';
  const reviewForm=list.querySelector('.reviewControl');
  if(reviewForm)reviewForm.onsubmit=async ev=>{
    ev.preventDefault();
    const row=a.rows.find(r=>r.id===reviewForm.dataset.record),state=reviewForm.elements.state.value;
    const button=reviewForm.querySelector('button'),msg=reviewForm.querySelector('[role=status]');
    if(button.disabled)return;
    const version=row.reviewVersion||0;button.disabled=true;
    try{
      if(source==='local'){
        demo.reviews[row.id]={state,version:version+1};
        if(!putLocal(key,demo))throw Error();
      }else await request('/api/review','PUT',{id:row.id,state,version},true);
      row.review=state;row.reviewVersion=version+1;adminStatus='stateSaved';drawRows();$('.adminStatus').textContent=t('stateSaved');
    }catch(error){msg.textContent=t(error.code===409?'conflict':'offline');button.disabled=false;}
  };
  arr(list.querySelectorAll('[data-details]')).forEach(b=>b.onclick=()=>{detailId=detailId===b.dataset.details?'':b.dataset.details;drawRows();list.querySelector('[data-details="'+b.dataset.details+'"]')?.focus();});
  arr(list.querySelectorAll('.shift')).forEach(el=>el.onchange=()=>{if(configDirty){el.value=a.placed[el.dataset.id]||'';$('.adminStatus').textContent=t('capacityChanged');return;}if(el.value)a.placed[el.dataset.id]=el.value;else delete a.placed[el.dataset.id];dirty=true;adminStatus='dirty';render();});
 };
 $('#stateFilter').onchange=ev=>{filterState=ev.target.value;drawRows();};
 $('.searchInput').oninput=ev=>{search=ev.target.value;drawRows();};drawRows();
}
function render(){common();
 if(unavailable){
   main.innerHTML='<div class="wrap"><section class="login"><h1>BÜA · VBS</h1><p role="alert">'+e(t('offline'))+'</p><button class="btn" id="retry">'+e(t('reload'))+'</button></section></div>';
   $('#retry').onclick=()=>location.reload();return;
 }
 const path=route();if(path==='form'){formView();return;}if(path==='preview'){if(!admin||source!=='local'){source='local';admin=localAdmin();dirty=false;configDirty=false;adminStatus='';}panel();return;}if(token&&admin&&source==='cloud')panel();else loginView();}
langSelect.onchange=ev=>{lang=ev.target.value;putLocal(key+'-language',lang);render();};
window.addEventListener('hashchange',()=>{admin=null;token='';dirty=false;configDirty=false;detailId='';search='';filterState='';adminStatus='';render();window.scrollTo(0,0);});
async function start(){
 if(apiOrigin||location.hostname!=='herrhahn.github.io'){
  try{const meta=await request('/api/status');cloud=meta.service==='vbs-buea'&&meta.ready===true;live=cloud&&meta.mode==='live';unavailable=!cloud;}catch{unavailable=true;}
 }
 resetDraft();render();
}
start();
