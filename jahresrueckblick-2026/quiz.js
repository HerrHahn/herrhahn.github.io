"use strict";

const get = id => document.getElementById(id);
const videoURL = "https://www.youtube.com/embed/7HxkY_QPg7U?si=SIQJ0HQWlnVAUIg1";
const storageKey = "powi-jahresrueckblick-2026-v1";
const symbols = ["◒", "✳", "◍", "▤", "☀", "⚽"];
const blank = () => ({ index: 0, answers: Array(questions.length).fill(null), done: false });

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || !Array.isArray(saved.answers) || saved.answers.length !== questions.length) return blank();
    const answers = saved.answers.map((v, i) => Number.isInteger(v) && v >= 0 && v < questions[i].options.length ? v : null);
    const open = answers.indexOf(null);
    const last = open === -1 ? questions.length - 1 : open;
    const index = Number.isInteger(saved.index) ? Math.min(last, Math.max(0, saved.index)) : 0;
    return {answers, index, done: saved.done === true && open === -1};
  } catch { return blank(); }
}

let state = loadProgress();
let selected = null;
let lastRoute = "";
function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* The quiz also works without storage. */ }
}
function clock(t) {
  return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
}
function clipLink(t, label) {
  return '<a class="clip" href="#film/' + t + '">' + clock(t) + ' · ' + label + ' ↗</a>';
}
function setFocus(element) {
  element?.focus({preventScroll:true});
}
function topOfPage() {
  window.scrollTo({top:0, behavior:"instant"});
}
const taskLevel = `<span class="ampel-label">KI-Ampel · Stufe Rot</span>
  <span class="ampel-instruction">Bearbeitet den Auftrag ohne KI-Hilfe.</span>`;

function workCards() {
  get("task-grid").innerHTML = tasks.map((t, i) => `
    <article class="topic-card ${t.color}">
    <a class="work-card" href="#auftrag/${i+1}">
      <div class="card-top" aria-hidden="true"><span class="symbol">${symbols[i]}</span><span class="openmark">↗</span></div>
      <span class="tag">${t.tag}</span><h3>${t.title}</h3>
      ${taskLevel}
    </a>
    <a class="tile-pdf" href="${t.pdf}" download aria-label="PDF für ${t.title} herunterladen">↓ Arbeitsblatt als PDF</a>
    <div class="team-slot"></div>
    </article>`).join("");
  document.querySelectorAll(".team-slot").forEach((slot, index) => {
    mountTeam(slot, tasks[index]);
  });
}

function showTask(index) {
  const t = tasks[index];
  get("task-panel").innerHTML = `
    <p class="pageback"><a class="back" href="#auftraege">← Alle Arbeitsaufträge</a></p>
    <article class="task-page ${t.color}">
      <div class="task-top"><span class="tag">${t.tag}</span><h1 tabindex="-1">${t.title}</h1>${taskLevel}</div>
      <div class="task-body"><p class="task-intro">${t.intro}</p>
        <p class="sheet-action"><a class="primary task-download" href="${t.pdf}" download>↓ Arbeitsblatt herunterladen</a><small>PDF · 3 Seiten für Goodnotes oder Ausdruck</small></p>
        <p class="meta">Euer Ergebnis</p><p><strong>${t.product}</strong></p>
        <h2>So geht ihr vor</h2><ol class="step-list">${t.steps.map(s => "<li>"+s+"</li>").join("")}</ol>
        <h2>Passende Filmszenen</h2><div class="clips">${t.clips.map(([time,label]) => clipLink(time,label)).join("")}</div>
        <h2>Präsentation im Kurs</h2><p class="share">${t.share}</p>
        <div class="controls"><button class="secondary" id="print-task">Auftrag drucken</button></div>
      </div>
    </article>`;
  get("print-task").onclick = () => window.print();
}

function showResult() {
  const score = state.answers.filter((answer, i) => answer === questions[i].correct).length;
  get("quiz-panel").innerHTML = `
    <article class="result"><div class="panel-head"><p class="eyebrow">Filmquiz abgeschlossen</p></div>
      <div class="panel-inner"><h1 tabindex="-1">Dein Ergebnis</h1>
        <p class="score">${score}<small> / ${questions.length}</small></p>
        <p>Du hast ${score} von ${questions.length} Fragen richtig beantwortet. Klappe eine Frage auf, um die Lösung und die Filmstelle zu sehen.</p>
        <div class="controls"><a class="primary" href="#auftraege">Arbeitsauftrag wählen ↗</a><button type="button" class="secondary" id="reset">Neu spielen</button></div>
        <h2>Deine Antworten</h2>${questions.map((q, i) => {
          const correct = state.answers[i] === q.correct;
          return `<details class="review"><summary>${correct ? "✓ Richtig" : "✕ Falsch"} · ${i+1}. ${q.prompt}</summary>
            ${correct ? "" : '<p>Deine Antwort: '+ q.options[state.answers[i]] +'</p>'}
            <p><strong>Richtig: ${q.options[q.correct]}</strong></p><p>${q.note}</p>${clipLink(q.time,"Filmstelle ansehen")}</details>`;
        }).join("")}
      </div></article>`;
  get("reset").onclick = () => {
    state = blank();
    selected = null;
    save();
    showQuestion(true);
    topOfPage();
  };
}

function showQuestion(focusHeading = false) {
  const q = questions[state.index];
  const answer = state.answers[state.index];
  const checked = answer !== null;
  const numberDone = state.answers.filter(x => x !== null).length;
  const isLast = state.index === questions.length - 1;
  get("quiz-panel").innerHTML = `
    <article class="panel">
      <div class="panel-head"><p class="eyebrow">Das Filmquiz</p>
        <div class="progress-row"><strong>Frage ${state.index+1} von ${questions.length}</strong><span class="count">${numberDone} beantwortet</span></div>
        <div class="progress-track" role="progressbar" aria-label="Beantwortete Fragen" aria-valuemin="0" aria-valuemax="${questions.length}" aria-valuenow="${numberDone}"><i style="width:${100*numberDone/questions.length}%"></i></div>
      </div><div class="panel-inner">
        <p class="meta">${q.topic}</p><h1 id="question-title" class="question" tabindex="-1">${q.prompt}</h1>
        <div class="choices" role="group" aria-labelledby="question-title">${q.options.map((o,i) => {
          const style = checked && i===q.correct ? "good" : checked && i===answer ? "bad" : "";
          return `<button class="choice ${style}" data-answer="${i}" aria-pressed="${i===(checked ? answer : selected)}" ${checked ? "disabled" : ""}>
            <b aria-hidden="true">${String.fromCharCode(65+i)}</b><span>${o}</span></button>`;
        }).join("")}</div>
        <div id="answer-feedback" tabindex="-1" aria-live="polite">${checked ?
          `<div class="feedback"><strong>${answer===q.correct ? "Richtig!" : "Richtig ist: "+q.options[q.correct]}</strong><p>${q.note}</p>${clipLink(q.time,"Im Film nachsehen")}</div>` : ""}</div>
        <div class="controls"><button class="back" id="back-q" ${state.index===0 ? "hidden" : ""}>← Vorige Frage</button>
          <button class="primary" id="next-q" ${!checked && selected===null ? "disabled" : ""}>${checked ? (isLast ? "Ergebnis ansehen" : "Nächste Frage →") : "Antwort prüfen"}</button>
        </div></div></article>`;
  if (!checked) {
    document.querySelectorAll(".choice").forEach(button => button.onclick = () => {
      selected = Number(button.dataset.answer);
      document.querySelectorAll(".choice").forEach(b => b.setAttribute("aria-pressed", String(b === button)));
      get("next-q").disabled = false;
    });
  }
  get("back-q").onclick = () => {
    state.index--;
    selected=null;
    save();
    showQuestion(true);
  };
  get("next-q").onclick = () => {
    if (!checked) {
      if (selected === null) return;
      state.answers[state.index] = selected;
      selected = null;
      save();
      showQuestion();
      setFocus(get("answer-feedback"));
    } else if (isLast) {
      state.done = true;
      save();
      showResult();
      setFocus(get("quiz-panel").querySelector("h1"));
      topOfPage();
    } else {
      state.index++;
      selected = null;
      save();
      showQuestion(true);
      topOfPage();
    }
  };
  if (focusHeading) setFocus(get("question-title"));
}

function route() {
  const hash = location.hash.slice(1) || "start";
  const requestedTask = /^auftrag\/([1-9]\d*)$/.exec(hash);
  const taskMatch = requestedTask && tasks[Number(requestedTask[1]) - 1] ? requestedTask : null;
  const clipMatch = /^film\/(\d{1,4})$/.exec(hash);
  const film = clipMatch && Number(clipMatch[1]) < 1697;
  const quiz = hash === "quiz";
  const assignments = hash === "auftraege";
  const home = !quiz && !taskMatch;
  get("home").hidden = !home;
  get("quiz-view").hidden = !quiz;
  get("task-view").hidden = !taskMatch;
  const player = get("player");
  if (home) {
    if (film) {
      player.src = videoURL + "&start=" + Number(clipMatch[1]) + "&autoplay=1";
    } else if (!player.hasAttribute("src")) {
      player.src=videoURL;
    }
  } else if (player.hasAttribute("src")) {
    player.removeAttribute("src");
  }
  const link = get("start-quiz");
  link.innerHTML = (state.done ? "Ergebnis ansehen" : state.answers.some(v=>v!==null) ? "Quiz fortsetzen" : "Quiz starten") + ' <span aria-hidden="true">↗</span>';
  const nav = quiz ? "#quiz" : assignments || taskMatch ? "#auftraege" : "#start";
  document.querySelectorAll("nav a").forEach(a => {
    if (a.getAttribute("href") === nav) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  if (quiz) {
    if (state.done) showResult(); else showQuestion();
    if (lastRoute) setFocus(get("quiz-panel").querySelector("h1"));
  }
  if (taskMatch) {
    showTask(Number(taskMatch[1])-1);
    if (lastRoute) setFocus(get("task-panel").querySelector("h1"));
  }
  if (assignments) {
    get("auftraege").scrollIntoView();
    if (lastRoute) setFocus(get("auftraege-h"));
  } else if (film) {
    get("film").scrollIntoView({block:"center"});
    setFocus(player);
  } else {
    topOfPage();
  }
  document.title = (quiz ? "Filmquiz" : taskMatch ? tasks[Number(taskMatch[1])-1].title : "Fiebertraum 2026") + " – PoWi-Jahresrückblick";
  lastRoute = hash;
}
document.querySelector(".skip").onclick = e => { e.preventDefault(); get("inhalt").focus(); };
workCards();
window.addEventListener("hashchange",route);
route();
