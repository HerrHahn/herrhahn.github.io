"use strict";

const heartPixels = [
  "01100110",
  "11111111",
  "11111111",
  "11111111",
  "01111110",
  "00111100",
  "00011000"
];

function drawTeamHeart(canvas, progress) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const gap = Math.round((1 - progress) * 5);
  const x = 14, y = 8, size = 3;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  heartPixels.forEach((row, r) => [...row].forEach((on, c) => {
    if (on === "0") return;
    ctx.fillStyle = r === 1 && (c === 1 || c === 5) ? "#ffe5f3" : r > 3 ? "#eb528d" : "#ff93c5";
    ctx.fillRect(x + c * size + (c < 4 ? -gap : gap), y + r * size, size, size);
  }));
  if (progress > .82) {
    ctx.fillStyle = "#d8ff57";
    [[6,13],[44,6],[41,26]].forEach(([sx,sy]) => {
      ctx.fillRect(sx - 2, sy, 6, 2);
      ctx.fillRect(sx, sy - 2, 2, 6);
    });
  }
}

const loveMessages = new Map([
  ["sophie", "Zum Glück keine Männer dabei."],
  ["zoe", "Eine sportliche Paarung. Klimmzüge müssen drin sein."],
  ["toni", "Toni regelt's!"],
  ["lea", "Mit Lea läuft's!"],
  ["alex", "Alex hat's im Griff, auch wenn es nicht um Autos geht."],
  ["nikita", "Wenn man jetzt noch sehen würde, dass er trainiert, wäre der Score noch höher."],
  ["marlon", "Mit Flo wäre der Score höher."],
  ["flo", "Mit Marlon wäre der Score höher gewesen."],
  ["valeria", "Perfect Match!"],
  ["laura", "Perfect Match!"],
  ["lars", "Lars Christmas ist im Liebesmodus."],
  ["moritz", "Der Surferboy crashed den Score"],
  ["felix", "Auch mit langen Hosen ein gutes Match."],
  ["niclas", "Finger weg von Niclas, der hat ne Freundin!"],
  ["mona", "Mit Mona sehen alle gut aus!"],
  ["marcel", "So schnell wie sein Auto!"],
  ["dragana", "Dragana passt zu allen."],
  ["emily", "Emily ist immer ein tolles Match."]
]);

const floAliases = new Set(["florentine", "pepina", "pepina florentine"]);

function normalizedName(name) {
  return name.trim().replace(/\s+/gu, " ").normalize("NFKC").toLocaleLowerCase("de");
}

function nameKey(names) {
  return JSON.stringify(names.map(normalizedName).sort());
}

function showNameMessages(result, names) {
  const shown = new Set();
  for (const name of names) {
    const normalized = normalizedName(name);
    const key = floAliases.has(normalized) ? "flo" : normalized;
    if (!loveMessages.has(key) || shown.has(key)) continue;
    shown.add(key);
    const message = document.createElement("p");
    const label = document.createElement("b");
    label.textContent = name;
    message.append(label, document.createElement("br"), loveMessages.get(key));
    result.append(message);
  }
}

function mountTeam(slot, task) {
  const key = "powi-team-2026:" + task.pdf;
  let roster = {names: ["", "", ""], played: false};
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved?.names) && saved.names.length === 3 && saved.names.every(n => typeof n === "string")) {
      roster = {names: saved.names.map(n => n.slice(0, 40)), played: saved.played === true};
    }
  } catch { /* Storage is optional on shared or private devices. */ }

  slot.innerHTML = `<form class="team-form">
    <fieldset><legend>Euer Dreierteam</legend>
      <div class="name-grid">${[1,2,3].map(n => `
        <label>Name ${n}<input type="text" maxlength="40" autocomplete="off" spellcheck="false" placeholder="Vorname" required></label>`).join("")}</div>
    </fieldset>
    <div class="arcade">
      <canvas width="52" height="36" aria-hidden="true"></canvas>
      <div class="arcade-readout"><b aria-hidden="true">LOVE<span>SCORE</span></b><span class="meter" aria-hidden="true">– %</span></div>
      <button class="play-score" type="submit">Spielen</button>
    </div>
    <div class="score-result" aria-live="polite"></div>
    <small class="game-note">Die wahre Magie der Liebe. 100% echt.</small>
  </form>`;
  const form = slot.querySelector("form");
  form.setAttribute("aria-label", "Dreierteam für " + task.title);
  const inputs = [...form.querySelectorAll("input")];
  const canvas = form.querySelector("canvas");
  const meter = form.querySelector(".meter");
  const result = form.querySelector(".score-result");
  const button = form.querySelector("button");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let salt;
  try {
    salt = localStorage.getItem("powi-lovescore-seed");
    if (!salt) {
      salt = String(Math.random());
      localStorage.setItem("powi-lovescore-seed", salt);
    }
  } catch { salt = String(Math.random()); }

  function saveRoster() {
    try { localStorage.setItem(key, JSON.stringify(roster)); } catch { /* Keep working in memory. */ }
  }

  function rating(names) {
    let value = 2166136261;
    for (const char of salt + nameKey(names)) {
      value = Math.imul(value ^ char.charCodeAt(0), 16777619);
    }
    return 1 + ((value >>> 0) % 100);
  }

  function complete() {
    return roster.names.every(name => name.trim().length > 0);
  }

  function finish() {
    const names = roster.names.map(name => name.trim());
    const total = rating(names);
    drawTeamHeart(canvas, 1);
    meter.textContent = total + " %";
    const caption = document.createElement("strong");
    const line = total >= 80 ? "Drei Herzen, ein Highscore!" : total >= 45 ? "Team-Kombo freigeschaltet!" : "Bonusrunde für Chaosprofis!";
    caption.textContent = "Team-Lovescore " + total + " % · " + line;
    const pairs = document.createElement("ul");
    for (const [a,b] of [[0,1],[0,2],[1,2]]) {
      const row = document.createElement("li");
      const pair = document.createElement("span");
      const score = document.createElement("b");
      pair.textContent = names[a] + " + " + names[b];
      score.textContent = rating([names[a],names[b]]) + " %";
      row.append(pair, score);
      pairs.append(row);
    }
    result.replaceChildren(caption, pairs);
    showNameMessages(result, names);
    button.disabled = false;
    button.textContent = "Nochmal";
  }

  function idle() {
    cancelAnimationFrame(frame);
    drawTeamHeart(canvas, 0);
    meter.textContent = "– %";
    result.replaceChildren();
    button.disabled = !complete();
    button.textContent = "Spielen";
  }

  inputs.forEach((input,i) => {
    input.value = roster.names[i];
    input.addEventListener("input", () => {
      roster.names[i] = input.value;
      roster.played = false;
      saveRoster();
      idle();
    });
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!complete()) return;
    idle();
    roster.played = true;
    saveRoster();
    if (motion.matches) { finish(); return; }
    button.disabled = true;
    button.textContent = "Lädt …";
    const start = performance.now();
    const total = rating(roster.names);
    function animate(now) {
      const p = Math.min(1, (now - start) / 1100);
      if (p === 1 || motion.matches) { finish(); return; }
      drawTeamHeart(canvas, Math.floor(p * 12) / 12);
      meter.textContent = Math.floor(total * p) + " %";
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  });

  if (complete() && roster.played) finish(); else idle();
}
