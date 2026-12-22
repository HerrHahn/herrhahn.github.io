const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,v=>'&#'+v.charCodeAt(0)+';');
const colors=['Rot','Blau','Grün','Gelb','Lila'], tones=['#ff5757','#50acff','#41dfaa','#ffce46','#bb8aff'];
const fallback=i=>'Team '+colors[i];
const api='https://quizblitz-buzzer.hahny0815.workers.dev/';
const home='https://herrhahn.github.io/quizblitz/';
const bg11={"title":"Das Jahresquiz 2026","text":"[Jahresrückblick 2026]\nWer besiegte Argentinien im WM-Finale 2026 mit 1:0 nach Verlängerung? | Spanien\nMailand teilte sich den Namen der Olympischen Winterspiele 2026 mit welchem Wintersportort? | Cortina d’Ampezzo. „Cortina“ zählt.\nIm Januar führte dieses Land den Euro ein. Im Mai gewann DARA für das Land den ESC. Welches Land ist gesucht? | Bulgarien. Der Siegertitel hieß „Bangaranga“.\nVier Menschen flogen im April weiter von der Erde weg als je zuvor. Wie hieß ihre Mission und welchen Himmelskörper umrundeten sie? | Artemis II und der Mond\nIn fünf Bundesländern wurde 2026 das Landesparlament neu gewählt. Nennt vier davon. | Vier aus Baden-Württemberg, Rheinland-Pfalz, Sachsen-Anhalt, Berlin und Mecklenburg-Vorpommern.\n[Die USA]\nDie US-Flagge hat 50 Sterne und 13 Streifen. Wofür stehen die Streifen? | Für die 13 ursprünglichen britischen Kolonien, aus denen die USA hervorgingen.\nIhr fahrt von Seattle auf dem Landweg nach Alaska. Durch welches Land müsst ihr fahren und wie heißt seine Hauptstadt? | Kanada und Ottawa\nAm 4. Juli 2026 feierten die USA ihren 250. Geburtstag. Welches Dokument wurde am 4. Juli 1776 verabschiedet? | Die Unabhängigkeitserklärung (Declaration of Independence)\nKalifornien hat viel mehr Einwohner als Wyoming. In welcher Kammer des US-Kongresses haben beide gleich viele Sitze und wie viele sind es jeweils? | Im Senat. Jeder Bundesstaat hat zwei Sitze.\nBei der Präsidentschaftswahl steht es im Electoral College 269 zu 269. Welche Kammer wählt dann den Präsidenten und wie viele Stimmen hat Kalifornien dabei? | Das Repräsentantenhaus. Jeder Bundesstaat hat bei dieser Wahl eine Stimme, auch Kalifornien.\n[Großbritannien]\nVon welchem Landesteil Großbritanniens ist Edinburgh die Hauptstadt? | Edinburgh ist die Hauptstadt Schottlands.\nIhr seht eine weiß-grüne Flagge mit einem roten Drachen. Für welchen britischen Landesteil weht sie? | Wales\nIhr fliegt von London nach Belfast. Warum verlasst ihr Großbritannien, aber nicht das Vereinigte Königreich? | Belfast liegt in Nordirland. Es gehört zum Vereinigten Königreich, liegt aber auf der Insel Irland.\nDer Brexit hatte zwei entscheidende Termine. In welchem Jahr stimmten die Briten darüber ab und in welchem Jahr verließ das Land die EU? | Referendum 2016, EU-Austritt 2020.\nIm britischen Unterhaus stimmen gleich viele Abgeordnete mit „Aye“ und „No“. Welches Amt hat die Person, die jetzt den Ausschlag gibt? | Der Speaker of the House of Commons (Parlamentspräsident des Unterhauses).\n[Bundesliga 2026/27]\nWelcher Verein ging nach dem 14. Spieltag als Tabellenführer in die Winterpause? | Bayer 04 Leverkusen mit 31 Punkten.\nGegen welchen Gegner gewann der FC Bayern das Eröffnungsspiel dieser Saison mit 5:1? | VfB Stuttgart\nWelcher Verein aus dem Saarland gewann sein allererstes Bundesligaspiel mit 3:2 gegen Leverkusen? | Die SV Elversberg\nEintracht Frankfurt kassierte am letzten Spieltag vor Weihnachten vier Gegentore. Gegen wen spielte die Eintracht und wie lautete der Endstand? | Bayer Leverkusen gewann mit 4:1 gegen Eintracht Frankfurt.\nBayern hatte nach 14 Spielen erst einmal verloren und 29 Punkte. Wie viele Siege und wie viele Unentschieden waren das? | 8 Siege und 5 Unentschieden. Das ergibt 24 + 5 = 29 Punkte.\n[VBS Lauterbach]\nEin Paket soll an unsere Schule. Welche Straße und welche Hausnummer schreibt ihr auf das Etikett? | Lindenstraße 115\nWelche beiden Fachrichtungen bietet die Vogelsbergschule im Beruflichen Gymnasium an? | Wirtschaft und Umwelttechnik\nWer leitet die Abteilung, zu der euer Berufliches Gymnasium gehört? Nennt Vor- und Nachnamen. | Bettina Kreuzer, Leiterin der Abteilung IV.\nZwei Lernende des BG machten 2026 ein Praktikum im spanischen Cáceres. Welches EU-Programm ermöglichte ihnen den Aufenthalt? | Erasmus+\nDie VBS ist seit 2012 eine „SBS“. Wofür stehen die drei Buchstaben? | Selbstständige Berufliche Schule"};
const sample={title:'Allgemeinwissen',text:`[Geografie]
Wie heißt die Hauptstadt von Frankreich? | Paris
Auf welchem Kontinent liegt Kenia? | Afrika
Welcher Fluss fließt durch Wien, Bratislava und Budapest? | Die Donau
Welche zwei Staaten teilen sich die Insel Hispaniola? | Haiti und die Dominikanische Republik
Welcher Staat wird vollständig von Südafrika umschlossen? | Lesotho
[Geschichte]
In welchem Jahr fiel die Berliner Mauer? | 1989
Wie hieß der erste Bundeskanzler der Bundesrepublik Deutschland? | Konrad Adenauer
Welche Revolution begann 1789 mit dem Sturm auf die Bastille? | Die Französische Revolution
In welcher Stadt trat die erste gesamtdeutsche Nationalversammlung 1848 zusammen? | In Frankfurt am Main, in der Paulskirche
Welcher Friedensschluss beendete 1648 den Dreißigjährigen Krieg? | Der Westfälische Frieden
[Natur]
Wie viele Beine hat eine Spinne? | Acht
Welcher Planet ist der Sonne am nächsten? | Merkur
Für welches Element steht das Symbol Fe? | Eisen
Welches Gas nehmen Pflanzen bei der Fotosynthese aus der Luft auf? | Kohlenstoffdioxid (CO₂)
Wie heißt der Übergang vom festen in den gasförmigen Zustand ohne flüssige Zwischenphase? | Sublimation
[Englisch]
What is the opposite of “expensive”? | Cheap / inexpensive
What is the past tense of “teach”? | Taught
What do Americans call a British “lift”? | An elevator
Complete the sentence. “If I had known, I ___ called you.” | would have
What does “to be on the fence” mean? | To be undecided.
[Film & Musik]
Wie viele Saiten hat eine klassische Gitarre? | Sechs
Aus welcher englischen Stadt kamen die Beatles? | Liverpool
Wie nennt man die Musik, die eigens für einen Film komponiert wird? | Filmmusik / film score
Wer komponierte die Oper „Die Zauberflöte“? | Wolfgang Amadeus Mozart
Was bedeutet die musikalische Anweisung „ritardando“? | Allmählich langsamer werden`};
function parse(text){
 const groups=new Map();let cat='';
 for(const [index,line] of text.split(/\r?\n/).entries()){
  const raw=line.trim();if(!raw)continue;
  if(/^\[.+\]$/.test(raw)){cat=raw.slice(1,-1).trim();continue}
  let cells=(line.includes('\t')?line.split('\t'):raw.split('|')).map(x=>x.trim());
  if(cells.length===3){if(cells[0]==='Kategorie'&&cells[1]==='Frage')continue;cat=cells.shift()}
  if(!cat||!cells[0]||cells.length>2)throw Error('Zeile '+(index+1)+' prüfen. Schreibe [Kategorie] über die Fragen oder verwende drei Spalten.');
  if(!groups.has(cat))groups.set(cat,[]);
  const list=groups.get(cat);
  if(groups.size>6||list.length>=8||cat.length>30||cells.some(x=>x.length>600))throw Error('Bis zu 6 Kategorien mit je 8 Fragen, 30 Zeichen pro Titel und 600 pro Frage oder Lösung.');
  list.push({cat,q:cells[0],a:cells[1]||'',value:(list.length+1)*100,id:groups.size+'-'+index})
 }
 if(!groups.size) throw Error('Bitte gib mindestens eine Frage ein.');
 return [...groups.values()]
}
const hash=location.hash.match(/^#([0-4])([a-f0-9]{32})([a-f0-9]{32})$/);
const team=hash?Number(hash[1]):-1,phone=team>=0;
const hub=!phone&&new URLSearchParams(location.search).get('leitung')==='1';
const roomKey=hub?'qb-hub-room':'qb-room';
const memory=new Map();
function cacheGet(k){if(memory.has(k))return memory.get(k);try{return sessionStorage.getItem(k)}catch{return null}}
function cachePut(k,v){memory.set(k,v);try{sessionStorage.setItem(k,v)}catch{}}
function cacheDrop(k){memory.set(k,null);try{sessionStorage.removeItem(k)}catch{}}
function stored(k){try{return JSON.parse(cacheGet(k))}catch{return null}}
let saved=[];
try{const data=JSON.parse(localStorage.getItem('qb-sets'));if(Array.isArray(data))saved=data}catch{}
// Append future releases here in publication order. The permanent link follows the last entry.
const published=[{id:'11bg',set:bg11},{id:'runde2',set:challenge},{id:'runde3',set:winterQuiz},{id:'runde4',set:workshopQuiz}];
const newest=published[published.length-1].set;
const requested=phone?null:new URLSearchParams(location.search).get('set');
const direct=requested==='aktuell'?newest:published.find(entry=>entry.id===requested)?.set;
const last=hub?null:stored('qb-play');
// Keep existing games and locally saved copies of the published quizzes usable.
for(const copy of [last?.set,...saved]){
 if(!copy)continue;
 const old=published.find(({set})=>copy.title==='11 BG · '+set.title&&copy.text===set.text);
 if(old)copy.title=old.set.title
}
const untouched=last&&!last.current&&!last.done.length&&!last.points.some(Boolean)&&(last.set.text===sample.text||published.slice(0,-1).some(({set})=>set.text===last.set.text))&&!last.chosen;
let game=last&&!untouched&&(!direct||(last.set.text===direct.text&&last.set.title===direct.title))?last:{set:direct||saved[0]||newest,points:[0,0,0,0,0],done:[]};
if(direct)history.replaceState(null,'',location.pathname);
let groups=parse(game.set.text),questions=groups.flat();
let room=phone?{id:hash[2],token:hash[3]}:stored(roomKey);
const blank=()=>({rev:0,active:0,winner:-1,blocked:0,online:[],cycle:0});
let state=blank(),busy=false,failed=false,expired=false,pollTimer,heartbeat=0,pending=false;
let dialog=$('modal'),noticeTimer,editing=false;
if(typeof dialog.showModal!=='function'){
 dialog.showModal=()=>{dialog.open=true;dialog.classList.add('legacy');dialog.setAttribute('open','');$('stage').hidden=true};
 dialog.close=()=>{dialog.open=false;dialog.removeAttribute('open');$('stage').hidden=false;dialog.dispatchEvent(new Event('close'));if(editing){editing=false;cachePut('qb-named-'+room.token,'1')}}
}
dialog.addEventListener('close',()=>{if($('notice'))document.body.append($('notice'))});
function name(i){return state['n'+i]||fallback(i)}
function persist(){cachePut('qb-play',JSON.stringify(game))}
function msg(text){
 (dialog.open?dialog:document.body).append($('notice'));
 $('notice').textContent=text;$('notice').hidden=false;clearTimeout(noticeTimer);
 noticeTimer=setTimeout(()=>$('notice').hidden=true,4100);
}
async function post(action){
 const body=action==='create'?{action}:{action,team,id:room.id,token:phone?room.token:room.host,rev:state.rev,cycle:state.cycle};
 if(action==='name')body.name=$('nickname').value;
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),action==='create'?12000:6000);
 try{
  const result=await fetch(api,{method:'POST',body:JSON.stringify(body),credentials:'omit',signal:ctrl.signal,referrerPolicy:'no-referrer'});
  if(!result.ok)throw Error(String(result.status));
  return await result.json()
 }finally{clearTimeout(timeout)}
}
function apply(next){
 if(next.rev<state.rev)return;
 const fresh=next.rev!==state.rev||failed||!startedOK;
 const win=state.winner!==next.winner&&next.winner>=0;
 state=next;failed=false;startedOK=true;
 if(phone){showPhone();if(win&&state.winner===team)navigator.vibrate?.([110,50,100]);return}
 if(hub){drawHub();if(win)effect([64,76]);return}
 collectPenalty();
 if(!busy&&exclusive()&&state.active){game.phase='open';game.deadline=null;stopCountdown();persist()}
 score();statusLine();
 if(fresh&&game.current&&!busy)question();
 if(win&&game.current&&!game.show){silence();effect([64,76])}
}
let startedOK=false;
function statusLine(){
 if(phone)return;
 $('network').textContent=expired?'Raum abgelaufen':failed?'Verbindung unterbrochen':room?state.online.filter(Boolean).length+'/5 verbunden':'';
 $('network').classList.toggle('bad',expired||failed);
}
function connectionError(e){
 expired=e.message==='404';failed=true;
 if(phone)showPhone();else if(hub)drawHub();else{statusLine();if(game.current)silence();if(expired)score()}
}
function later(ms){
 clearTimeout(pollTimer);
 if(!room||expired)return;
 pollTimer=setTimeout(poll,ms)
}
async function poll(){
 if(!room||expired)return;
 if(busy||pending||document.hidden){later(650);return}
 const current=room;
 const ping=phone&&Date.now()-heartbeat>5500;
 try{
  const result=await post(ping?'ping':'state');
  if(current!==room||busy||pending)return;
  if(ping)heartbeat=Date.now();apply(result)
 }catch(e){if(current===room&&!busy)connectionError(e)}
 finally{later(failed?2200:phone?(state.active&&state.winner<0?430:670):state.active&&state.winner<0?240:dialog.open?950:2900)}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){heartbeat=0;later(0);if(phone)wake()}});
async function control(action,after){
 if(busy)return;
 audioReady();busy=true;
 try{
  if(room&&!expired)apply(await post(action));
  else {
   state.active=action==='close'?0:1;
   state.blocked=action==='retry'?state.blocked|(1<<state.winner):0;
   state.winner=-1;state.cycle++;state.rev++;
   game.manual={winner:-1,blocked:state.blocked,cycle:state.cycle}
  }
  after();
 }catch(e){
  if(e.message!=='409')connectionError(e);
  msg(expired?'Raum abgelaufen. Bitte Teams neu verbinden.':e.message==='409'?'Der Spielstand hat sich geändert. Bitte erneut wählen.':'Keine Verbindung zum Buzzer. Bitte erneut versuchen.');
 }finally{busy=false;later(50)}
}
function explainConnection(e){
 const code=e.message;
 if(location.origin!==new URL(home).origin)return 'Bitte öffne Quizblitz direkt auf herrhahn.github.io. Der Dienst akzeptiert nur diese Adresse.';
 if(typeof navigator!=='undefined'&&navigator.onLine===false)return 'Der Browser meldet, dass dieses Gerät offline ist.';
 if(e.name==='AbortError')return 'Der Dienst hat innerhalb von 12 Sekunden nicht geantwortet.';
 if(code==='bad-reply'||e.name==='SyntaxError')return 'Der Rechner hat statt eines Spielraums eine unerwartete Antwort erhalten. Prüfe, ob das WLAN eine Anmeldung verlangt.';
 if(code==='403')return 'Der Dienst hat den Zugriff abgelehnt (HTTP 403). Prüfe den Browser und die Netzwerkfreigabe.';
 if(code==='429')return 'Der Dienst bekommt gerade zu viele Anfragen (HTTP 429). Bitte warte kurz.';
 if(/^\d{3}$/.test(code))return 'Der Buzzer-Dienst meldet HTTP '+code+'.';
 return 'Der Browser konnte den Buzzer-Dienst nicht erreichen. Ein Netzwerk- oder Browserfilter ist eine mögliche Ursache.'
}
function connectProblem(e){
 const manual=hub?'':'<p>Du kannst auch per Handzeichen spielen. Gib die Frage frei und tippe unten auf das erste Team.</p>';
 modal('Verbindung prüfen','<p role="alert">'+esc(explainConnection(e))+'</p>'+
 '<p>Für die IT: HTTPS-Zugriff auf <b style="overflow-wrap:anywhere">'+esc(new URL(api).hostname)+'</b> prüfen. Teste den Quizlink in einem aktuellen Browser oder in einem anderen erlaubten Netz.</p>'+manual+
 '<div class="actions">'+(hub?'':'<button id="manualMode">Mit Handzeichen spielen</button><button id="hubHelp">Handy als Zentrale</button>')+
 '<button id="againConnect" class="gold">Erneut versuchen</button></div>');
 $('againConnect').onclick=()=>{dialog.close();connect()};
 if(!hub){
  $('manualMode').onclick=()=>{dialog.close();useManual()};
  $('hubHelp').onclick=hubHelp
 }
}
function useManual(){
 clearTimeout(pollTimer);room=null;cacheDrop(roomKey);
 state=blank();expired=failed=startedOK=false;statusLine();score();
 msg('Nach der Freigabe unten das schnellste Team auswählen.')
}
async function connect(){
 if(busy||game.current)return;
 const existing=room&&!expired&&Date.now()<room.expires;
 const button=$('join'),caption=button.querySelector('span');
 busy=true;button.disabled=true;
 try{
  if(!existing){
   if(caption)caption.textContent='Verbinde …';
   let created;
   try{created=await post('create')}
   catch(e){
    if(e.name!=='TypeError'&&!/^50[234]$/.test(e.message))throw e;
    if(caption)caption.textContent='Zweiter Versuch …';
    await new Promise(resolve=>setTimeout(resolve,700));
    created=await post('create')
   }
   if(!created||![created.id,created.host,...(Array.isArray(created.keys)?created.keys:[])].every(k=>/^[a-f0-9]{32}$/.test(k))||created.keys?.length!==5||!Number.isFinite(created.expires))throw Error('bad-reply');
   room=created;cachePut(roomKey,JSON.stringify(room));
   state=blank();expired=failed=false;startedOK=true
  }else if(failed){
   apply(await post('state'))
  }
 }catch(e){connectProblem(e);return}
 finally{busy=false;button.disabled=false;if(caption)caption.textContent='Teams verbinden'}
 statusLine();later(0);
 try{codes()}catch{
  msg('Spielraum erstellt. QR-Anzeige fehlgeschlagen. Bitte die Seite in einem aktuellen Browser neu laden.')
 }
}
// Separate host for classrooms where the presentation computer cannot reach the service.
function hubHelp(){
 const link=home+'?leitung=1';
 modal('Buzzer am Handy steuern',
 '<p>Scanne diesen Code mit deinem eigenen Handy in einem Netz, das den Dienst erreicht. Öffne dort „Teams verbinden“ und lasse die Teams ihre Codes vom Handy scannen.</p>'+
 '<a class="hubLink" href="'+link+'" target="_blank" rel="noopener">'+(typeof qr==='function'?qr(link):'')+'Buzzer-Zentrale öffnen</a>'+
 '<p>Der Beamer bleibt unabhängig. Gib die Buzzer am Spielbrett und am Handy frei. Tippe am Spielbrett auf das Team, das dein Handy meldet. Bei einer falschen Antwort wähle auf dem Handy „Weitere Teams“, sonst „Sperren“.</p>'+
 '<div class="actions"><button id="manualMode" class="gold">Zum Spielbrett</button></div>');
 $('manualMode').onclick=()=>{dialog.close();useManual()}
}
function hubUI(){
 document.title='Buzzer-Zentrale · Quizblitz';
 $('stage').innerHTML='<section class="hub"><h2>Buzzer-Zentrale</h2><p id="network" role="status"></p><strong id="winner" role="status"></strong>'+
 '<button id="allow" class="gold">Buzzer freigeben</button><button id="more">Weitere Teams</button><button id="lock">Sperren</button>'+
 '<button id="join"><span>Teams verbinden</span></button><p>Punkte und Fragen steuerst du separat am Spielbrett. Übertrage das erste Team dort per Klick.</p></section>';
 $('join').onclick=connect;
 const act=action=>{if(room&&!expired&&!failed&&!busy){wake();control(action,drawHub)}};
 $('allow').onclick=()=>act('open');
 $('more').onclick=()=>act('retry');
 $('lock').onclick=()=>act('close');
 drawHub();if(room)poll()
}
function drawHub(){
 const win=state.winner,active=!!state.active,live=room&&startedOK&&!expired&&!failed;
 const banner=$('winner');
 banner.style.setProperty('--team',win>=0&&live?tones[win]:'#e7efff');
 banner.textContent=!room?'Teams verbinden':expired?'Neue Codes erstellen':!live?'Verbinden …':!active?'Gesperrt':win>=0?fallback(win)+(state['n'+win]?' · '+name(win):''):state.blocked===31?'Alle waren dran':'Buzzer frei';
 $('allow').disabled=!live||active;
 $('lock').disabled=!live||!active;
 $('more').hidden=!live||win<0||((state.blocked|(1<<win))===31);
 $('join').disabled=!!live&&active;
 statusLine();
 colors.forEach((c,i)=>{if($('online'+i))$('online'+i).textContent=state.online[i]?'✓ '+(state['n'+i]||'Verbunden'):'Wartet auf Scan'})
}
function modal(title,body,wide=false){
 dialog.className=wide?'wide':'';
 document.body.append($('notice'));
 dialog.innerHTML='<div class="top"><h2 id="modalTitle">'+title+'</h2><button class="square" id="dismiss" aria-label="Schließen">×</button></div>'+body;
 $('dismiss').onclick=()=>dialog.close();
 if(!dialog.open)dialog.showModal()
}
function codes(){
 modal('Teams verbinden','<p>Jedes Team scannt seinen Code mit einem Handy. Tippt auf einen Code, um ihn zu vergrößern.</p><div id="codes">'+colors.map((c,i)=>{
  const url=home+'#'+i+room.id+room.keys[i];
  let image='';
  try{image=qr(url)}catch{}
  return '<article style="--team:'+tones[i]+'"><button class="zoom" data-i="'+i+'">'+(image||'QR-Code fehlt – Link kopieren')+'<strong>'+fallback(i)+'</strong></button><span id="online'+i+'"></span><a href="'+url+'" target="_blank" rel="noopener noreferrer">Buzzer öffnen</a></article>'
 }).join('')+'</div><div class="actions"><button id="newroom">Neue Codes</button><button class="gold" id="ready">Zum Spielfeld</button></div>',true);
 for(const b of dialog.querySelectorAll('.zoom'))b.onclick=()=>{
  const was=b.parentElement.classList.contains('large');
  for(const a of dialog.querySelectorAll('article')){a.hidden=!was&&a!==b.parentElement;a.classList.toggle('large',!was&&a===b.parentElement)}
  $('codes').classList.toggle('single',!was)
 };
 $('ready').textContent=hub?'Zur Buzzer-Zentrale':'Zum Spielfeld';
 $('ready').onclick=()=>{dialog.close();if(hub)wake()};
 $('newroom').onclick=()=>confirmBox('Neue Codes erstellen?','Die bisherigen Handys müssen den neuen Code scannen. Der Punktestand bleibt erhalten.',async()=>{
  room=null;cacheDrop(roomKey);await connect()
 });
 score()
}
function confirmBox(title,body,fn){
 modal(title,'<p>'+body+'</p><div class="actions"><button id="cancel">Abbrechen</button><button class="gold" id="ok">Bestätigen</button></div>');
 $('cancel').onclick=()=>dialog.close();$('ok').onclick=()=>{dialog.close();fn()}
}
function score(){
 if(hub){drawHub();return}
 indicateTurn();
 colors.forEach((c,i)=>{
  const el=$('player'+i);
  if(!el)return;
  el.style.setProperty('--team',tones[i]);
  el.classList.toggle('online',!!state.online[i]&&!expired&&!failed);
  el.classList.toggle('winner',!!game.current&&state.winner===i);
  el.classList.toggle('turn',(onBoard()||exclusive())&&firstTeam()===i);
  el.classList.toggle('out',!!game.current&&!game.show&&!exclusive()&&!!(state.blocked&(1<<i)));
  el.disabled=!!game.current&&(exclusive()||game.show||state.winner>=0||!!(state.blocked&(1<<i)));
  el.classList.toggle('long',name(i).length>10);
  el.querySelector('b').textContent=name(i);
  el.querySelector('strong').textContent=game.points[i];
  el.title=name(i)+' · '+(game.current?'Antwortrecht':(state.online[i]?'verbunden · ':'')+'Punkte anpassen');
  if($('online'+i))$('online'+i).textContent=state.online[i]?'✓ '+(state['n'+i]||'Verbunden'):'Wartet auf Scan'
 })
}
function adjust(i){
 if(game.current){manualBuzz(i);return}
 modal(esc(name(i)),'<form id="points"><label>Punktestand<input id="number" type="number" required min="-99999" max="99999" value="'+game.points[i]+'"></label><div class="actions"><button class="gold">Speichern</button></div></form>');
 $('points').onsubmit=e=>{e.preventDefault();game.points[i]=+$('number').value;persist();score();dialog.close()}
}
function topic(cat,i){
 const k=cat.toLowerCase();
 const symbol={'games':'🎮','flaggen':'🏁','promi-gossip':'📸','weltkriege':'📜','gym & fitnessstudio':'💪','beautyprodukte':'💄','vogelsbergkreis':'🌋','gastro & minijobs':'🍽️','weihnachtszeit':'🎄','energydrinks':'🥤','sicher in der metallwerkstatt':'🥽','kynologie · hundekunde':'🐶','der vogelsberg':'🌋','hahn und wollmi':'🎤'}[k];
 if(typeof symbol==='string')return '<text x="32" y="51" font-size="49" text-anchor="middle">'+symbol+'</text>';
 if(k==='ukraine')return '<g transform="rotate(-7 32 32)"><path fill="#0057b7" d="M2 12h60v20H2z"/><path fill="#ffd700" d="M2 32h60v20H2z"/></g>';
 if(k==='die usa')return topics[1];
 if(k==='großbritannien')return '<g transform="rotate(-7 32 32)"><path fill="#2851b6" d="M2 14h60v36H2z"/><path stroke="white" stroke-width="7" d="m3 16 58 32m-58 0 58-32"/><path stroke="#e63449" stroke-width="3" d="m3 16 58 32m-58 0 58-32"/><path stroke="white" stroke-width="12" d="M2 32h60M32 14v36"/><path stroke="#e63449" stroke-width="7" d="M2 32h60M32 14v36"/></g>';
 if(k.startsWith('bundesliga'))return '<text x="32" y="52" font-size="50" text-anchor="middle">⚽</text>';
 if(k.startsWith('vbs'))return '<text x="32" y="52" font-size="50" text-anchor="middle">🏫</text>';
 if(k.startsWith('jahresrückblick'))return '<g transform="rotate(-7 32 32)"><rect x="5" y="9" width="54" height="49" rx="8" fill="#fff"/><path fill="#fa564d" d="M5 24V15q0-6 7-6h40q7 0 7 6v9Z"/><path stroke="#d3ddff" stroke-width="5" stroke-linecap="round" d="M18 5v10M46 5v10"/><text x="31" y="50" text-anchor="middle" fill="#17265d" font-size="27">26</text></g>';
 const j=[/geogra|erde|welt|euro|länd|länder|world|geogr|landeskunde/,/geschichte|history|politik|politic|po.?wi|demokr|staat/,/natur|physi|chem|bio|scien|technik/,/engl|deutsch|sprache|voca|gramm|language|franz|spanisch/,/film|kino|musik|music|movie|serien|media/].findIndex(re=>re.test(k));
 return topics[j<0?5:j]
}
function board(){
 stopCountdown();
 silence();persist();$('join').disabled=$('edit').disabled=false;
 $('setname').textContent=game.set.title;
 $('progress').textContent=game.done.length+' / '+questions.length+' gespielt';
 const area=$('board');area.className='grid';area.style.setProperty('--cols',groups.length);
 const rows=Math.max(...groups.map(a=>a.length));area.style.setProperty('--rows',rows);
 area.innerHTML=groups.map((g,i)=>'<div class="category">'+artwork(topic(g[0].cat,i))+'<span>'+esc(g[0].cat)+'</span></div>').join('');
 for(let j=0;j<rows;j++)for(const g of groups){
  let q=g[j];if(!q){area.insertAdjacentHTML('beforeend','<div class="empty"></div>');continue}
  const tile=document.createElement('button');tile.className='tile';tile.disabled=game.done.includes(q.id);
  tile.setAttribute('aria-label',q.cat+' für '+q.value+(tile.disabled?' gespielt':''));
  tile.innerHTML=tile.disabled?'<span>✓</span>':'<span>'+q.value+'</span>';
  tile.onclick=()=>begin(q);
  area.append(tile)
 }
 score();statusLine();
 if(game.done.length===questions.length&&!game.current)results()
}
function finish(i=-1,keep=false,penalty=-1){
 if(busy||!game.current)return;
 control('close',()=>{
  stopCountdown();
  if(penalty>=0)deduct(penalty);
  if(i>=0){game.points[i]+=game.current.value;effect([67,71,74,79])}
  if(!keep)game.done.push(game.current.id);
  game.current=null;game.show=false;game.phase=null;game.manual=null;game.deadline=null;delete game.pendingPenalty;board()
 })
}
function results(){
 const order=colors.map((_,i)=>i).sort((a,b)=>game.points[b]-game.points[a]);
 modal('Endstand',order.map(i=>'<div class="rank" style="--team:'+tones[i]+'">'+artwork(glyphs[i])+esc(name(i))+'<strong>'+game.points[i]+'</strong></div>').join('')+'<div class="actions"><button id="again" class="gold">Noch einmal spielen</button></div>');
 $('again').onclick=()=>{dialog.close();newGame(game.set)}
}
const TURN_MS=20000,BUZZ_PENALTY=100;
let turnTimer,feedbackTimer;
function firstTeam(){
 return game.done.length%colors.length
}
function exclusive(){
 return !!game.current&&!game.show&&game.phase==='first'
}
function shouldPlay(){
 return game.current&&!game.show&&state.winner<0&&state.blocked!==31&&(!exclusive()||Date.now()<game.deadline)
}
function onBoard(){
 return !game.current&&game.done.length<questions.length
}
function indicateTurn(){
 const tag=$('turn');
 tag.hidden=!onBoard();
 if(onBoard()){
  const i=firstTeam();
  tag.style.setProperty('--team',tones[i]);
  tag.textContent='Am Zug · '+name(i)
 }
}
function begin(q){
 if(busy||game.current||game.done.includes(q.id))return;
 // Close and invalidate any old cycle before showing the new prompt.
 control('close',()=>{
  game.current=q;game.phase='first';game.show=false;game.revealedTeam=-1;
  game.deadline=Date.now()+TURN_MS;
  game.revealedBuzz=false;game.penalties=0;
  question()
 })
}
function stopCountdown(){
 clearTimeout(turnTimer);turnTimer=undefined
}
function countdown(){
 stopCountdown();
 if(!exclusive()||!$('seconds'))return;
 const remaining=Math.max(0,game.deadline-Date.now());
 const seconds=Math.ceil(remaining/1000);
 $('seconds').textContent=seconds+' s';
 $('clock').style.setProperty('--remaining',remaining/TURN_MS);
 $('clock').classList.toggle('urgent',seconds<=3);
 if(!remaining){
  // The host can still award the first team points until they explicitly open the buzzers.
  silence();
  $('turnLabel').textContent='Weiter am Zug · ';
  $('wrong').textContent='Buzzer freigeben';
  return
 }
 turnTimer=setTimeout(countdown,Math.min(remaining,75))
}
async function unlock(){
 if(!exclusive()||busy)return;
 stopCountdown();
 const q=game.current;
 await control('open',()=>{
  game.phase='open';game.deadline=null;question()
 });
 if(exclusive()&&game.current===q){
  countdown()
 }
}
function deduct(i){
 game.points[i]-=BUZZ_PENALTY;
 game.penalties=(game.penalties||0)|(1<<i);
 persist();effect([50,42]);
 clearTimeout(feedbackTimer);
 const note=$('penalty');
 note.textContent=name(i)+' · −100 Punkte';note.hidden=false;
 feedbackTimer=setTimeout(()=>note.hidden=true,2700)
}
function ruleWrong(i){
 if(busy||!game.current||game.show)return;
 if(exclusive()){unlock();return}
 if(i<0||state.winner!==i)return;
 // Persist the cycle before the request. Reconcile a lost response on the next poll.
 game.pendingPenalty={i,cycle:state.cycle};persist();
 control('retry',()=>{
  collectPenalty();question()
 })
}
function collectPenalty(){
 const p=game.pendingPenalty;
 if(p&&state.cycle>p.cycle){
  delete game.pendingPenalty;
  if(state.blocked&(1<<p.i))deduct(p.i);
  persist()
 }
}
function manualBuzz(i){
 if(!game.current||exclusive()||game.show||state.winner>=0||state.blocked&(1<<i)||busy)return;
 if(room&&!expired){msg('Das Team buzzert auf dem verbundenen Handy.');return}
 state.winner=i;state.rev++;game.manual={winner:i,blocked:state.blocked,cycle:state.cycle};
 question();effect([64,76])
}
function reveal(){
 if(busy||!game.current||game.show)return;
 const fromBuzz=!exclusive()&&state.winner>=0;
 const selected=exclusive()?firstTeam():state.winner;
 control('close',()=>{
  stopCountdown();game.show=true;game.phase='solved';game.deadline=null;
  game.revealedTeam=selected;game.revealedBuzz=fromBuzz;question()
 })
}
function teamLabel(i){
 return state['n'+i]?esc(name(i)):fallback(i)
}
function question(){
 if(!game.current)return;
 stopCountdown();
 const q=game.current,show=!!game.show,first=exclusive(),w=state.winner,all=state.blocked===31;
 const i=show?game.revealedTeam:first?firstTeam():w;
 const buzzed=show?game.revealedBuzz:!first&&w>=0;
 $('join').disabled=$('edit').disabled=true;
 const area=$('board');area.className='question';
 let status='';
 if(i>=0){
  status='<strong style="--team:'+tones[i]+'">'+artwork(glyphs[i])+
   (first?'<span id="turnLabel">Am Zug · </span>':buzzed?'Gebuzzert · ':'Antwort · ')+teamLabel(i)+'</strong>'
 }else if(show)status='Aufgelöst';
 else if(all)status='Alle Teams haben geantwortet';
 else if(room&&!expired)status=state.blocked?'Buzzer frei für die übrigen Teams':'Buzzer frei für alle';
 else status='Für einen Buzzer unten auf das Team tippen';
 const clock=first?'<div id="clock" role="timer" aria-label="Verbleibende Denkzeit"><b id="seconds">'+(TURN_MS/1000)+' s</b></div>':'<span></span>';
 const mark=i>=0?'<button id="correct" class="gold">Richtig · +'+q.value+'</button>':'';
 let reject='';
 if(first)reject='<button id="wrong">Falsch · Buzzer freigeben</button>';
 else if(buzzed)reject='<button id="wrong" class="minus">Falsch · −100</button>';
 else if(show&&i>=0)reject='<button id="wrong">Falsch · 0 Punkte</button>';
 const noAnswer=i<0||(!show&&first);
 area.innerHTML='<div class="qtop"><button id="back" class="plain">Zurück</button><b>'+esc(q.cat)+' · '+q.value+' Punkte</b>'+clock+'</div>'+
 '<div class="text">'+workshopPrompt(q.q,show)+(show?'<p>'+esc(q.a||'Keine Lösung hinterlegt')+'</p>':'')+'</div>'+
 '<div class="buzz" role="status">'+status+'</div>'+
 '<div class="actions">'+mark+reject+
 (!show&&q.a?'<button id="reveal">Lösung zeigen</button>':'')+
 (!show&&!first&&(w>=0||state.blocked)?'<button id="release" title="Fehlklick korrigieren und alle wieder zulassen">Alle freigeben</button>':'')+
 (noAnswer?'<button id="skip">'+(show?'Zum Spielfeld':'Ohne Punkte beenden')+'</button>':'')+'</div>';
 $('back').onclick=()=>finish(-1,true);
 if($('skip'))$('skip').onclick=()=>finish();
 if($('correct'))$('correct').onclick=()=>finish(i);
 if($('wrong'))$('wrong').onclick=()=>show?finish(-1,false,buzzed?i:-1):ruleWrong(i);
 if($('release'))$('release').onclick=()=>control('reset',()=>{game.manual=null;question()});
 if($('reveal'))$('reveal').onclick=reveal;
 if(shouldPlay())play();else silence();
 persist();score();
 if(first)countdown()
}
function newGame(set){
 control('close',()=>{
  game={set,chosen:true,points:[0,0,0,0,0],done:[]};groups=parse(set.text);questions=groups.flat();board()
 })
}
function editorUI(){
 modal('Fragensets','<div class="selects"><label>Fragenset auswählen<select id="choose"><option value="-2">Neues Set …</option>'+published.slice().reverse().map(({id,set})=>'<option value="pub-'+esc(id)+'">'+esc(set.title)+'</option>').join('')+'<option value="-1">Beispiel · Allgemeinwissen</option>'+saved.map((s,i)=>'<option value="'+i+'">'+esc(s.title)+'</option>').join('')+'</select></label><label>Titel<input id="title" maxlength="55" placeholder="z. B. American Dream"></label></div>'+
 '<p>Eine Frage pro Zeile, die Lösung nach einem |. Alternativ drei Spalten aus Excel einfügen (Kategorie, Frage, Lösung). Pro Kategorie steigen die Punkte von 100 bis 800.</p><textarea id="data" rows="9" spellcheck="false" aria-label="Fragen und Lösungen" placeholder="[Kategorie]&#10;Erste Frage | Lösung&#10;Zweite Frage | Lösung"></textarea><p id="count"></p>'+
 '<div class="actions"><input id="file" type="file" hidden accept=".txt,.json,.tsv"><button id="import">Importieren</button><button id="export">Exportieren</button><button id="start" class="gold">Speichern & spielen</button></div>');
 function read(){
  const title=$('title').value.trim(),text=$('data').value.trim();
  if(!title)throw Error('Bitte gib einen Titel ein.');
  parse(text);return {title,text}
 }
 function check(){try{const g=parse($('data').value);$('count').textContent=g.length+' Kategorien · '+g.flat().length+' Fragen · Wird in diesem Browser gespeichert.'}catch(e){$('count').textContent=e.message}}
 function fill(s){$('data').value=s?.text||'';$('title').value=s?.title||'';check()}
 const release=published.find(({set})=>set.text===game.set.text&&set.title===game.set.title);
 $('choose').value=release?'pub-'+release.id:String(saved.findIndex(s=>s.title===game.set.title));
 fill(game.set);
 $('choose').onchange=()=>{
  const v=$('choose').value;
  fill(v.startsWith('pub-')?published.find(p=>p.id===v.slice(4))?.set:v==='-1'?sample:saved[+v]);
 };
 $('data').oninput=check;
 $('import').onclick=()=>$('file').click();
 $('file').onchange=async()=>{
  const f=$('file').files[0];if(!f)return;
  try{
   if(f.size>150000)throw Error();
   let data=await f.text();const s=f.name.endsWith('.json')?JSON.parse(data):{title:f.name.replace(/\.\w+$/,''),text:data};
   if(typeof s.title!=='string')throw Error();
   parse(s.text);$('choose').value='-2';fill(s)
  }catch{msg('Bitte eine gültige Quizblitz-Datei oder eine Textdatei im gezeigten Format auswählen.')}
 };
 $('export').onclick=()=>{
  try{const s=read(),a=document.createElement('a');a.download=s.title+'.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}catch(e){msg(e.message)}
 };
 $('start').onclick=()=>{
  try{const s=read(),prev=saved.find(item=>item.title===s.title);
   const save=()=>{
    try{const next=[s,...saved.filter(x=>x.title!==s.title)];localStorage.setItem('qb-sets',JSON.stringify(next));saved=next;dialog.close();newGame(s)}
    catch{msg('Speicher voll. Bitte exportiere dein Set.')}
   };
   if((prev&&prev.text!==s.text)||game.done.length||game.points.some(Boolean)){
    const b=$('start');b.textContent=(prev&&prev.text!==s.text?'Set ersetzen & ':'')+'Spiel neu starten';b.onclick=save;
    $('count').textContent='Der Spielstand wird zurückgesetzt.'+(prev&&prev.text!==s.text?' Das vorhandene Set mit diesem Titel wird überschrieben.':'');
    for(const el of dialog.querySelectorAll('input,textarea,select,#import'))el.disabled=true
   }else save()
  }catch(e){msg(e.message)}
 }
}
function toggleIcon(){
 const label=enabled?'Ton ausschalten':'Ton einschalten';
 $('sound').title=label;$('sound').setAttribute('aria-label',label);
 $('waves').setAttribute('d',enabled?'M16 8q4 4 0 8m3-11q7 7 0 14':'m16 9 6 6m0-6-6 6')
}
function hostUI(){
 $('scores').innerHTML=colors.map((c,i)=>'<button class="player" id="player'+i+'">'+artwork(glyphs[i])+'<b></b><strong></strong></button>').join('');
 colors.forEach((c,i)=>$('player'+i).onclick=()=>adjust(i));
 $('edit').onclick=editorUI;$('join').onclick=connect;
 $('reset').onclick=()=>confirmBox('Neues Spiel starten?','Alle Felder und Punkte werden zurückgesetzt. Die Teams bleiben verbunden.',()=>newGame(game.set));
 $('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{msg('Vollbild ist in diesem Browser nicht verfügbar.')}};
 $('sound').onclick=()=>{
  enabled=!enabled;try{localStorage.setItem('qb-muted',enabled?'0':'1')}catch{}toggleIcon();
  if(enabled){audioReady();effect([69,76]);if(shouldPlay())play()}else silence()
 };
 toggleIcon();
 const current=game.current;
 if(current&&!room&&game.manual)Object.assign(state,game.manual);
 board();if(current)question();
 if(room)poll();
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open&&game.current&&!document.fullscreenElement)$('back')?.click()});
}
let lock;
async function wake(){try{if(!lock||lock.released)lock=await navigator.wakeLock?.request('screen')}catch{}}
function phoneUI(){
 document.body.className='phone';document.body.style.setProperty('--team',tones[team]);
 document.querySelector('meta[name=theme-color]').content=tones[team];
 document.title=fallback(team)+' · Buzzer';
 $('stage').innerHTML='<button id="pad"><span id="who"></span>'+artwork(glyphs[team])+'<strong id="call"></strong><span id="hint"></span></button><button id="rename">Teamname ändern</button>';
 $('rename').onclick=rename;
 $('pad').onpointerdown=e=>{if(e.button===0)buzz()};
 $('pad').onclick=e=>{if(e.detail===0)buzz()};
 showPhone();poll();wake()
}
function rename(){
 editing=true;modal('Team '+colors[team],'<form id="naming"><label>Euer Teamname<input id="nickname" value="'+esc(state['n'+team]||'')+'" placeholder="'+fallback(team)+'" maxlength="18" autocomplete="off"></label><p>Wählt einen Spitznamen ohne persönliche Angaben. Leer lassen für „'+fallback(team)+'“.</p><div class="actions"><button class="gold">Zum Buzzer</button></div></form>');
 dialog.onclose=()=>{editing=false;cachePut('qb-named-'+room.token,'1');wake()};
 $('naming').onsubmit=async e=>{
  e.preventDefault();if(pending)return;pending=true;
  try{apply(await post('name'));dialog.close()}catch{msg('Teamname kann nur zwischen Fragen geändert werden.')}finally{pending=false}
 }
}
function showPhone(){
 const w=state.winner,blocked=state.blocked&(1<<team);
 const ready=!failed&&startedOK&&state.active&&w<0&&!blocked;
 $('who').textContent=name(team);
 $('call').textContent=expired?'Spiel beendet':failed?'Offline':!startedOK?'Verbinden …':!state.active?'Gesperrt':w===team?'Ihr seid dran!':blocked?'Gesperrt':w>=0?'Stopp':pending?'…':'BUZZ!';
 $('hint').textContent=expired?'Scanne einen aktuellen Code.':failed?'Verbinde erneut …':!startedOK?'':!state.active?'Wartet auf die Freigabe am Spielbrett.':w===team?'Gebt jetzt eure Antwort.':blocked?'Nächste Frage abwarten.':w>=0?'Am Zug · '+name(w):'Tippen zum Buzzern · Falsch = −100 Punkte';
 $('pad').classList.toggle('live',!!ready);
 $('rename').hidden=!startedOK||!!state.active||failed;
 if(state.active&&editing)dialog.close();
 if(startedOK&&!state.active&&!editing&&!failed&&!cacheGet('qb-named-'+room.token))rename()
}
async function buzz(){
 wake();if(pending||expired||failed||!state.active||state.winner>=0||(state.blocked&(1<<team)))return;
 pending=true;showPhone();
 try{apply(await post('buzz'))}catch(e){connectionError(e)}
 finally{pending=false;showPhone();later(200)}
}
if(phone)phoneUI();else if(hub)hubUI();else hostUI();
