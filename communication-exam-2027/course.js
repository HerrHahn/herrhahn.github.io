"use strict";

const chapters = [
  { id: "ablauf", title: "Prüfungsablauf", desc: "Alle Zeiten, Prüfungsteile und Bewertungskriterien für euren Leistungskurs.", icon: "clock", accent: "#32625a", wash: "#e1eee7" },
  { id: "training", title: "Paartraining", desc: "Sechs Gesprächsanlässe mit Rollen, Redemitteln und einer Entscheidung zu zweit.", icon: "talk", accent: "#71552e", wash: "#f4ead2" },
  { id: "quiz", title: "Das Story-Quiz", desc: "45 Fragen zu Orwell, Kureishi und Smith. Schalte dein Empire-Leseheft frei.", icon: "book", accent: "#554d80", wash: "#eae7f4" },
  { id: "muster", title: "Musterprüfung", desc: "Zwei Rollenblätter mit Bildimpulsen für eure Generalprobe als PDF.", icon: "file", accent: "#3d617a", wash: "#e4edf1" },
  { id: "partner", title: "Partnerwahl", desc: "Findet euer Prüfungstandem und tragt eure gemeinsame Wahl ein.", icon: "rings", accent: "#803f56", wash: "#f3e5e9" }
];
const icons = {
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h3m3 0h3m-9 3h3"/>',
  book:'<path d="M3 4.5c3.5-.9 6.4-.2 9 2.2 2.6-2.4 5.5-3.1 9-2.2v14.8c-3.5-.9-6.4-.2-9 2.2-2.6-2.4-5.5-3.1-9-2.2zM12 6.7v14.8"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6"/>',
  repeat:'<path d="M21 5v5h-5M3 19v-5h5M4.6 9a7.8 7.8 0 0 1 13-4l3.4 4M19.4 15a7.8 7.8 0 0 1-13 4L3 15"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  talk:'<path d="M3 4h14v10H9l-4 3v-3H3zM10 17h5l4 4v-4h2V8h-2"/>',
  ear:'<path d="M7 9a6 6 0 1 1 11.6 2.1c-.6 2-2.4 3.2-3.5 4.4-1.6 1.7-1.1 5.2-4.3 5.2-2.1 0-3.4-1.2-3.6-3M10 9a3 3 0 0 1 6 0c0 1.5-.7 2.4-2.3 3.4"/>',
  compare:'<path d="M3 7h15m-4-4 4 4-4 4M21 17H6m4-4-4 4 4 4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  rings:'<circle cx="8.5" cy="13" r="6"/><circle cx="15.5" cy="11" r="6"/>'
};
function icon(name) {
  return '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+(icons[name] || "")+'</svg>';
}
function esc(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
document.querySelectorAll("[data-icon]").forEach(node => { node.outerHTML = icon(node.dataset.icon); });
const grid = document.getElementById("chapter-grid");
grid.innerHTML = chapters.map((item, index) =>
  `<a class="chapter-tile" href="#${item.id}" style="--accent:${item.accent};--wash:${item.wash}">
  <div class="tile-top"><span class="iconbox">${icon(item.icon)}</span><span class="tag">Kapitel ${index+1}</span></div>
  <h3>${item.title}</h3><p>${item.desc}</p></a>`).join("");

const prompts = [
  {menu:"Class day out", title:"One day, one budget", time:"4 Minuten", situation:"Your class has €12 per person and one free afternoon. Plan a trip that everyone can join.", a:"Choose an activity that works in bad weather. Some classmates dislike long walks.", b:"Choose something outdoors or active. Two classmates can spend only €5.", goal:"Agree on an activity, a budget and one backup plan."},
  {menu:"Phone-free lunch", title:"Phones off the table?", time:"3 Minuten", situation:"The student council is planning a one-week experiment during lunch breaks.", a:"You want people to talk face to face. Suggest a time or place where phones stay away.", b:"You use your phone to arrange lifts home and check in with family. Ask for a workable exception.", goal:"Write one sentence for the trial rule you could both support."},
  {menu:"Host a visitor", title:"A visitor in your town", time:"4 Minuten", situation:"An exchange student is staying for one Saturday. You have a bus ticket and a small food budget.", a:"You want to show what makes your area special. Suggest a local place and explain why it matters.", b:"The visitor is shy and would like to meet people. Suggest a shared activity with an easy way to join in.", goal:"Agree on two stops and explain how you will make the visitor feel welcome."},
  {menu:"A shared flat", title:"Four people, one kitchen", time:"4 Minuten", situation:"Dirty dishes are piling up in a shared flat. Two flatmates meet to find a system everyone can follow.", a:"You cook most evenings and find the mess unfair. Give a specific example and propose a fixed routine.", b:"Your shifts change every week. Explain why a fixed rota might fail and offer another way to share the work.", goal:"Agree on two house rules and a date to review them."},
  {menu:"A group photo", title:"Before you hit ‘post’", time:"3 Minuten", situation:"Your team won a tournament. A group photo would make a great post, but a teammate looks upset in it.", a:"You want to celebrate before the moment passes. Suggest a way to include the whole team.", b:"You are worried about how your teammate will feel. Ask what permission the team actually has.", goal:"Decide what to do with the photo today and what to ask the team tomorrow."},
  {menu:"A last-minute change", title:"The first act has cancelled", time:"5 Minuten", situation:"The school concert starts in two hours. The opening act has just cancelled, leaving fifteen empty minutes.", a:"You want to invite an unknown local singer. Explain what you would need to check in time.", b:"You want to use performers already at school. Suggest a plan that gives younger students a turn.", goal:"Agree on a running order, make a backup plan and divide the two most urgent jobs."}
];
const promptMenu = document.getElementById("prompt-menu");
const promptCard = document.getElementById("prompt-card");
function showPrompt(index) {
  const p = prompts[index];
  Array.from(promptMenu.children).forEach((el,i) => el.setAttribute("aria-pressed",String(i === index)));
  promptCard.innerHTML = `<p class="tag">Rollenspiel · ${p.time}</p><div lang="en"><h2>${esc(p.title)}</h2><p>${esc(p.situation)}</p>
  <div class="role-grid"><div><h3>Partner A</h3><p>${esc(p.a)}</p></div><div><h3>Partner B</h3><p>${esc(p.b)}</p></div></div><p class="goal"><b>Your decision</b> · ${esc(p.goal)}</p></div>`;
}
prompts.forEach((p,i) => {const button = document.createElement("button");button.type="button";button.lang="en";button.textContent=p.menu;button.onclick=()=>showPrompt(i);promptMenu.append(button);});
showPrompt(0);

function apiURL(route) {
  if (!window.COURSE_API) throw new Error("Die Verbindung zum Kursdienst ist gerade nicht verfügbar. Bitte versuche es später erneut.");
  return String(window.COURSE_API).replace(/\/+$/,"") + route;
}
async function post(route, data) {
  let response;
  const url = apiURL(route);
  const control = new AbortController();
  const timer = setTimeout(()=>control.abort(),22000);
  try {
    response = await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data),signal:control.signal,cache:"no-store"});
  } catch {
    throw new Error("Der Kursdienst ist gerade nicht erreichbar. Prüfe deine Verbindung und versuche es erneut.");
  } finally {clearTimeout(timer);}
  if (!response.ok) {
    let details;
    try {details=await response.json();} catch {}
    if (details && typeof details.error === "string") throw new Error(details.error);
    throw new Error("Die Anfrage konnte nicht abgeschlossen werden. Bitte versuche es erneut.");
  }
  return response;
}
function statusText(id,text,success=false) {
  const p=document.getElementById(id);
  if (!p) return;
  p.textContent=text;
  p.classList.toggle("error", Boolean(text) && !success);
  p.classList.toggle("success", Boolean(text) && success);
}
function download(blob, name) {
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
async function getDownload(route, data, mime, filename) {
  const response=await post(route,data);
  const type=(response.headers.get("content-type")||"").toLowerCase();
  if (!type.includes(mime)) throw new Error("Die Datei ist gerade nicht verfügbar. Bitte versuche es erneut.");
  const blob=await response.blob();
  if (!blob.size) throw new Error("Der Kursdienst hat eine leere Datei gesendet. Bitte versuche es erneut.");
  download(blob,filename);
}
const pairForm=document.getElementById("pair-form");
pairForm.addEventListener("submit",async e=>{
  e.preventDefault();
  const first=pairForm.elements.first.value.trim(),second=pairForm.elements.second.value.trim(),button=pairForm.querySelector("button");
  const normalize=s=>s.normalize("NFKC").replace(/\s+/g," ").toLocaleLowerCase("de");
  if (!first || !second || normalize(first)===normalize(second)) return statusText("pair-status","Bitte tragt die Namen von zwei verschiedenen Personen ein.");
  button.disabled=true; statusText("pair-status","Anmeldung wird übermittelt …",true);
  try {
    const reply=await (await post("/pairs",{first,second})).json();
    if (reply.ok!==true) throw new Error("Die Anmeldung wurde nicht bestätigt. Bitte versucht es erneut.");
    pairForm.reset();statusText("pair-status","Euer Paar wurde eingetragen.",true);
  } catch(error) {statusText("pair-status",error.message);}
  finally {button.disabled=false;}
});
const exportForm=document.getElementById("export-form");
exportForm.addEventListener("submit",async e=>{
  e.preventDefault();const button=exportForm.querySelector("button");button.disabled=true;
  statusText("export-status","Paarliste wird angefordert …",true);
  try{await getDownload("/export",{code:exportForm.elements.code.value},"csv","Pruefungspaare_15-01-2027.csv");exportForm.reset();statusText("export-status","Die Paarliste wurde zum Download bereitgestellt.",true);}
  catch(error){statusText("export-status",error.message);}
  finally{button.disabled=false;}
});

const quizPanel=document.getElementById("quiz-panel");
const quizKey="vbs.communication.2027.quiz.v1";
let stories=[], questions=[], answers=[], current=0, quizResult=null, loadingQuiz=false, grading=false;
function loadQuizState(){
  try{
    const saved=JSON.parse(localStorage.getItem(quizKey)||"null");
    if (!saved || saved.stamp!==quizStamp() || !Array.isArray(saved.answers) || saved.answers.length!==questions.length) return;
    answers=saved.answers.map((v,i)=>Number.isInteger(v)&&v>=0&&v<questions[i].options.length?v:null);
    if (Number.isInteger(saved.current)&&saved.current>=0&&saved.current<questions.length) current=saved.current;
    if (answers.every(Number.isInteger)&&validResult(saved.result)) quizResult=saved.result;
  }catch{}
}
function quizStamp(){let hash=0; for(const q of questions){for(const char of q.q+q.options.join("|")) hash=Math.imul(hash,31)+char.charCodeAt(0)|0;} return hash;}
function saveQuiz(){try{localStorage.setItem(quizKey,JSON.stringify({stamp:quizStamp(),answers,current,result:quizResult}));}catch{}}
function validResult(value){
  return value && Number.isInteger(value.score)&&value.score>=0&&value.score<=questions.length &&
    typeof value.passed==="boolean" && (!value.passed || (typeof value.ticket==="string" && value.ticket)) &&
    Array.isArray(value.feedback) && value.feedback.length===questions.length && value.feedback.every(x=>typeof x?.correct==="boolean" && typeof x?.why==="string");
}
async function initQuiz(){
  if(questions.length){renderQuiz();return;}
  if(loadingQuiz)return;
  loadingQuiz=true;quizPanel.innerHTML='<p>Die Fragen werden geladen …</p>';
  try{
    const response=await fetch("questions.json",{cache:"no-cache"});if(!response.ok)throw Error();
    const data=await response.json();
    if(!Array.isArray(data)||data.length!==3||!data.every(s=>typeof s.title==="string"&&Array.isArray(s.questions)&&s.questions.length===15&&s.questions.every(q=>typeof q.q==="string"&&Array.isArray(q.options)&&q.options.length>=2&&q.options.every(o=>typeof o==="string"))))throw Error();
    stories=data;questions=stories.flatMap((s,story)=>s.questions.map(q=>({...q,story})));answers=Array(questions.length).fill(null);loadQuizState();renderQuiz();
  }catch{quizPanel.innerHTML='<p>Die Fragen konnten nicht geladen werden.</p><button class="button quiet" id="quiz-reload">Erneut laden</button>';document.getElementById("quiz-reload").onclick=initQuiz;}
  finally{loadingQuiz=false;}
}
function setQuestion(index, focus=true){
  if(grading || index<0 || index>=questions.length)return;
  current=index;saveQuiz();renderQuiz();
  if(focus){const legend=document.getElementById("question-text");legend?.focus({preventScroll:true});quizPanel.scrollIntoView({block:"start"});}
}
function renderQuiz(){
  if(quizResult){renderResult();return;}
  const q=questions[current];
  const count=answers.filter(Number.isInteger).length;
  const prefix=stories.slice(0,q.story).reduce((n,s)=>n+s.questions.length,0);
  const jump=stories.map((s,i)=>`<button type="button" lang="en" data-story="${i}" aria-pressed="${i===q.story}">${esc(s.title)}</button>`).join("");
  quizPanel.innerHTML=`<article class="quiz-shell"><div class="quiz-meta"><div class="progress-title"><strong>Dein Quizfortschritt</strong><span id="quiz-count">${count} / ${questions.length} beantwortet</span></div>
  <progress id="quiz-progress" value="${count}" max="${questions.length}" aria-label="Beantwortete Quizfragen"></progress></div><div class="quiz-body">
  <div class="story-jump" aria-label="Zum Text wechseln">${jump}</div><p class="tag">${esc(stories[q.story].author)} · Frage ${current-prefix+1} von ${stories[q.story].questions.length} zum Text</p>
  <fieldset lang="en"><legend tabindex="-1" id="question-text">${esc(q.q)}</legend>${q.options.map((o,i)=>`<label class="option"><input type="radio" name="quiz-option" value="${i}" ${answers[current]===i?"checked":""}><span>${esc(o)}</span></label>`).join("")}</fieldset>
  <div class="quiz-controls"><button class="button quiet" type="button" id="q-prev" ${current===0?"disabled":""}>Zurück</button>
  ${current<questions.length-1?'<button class="button dark" id="q-next" type="button">Nächste Frage</button>':""}
  ${count===questions.length || current===questions.length-1?'<button class="button gold" type="button" id="q-grade">Quiz auswerten</button>':""}
  <span class="index">Gesamtfrage ${current+1} / ${questions.length}</span></div><p id="quiz-status" role="status" class="form-status"></p></div></article>`;
  quizPanel.querySelectorAll("[data-story]").forEach(b=>b.onclick=()=>{
    const s=Number(b.dataset.story);
    const start=questions.findIndex(item=>item.story===s);
    const missing=questions.findIndex((item,i)=>item.story===s&&!Number.isInteger(answers[i]));
    setQuestion(missing<0?start:missing);
  });
  quizPanel.querySelectorAll("input[type=radio]").forEach(r=>r.onchange=()=>{
    if(grading)return;
    const previouslyComplete=answers.every(Number.isInteger);
    answers[current]=Number(r.value);saveQuiz();
    const n=answers.filter(Number.isInteger).length;
    document.getElementById("quiz-count").textContent=`${n} / ${questions.length} beantwortet`;
    document.getElementById("quiz-progress").value=n;
    if(!previouslyComplete && n===questions.length && !document.getElementById("q-grade")){
      renderQuiz();quizPanel.querySelector('input:checked')?.focus({preventScroll:true});
    }
  });
  document.getElementById("q-prev").onclick=()=>setQuestion(current-1);
  const next=document.getElementById("q-next");if(next)next.onclick=()=>setQuestion(current+1);
  const gradeButton=document.getElementById("q-grade");if(gradeButton)gradeButton.onclick=gradeQuiz;
}
async function gradeQuiz(){
  if(grading)return;
  const missing=answers.findIndex(v=>!Number.isInteger(v));
  if(missing>=0){setQuestion(missing);return statusText("quiz-status","Hier fehlt noch deine Antwort. Alle 45 Fragen müssen für die Auswertung beantwortet sein.");}
  grading=true;quizPanel.querySelectorAll("button,input").forEach(el=>el.disabled=true);
  statusText("quiz-status","Deine Antworten werden ausgewertet …",true);
  try{
    const result=await (await post("/quiz",{answers:answers.slice()})).json();
    if(!validResult(result))throw new Error("Die Auswertung ist unvollständig. Deine Antworten bleiben erhalten.");
    quizResult=result;saveQuiz();renderResult();document.getElementById("quiz-result-title")?.focus({preventScroll:true});quizPanel.scrollIntoView({block:"start"});
  }catch(error){renderQuiz();statusText("quiz-status",error.message);}
  finally{grading=false;}
}
function renderResult(){
  const result=quizResult;
  const byStory=stories.map((s,si)=>{
    const rows=questions.map((q,i)=>({q,i})).filter(x=>x.q.story===si);
    const correct=rows.filter(({i})=>result.feedback[i].correct).length;
    return `<details><summary><span lang="en">${esc(s.title)}</span> · ${correct} von ${rows.length}</summary><ul>${rows.map(({q,i})=>`<li><strong>${result.feedback[i].correct?"Richtig":"Falsch"} · </strong><span lang="en">${esc(q.q)}</span><p>Deine Wahl: <span lang="en">${esc(q.options[answers[i]])}</span></p><p lang="en">${esc(result.feedback[i].why)}</p></li>`).join("")}</ul></details>`;
  }).join("");
  quizPanel.innerHTML=`<article class="quiz-shell quiz-result"><div class="quiz-meta"><strong>Quiz ausgewertet</strong></div><div class="result-body"><div class="result-title"><h2 tabindex="-1" id="quiz-result-title">${result.passed?"Dein Leseheft ist freigeschaltet.":"Dein Ergebnis"}</h2><div class="score">${result.score} / ${questions.length}</div></div>
  <p>${result.passed?"Lade die drei Summaries und die Concept Map herunter. Unten findest du die Rückmeldung zu jeder Frage.":"Für das Leseheft brauchst du 34 richtige Antworten. Schau dir unten deine Rückmeldung an und probiere es noch einmal."}</p>
  <div class="result-actions">${result.passed?`<button class="button gold" id="reward">${icon("download")} Empire Reading Room (PDF)</button>`:""}<button class="button quiet" id="quiz-retry">Quiz neu starten</button></div><p id="reward-status" class="form-status" role="status"></p><div class="review"><h3>Deine Antworten im Detail</h3>${byStory}</div></div></article>`;
  const reward=document.getElementById("reward");
  if(reward)reward.onclick=async()=>{
    reward.disabled=true;
    try{
      statusText("reward-status","Leseheft wird geladen …",true);
      try{await getDownload("/reward",{ticket:quizResult.ticket},"pdf","Empire_Reading_Room.pdf");}
      catch(firstError){
        // A saved passing attempt can receive a new download ticket after the previous one expires.
        const refreshed=await (await post("/quiz",{answers:answers.slice()})).json();
        if(!validResult(refreshed)||!refreshed.passed) throw firstError;
        quizResult=refreshed;saveQuiz();
        await getDownload("/reward",{ticket:refreshed.ticket},"pdf","Empire_Reading_Room.pdf");
      }
      statusText("reward-status","Das Leseheft wurde zum Download bereitgestellt.",true);
    }catch(error){statusText("reward-status",error.message);}
    finally{reward.disabled=false;}
  };
  document.getElementById("quiz-retry").onclick=()=>{answers=Array(questions.length).fill(null);current=0;quizResult=null;saveQuiz();setQuestion(0);};
}

const mobileMenu=document.getElementById("mobile-menu"), toggle=document.getElementById("menu-toggle");
function setMenu(open){mobileMenu.hidden=!open;toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Kursmenü schließen":"Kursmenü öffnen");}
toggle.onclick=()=>setMenu(mobileMenu.hidden);
mobileMenu.addEventListener("click",()=>setMenu(false));
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!mobileMenu.hidden){setMenu(false);toggle.focus();}});
function route(focus=false){
  const valid=["kurs",...chapters.map(c=>c.id)];
  const hash=location.hash.slice(1);
  if(hash==="main"){document.getElementById("main").focus();return;}
  const page=valid.includes(hash)?hash:"kurs";
  setMenu(false);
  document.querySelectorAll("[data-section]").forEach(s=>s.hidden=s.dataset.section!==page);
  document.querySelectorAll(".head-links a,.mobile-menu a").forEach(a=>{if(a.hash==="#"+page)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  const index=chapters.findIndex(c=>c.id===page);
  const chapterNav=document.getElementById("chapter-navigation");
  chapterNav.hidden=index<0;
  if(index>=0){
    const prev=chapters[index-1],next=chapters[index+1];
    chapterNav.innerHTML=`<a href="#${prev?.id||"kurs"}"><span>Zurück</span>${prev?.title||"Kursübersicht"}</a><a href="#${next?.id||"kurs"}"><span>${next?"Weiter":"Zum Kurs"}</span>${next?.title||"Kursübersicht"}</a>`;
  }
  document.title=(index>=0?chapters[index].title+" · ":"")+"Communication Exam 2027 · VBS";
  if(page==="quiz")initQuiz();
  if(focus){document.getElementById("main").focus({preventScroll:true});window.scrollTo(0,0);}
}
window.addEventListener("hashchange",()=>route(true));route();
