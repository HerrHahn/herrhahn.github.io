import {profiles,degrees,goals,steps,fields,optional,sample,normalize,validate,settings,propose,demoRows,validPlan} from './schema.mjs';
import {languages,translate} from './lang.mjs';
import {apiOrigin} from './config.mjs';
const main=document.querySelector('main'), langSelect=document.querySelector('#lang');
const key='vbs-buea-demo-v1', labels=['person','education','choice'];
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
function href(path){return apiOrigin.replace(/\/$/,'')+path;}
async function request(path,method='GET',body,auth=false){
 const headers={};if(body!==undefined)headers['Content-Type']='application/json';if(auth)headers.Authorization='Bearer '+token;
 const r=await fetch(href(path),{method,headers,cache:'no-store',credentials:'omit',body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(10000)});
 if(!r.ok){const err=new Error(String(r.status));err.code=r.status;throw err;}
 return r.json();
}
function localAdmin(){const rows=[...demoRows(),...demo.rows],p=demo.plan;return {rows,groups:p?.groups||settings(4),placed:p?.placed||{},version:0,count:rows.length};}
function selectOptions(items,current){return items.map(v=>'<option value="'+e(v)+'"'+(v===current?' selected':'')+'>'+e(t(v))+'</option>').join('');}
function display(field,v){if(['profile','profile2','profile3','degree','goal','application'].includes(field))return v?t(v):'—';if(field==='birthday'&&v){const date=new Date(v+'T12:00:00Z');if(Number.isFinite(date.getTime()))return new Intl.DateTimeFormat(lang,{dateStyle:'medium',timeZone:'UTC'}).format(date);}return v||'—';}
function common(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';langSelect.value=lang;langSelect.setAttribute('aria-label',t('language'));
 document.querySelector('#skip').textContent=t('skip');document.querySelector('#footname').innerHTML='<span>'+e(t('schoolName'))+'</span> <a class="footlink" href="#leitung">'+e(t('management'))+'</a>';
 const manage=document.querySelector('#manageLink');manage.textContent=t(route()==='form'?'management':'form');manage.href=route()==='form'?'#leitung':'#form';
}
function route(){return ({'#planung':'preview','#leitung':'admin','#form':'form'})[location.hash]||'form';}
function focusHeading(){const h=$('[data-focus]');if(h){h.focus({preventScroll:true});h.scrollIntoView({block:'nearest'});}}
function hero(){return '<section class="hero"><div class="wrap"><div class="heroText"><p class="kicker">'+e(t('eyebrow'))+'</p><h1>'+e(t('title1'))+' <em>'+e(t('title2'))+'</em></h1><p>'+e(t('intro'))+'</p></div><div class="heroArt"><img src="./assets/campus.webp" alt="" width="1200" height="484" fetchpriority="high"></div></div></section>';}
function field(k){
 const id='v-'+k,v=draft[k]||'',isErr=errors.includes(k),opt=optional.includes(k);
 const a=' id="'+id+'" name="'+k+'" '+(opt?'':'required ')+'aria-invalid="'+isErr+'"'+(isErr?' aria-describedby="err-'+k+'"':'');
 let el;
 const picks=({profile:profiles,profile2:profiles,profile3:profiles,degree:degrees,goal:goals})[k];
 if(k==='application')return '<div class="field wide check"><label for="'+id+'"><input id="'+id+'" type="checkbox" name="'+k+'" '+(v==='yes'?'checked':'')+'><span>'+e(t(k))+' <small>'+e(t('optional'))+'</small></span></label></div>';
 if(picks){const ranks=['profile','profile2','profile3'];const options=ranks.includes(k)?picks.map(p=>'<option value="'+p+'"'+(p===v?' selected':'')+'>'+e(t(p))+'</option>').join(''):selectOptions(picks,v);el='<select'+a+'><option value="">'+e(t('empty'))+'</option>'+options+'</select>';}
 else if(k==='birthday')el='<input'+a+' type="date" min="1900-01-01" max="'+new Date().toISOString().slice(0,10)+'" value="'+e(v)+'">';
 else if(k==='english')el='<input'+a+' type="number" inputmode="numeric" min="0" max="15" step="1" value="'+e(v)+'">';
 else el='<input'+a+' type="text" maxlength="100" value="'+e(v)+'" '+(opt?'placeholder="'+e(t('chooseNo'))+'"':'')+'>';
 return '<div class="field '+(['profile','profile2','profile3','club','degree','goal'].includes(k)?'wide':'')+'"><label for="'+id+'">'+e(t(k))+(opt?' <small>('+e(t('optional'))+')</small>':'')+'</label>'+el+(isErr?'<p class="error" id="err-'+k+'">'+e(t('invalid'))+'</p>':'')+'</div>';
}
function summary(keys,data){return keys.map(k=>'<div><dt>'+e(t(k))+'</dt><dd dir="auto">'+e(display(k,data[k]))+'</dd></div>').join('');}
function formView(){
 if(complete){
  main.innerHTML=hero()+'<section class="wrap"><div class="success"><p class="kicker">BÜA · VBS</p><h2 tabindex="-1" data-focus>'+e(t(live?'successLive':'success'))+'</h2><p>'+e(t(submitted==='cloud'?'successCloud':'successLocal'))+'</p><dl class="confirmList">'+summary(['first','last','profile','profile2','profile3','goal'],draft)+'</dl><div class="adminActions"><button class="btn primary" id="restart">'+e(t(live?'restartLive':'restart'))+'</button>'+(!live?'<a class="btn" href="#planung">'+e(t('adminDemo'))+'</a>':'')+'</div></div></section>';
  $('#restart').onclick=()=>{resetDraft();render();focusHeading();};return;
 }
 const bar='<div class="progressline" aria-hidden="true">'+labels.map((_,i)=>'<i class="'+(i===step?'current':i<step?'active':'')+'"></i>').join('')+'</div>';
 const side='<aside class="side"><h3>'+e(t('overview'))+'</h3><ol>'+labels.map((l,i)=>'<li class="'+(i===step?'active':i<step?'done':'')+'"><span>'+(i<step?'✓':i+1)+'</span>'+e(t(l))+'</li>').join('')+'</ol><p>'+e(t('grouping'))+'</p>'+(!live?'<a class="inlineLink" href="#planung">'+e(t('preview'))+'</a>':'')+'</aside>';
 const review=step===2?'<section class="review"><h3>'+e(t('summary'))+'</h3><dl class="confirmList">'+summary([...steps[0],...steps[1]],draft)+'</dl></section>':'';
 main.innerHTML=hero()+'<div class="wrap layout"><section>'+(!live?'<div class="notice"><strong>'+e(t('demo'))+'</strong><span>'+e(t(unavailable?'offline':cloud?'demoCloud':'demoLocal'))+'</span></div>':'')+bar+'<div class="heading"><span class="counter">'+e(t('step'))+' '+(step+1)+' '+e(t('of'))+' 3</span><h2 tabindex="-1" data-focus>'+e(t(labels[step]))+'</h2><p>'+e(t(step===2?'rankRule':labels[step]+'Desc'))+'</p></div><form novalidate autocomplete="off"><div class="fields">'+steps[step].map(field).join('')+'</div>'+review+'<p class="alert" role="alert">'+e(status?t(status):'')+'</p><div class="actions">'+(step?'<button type="button" class="btn" id="back">'+e(t('back'))+'</button>':'<span></span>')+'<button type="submit" class="btn primary" '+(saving?'disabled':'')+'>'+e(t(saving?'sending':step<2?'next':live?'sendLive':'send'))+directionArrow+'</button></div></form></section>'+side+'</div>';
 const form=$('form');const update=ev=>{const el=ev.target;if(!fields.includes(el.name))return;draft[el.name]=el.type==='checkbox'?(el.checked?'yes':'no'):el.value;if(['profile','profile2','profile3'].includes(el.name))refreshRanks();};function refreshRanks(){const rankFields=['profile','profile2','profile3'];for(const [i,k] of rankFields.entries()){const input=form.elements.namedItem(k);if(!input)continue;const used=rankFields.slice(0,i).map(other=>draft[other]);if(used.includes(draft[k])){draft[k]='';input.value='';}for(const o of input.options)o.disabled=!!o.value&&used.includes(o.value);}}refreshRanks();form.addEventListener('input',update);form.addEventListener('change',update);
 if(step)$('#back').onclick=()=>{if(saving)return;step--;errors=[];status='';render();focusHeading();};
 form.onsubmit=async ev=>{ev.preventDefault();if(saving)return;draft=normalize(draft);errors=validate(draft).filter(k=>step===2||steps[step].includes(k));if(errors.length){step=steps.findIndex(s=>s.includes(errors[0]));status='invalidTop';render();$('#v-'+errors[0])?.focus();return;}
  if(step<2){step++;status='';render();focusHeading();return;}
  saving=true;status='';render();
  try{if(unavailable)throw new Error('offline');if(cloud){await request('/api/register','POST',{id:receipt,data:draft});submitted='cloud';}else{if(!demo.rows.some(r=>r.id===receipt))demo.rows.push({id:receipt,...draft});putLocal(key,demo);submitted='local';}
   complete=true;
  }catch{status='offline';}finally{saving=false;render();focusHeading();}
 };
}
function resetDraft(){draft=live?Object.fromEntries(fields.map(k=>[k,k==='application'?'no':''])):{...sample};step=0;complete=false;receipt=crypto.randomUUID();errors=[];status='';}
function loginView(){
 main.innerHTML='<div class="wrap"><section class="login"><p class="kicker">VBS · BÜA</p><h1>'+e(t('management'))+'</h1><p>'+e(t(cloud?'locked':'localLocked'))+'</p>'+(cloud?'<form><label for="key">'+e(t('key'))+'</label><input id="key" type="password" required autocomplete="off"><button class="btn dark" type="submit">'+e(t('login'))+'</button><p role="alert" id="loginmsg"></p></form>':'')+'<div class="loginlinks"><a class="btn primary" href="#planung">'+e(t('adminDemo'))+directionArrow+'</a></div><a class="inlineLink" href="#form">'+e(t('back'))+'</a></section></div>';
 if(cloud)$('form').onsubmit=async ev=>{ev.preventDefault();token=$('#key').value;const btn=$('form button');btn.disabled=true;const ok=await loadAdmin();if(!ok&&route()==='admin'){token='';$('#loginmsg').textContent=t('denied');btn.disabled=false;}};
}
async function loadAdmin(){
 try{const r=await request('/api/plan','GET',undefined,true);if(route()!=='admin')return false;source='cloud';admin=r;dirty=false;configDirty=false;adminStatus='';detailId='';render();return true;}catch{return false;}
}
function groupName(g){return t(g.profile)+' '+g.id.split('-')[1];}
function panel(){
 const a=admin, counts=new Map(a.groups.map(g=>[g.id,0]));
 for(const group of Object.values(a.placed))if(counts.has(group))counts.set(group,counts.get(group)+1);
 const count=Object.keys(a.placed).length;
 main.innerHTML='<div class="wrap admin"><div class="adminHead"><p class="kicker">BÜA / '+e(t(source==='cloud'?'management':'demoOnly'))+'</p>'+(source==='cloud'?'<button class="textbutton" id="logout">'+e(t('logout'))+'</button>':'<a href="#form">'+e(t('form'))+'</a>')+'</div><h1>'+e(t('adminTitle'))+'</h1><p class="lead">'+e(t('adminIntro'))+'</p><div class="stats">'+[['records',a.rows.length],['assigned',count],['pending',a.rows.length-count]].map(([k,n])=>'<div class="stat"><b>'+n+'</b>'+e(t(k))+'</div>').join('')+'</div><details class="config"><summary>'+e(t('capacities'))+'</summary><div id="options"></div></details><div class="adminActions"><button class="btn primary" id="generate">'+e(t('generate'))+'</button><button class="btn" id="save" '+(!dirty||configDirty||adminBusy?'disabled':'')+'>'+e(t('save'))+'</button>'+(source==='cloud'?'<button class="textbutton" id="reload">'+e(t('reload'))+'</button>':'')+'</div><div class="adminStatus" role="status">'+e(t(adminStatus||(dirty?'dirty':'profileRuleRank')))+'</div><div class="listHead"><h2>'+e(t('roster'))+'</h2><input class="searchInput" type="search" aria-label="'+e(t('search'))+'" placeholder="'+e(t('search'))+'" value="'+e(search)+'"></div><div id="list"></div></div>';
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
  const match=a.rows.filter(r=>(r.first+' '+r.last+' '+r.first).toLocaleLowerCase().includes(q));
  list.innerHTML=match.map((r)=>{
   const current=a.placed[r.id]||'',chosen=a.groups.find(g=>g.id===current);const rankKey=chosen?['profile','profile2','profile3'].find(k=>r[k]===chosen.profile):null;
   const options=a.groups.map(g=>{const full=counts.get(g.id)>=g.capacity&&g.id!==current;return '<option value="'+e(g.id)+'" '+(current===g.id?'selected ':'')+(full?'disabled':'')+'>'+e(groupName(g))+' · '+counts.get(g.id)+'/'+g.capacity+(full?' ('+e(t('full'))+')':'')+'</option>';}).join('');
   return '<div class="rosterRow"><strong dir="auto">'+e(r.first+' '+r.last)+'</strong><div class="candidate">'+['profile','profile2','profile3'].filter(k=>r[k]).map((k,i)=>e((i+1)+'. '+t(r[k]))).join(' · ')+(chosen?'<small>'+e(t(rankKey||'different'))+'</small>':'')+'</div><select class="shift" aria-label="'+e(t('move')+' · '+r.first+' '+r.last)+'" data-id="'+e(r.id)+'"><option value="">'+e(t('pending'))+'</option>'+options+'</select><button class="textbutton" data-details="'+e(r.id)+'" aria-expanded="'+(detailId===r.id)+'">'+e(t(detailId===r.id?'close':'details'))+'</button>'+(detailId===r.id?'<div class="detailrow"><dl class="detailsList">'+summary(fields,r)+'</dl></div>':'')+'</div>';}).join('')||'<p>'+e(t('noResults'))+'</p>';
  arr(list.querySelectorAll('[data-details]')).forEach(b=>b.onclick=()=>{detailId=detailId===b.dataset.details?'':b.dataset.details;drawRows();list.querySelector('[data-details="'+b.dataset.details+'"]')?.focus();});
  arr(list.querySelectorAll('.shift')).forEach(el=>el.onchange=()=>{if(configDirty){el.value=a.placed[el.dataset.id]||'';$('.adminStatus').textContent=t('capacityChanged');return;}if(el.value)a.placed[el.dataset.id]=el.value;else delete a.placed[el.dataset.id];dirty=true;adminStatus='dirty';render();});
 };
 $('.searchInput').oninput=ev=>{search=ev.target.value;drawRows();};drawRows();
}
function render(){common();const path=route();if(path==='form'){formView();return;}if(path==='preview'){if(!admin||source!=='local'){source='local';admin=localAdmin();dirty=false;configDirty=false;adminStatus='';}panel();return;}if(token&&admin&&source==='cloud')panel();else loginView();}
langSelect.onchange=ev=>{lang=ev.target.value;putLocal(key+'-language',lang);render();};
window.addEventListener('hashchange',()=>{admin=null;token='';dirty=false;configDirty=false;detailId='';search='';adminStatus='';render();window.scrollTo(0,0);});
async function start(){
 if(apiOrigin||!location.hostname.endsWith('github.io')){
  try{const meta=await request('/api/status');cloud=meta.service==='vbs-buea'&&meta.ready===true;live=cloud&&meta.mode==='live';unavailable=!!apiOrigin&&!cloud;}catch{unavailable=!!apiOrigin;}
 }
 resetDraft();render();
}
start();
