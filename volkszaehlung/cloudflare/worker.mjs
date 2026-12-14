const catalog = [
  "Grundlehrgang",
  "Truppmann Teil 2",
  "Truppführerlehrgang",
  "Gruppenführerlehrgang",
  "Zugführerlehrgang",
  "Lehrgang Verbandsführer",
  "Lehrgang VB für Feuerwehrführungskräfte",
  "Fortbildung Gruppen-/Zugführer",
  "Atemschutzgeräteträgerlehrgang",
  "Atemschutzgeräteträgerlehrgang II",
  "Maschinist für Löschfahrzeuge",
  "Sprechfunklehrgang",
  "Sanitäter der Freiw. Feuerwehr",
  "Techn. Hilfeleistung – Verkehrsunfall",
  "Techn. Hilfeleistung – Bau",
  "Techn. Hilfeleistung – Bahn I",
  "Techn. Hilfeleistung – Bahn II",
  "GABC-Einsatz",
  "Führer im GABC-Einsatz",
  "GABC für Wehrführer",
  "Drehleitermaschinistenlehrgang",
  "Bootsführerlehrgang",
  "Kartenkundelehrgang",
  "GABC-Dekontamination P",
  "GABC-Erkundung",
  "Gerätewartelehrgang",
  "Atemschutzgerätewartelehrgang I",
  "Atemschutzgerätewartelehrgang II",
  "Kreisausbilderlehrgang",
  "Brandschutzerziehung",
  "Motorkettensägenlehrgang",
  "Vorbeugender baul. Brandschutz",
  "Katastrophenschutzlehrgänge",
  "JuLeiCa – gültige Jugendleiter-Card",
  "Jugendarbeit in der Feuerwehr (Kompaktlehrgang)",
  "Arbeit mit Kindern unter 10 in der Feuerwehr (Kompaktlehrgang)",
  "Grundlagen der Jugendarbeit (Einzelbaustein)",
  "Grundlagen der Arbeit mit Kindern unter 10 (Einzelbaustein)",
  "Rechte und Pflichten in der Kinder- und Jugendfeuerwehr (Einzelbaustein)",
  "Kindeswohl schützen",
  "Schutzkonzepte für die Feuerwehr",
  "Unfallverhütung in der Jugendfeuerwehr",
  "Wertungsrichter auf Kreis- und Stadtebene",
  "Absturzsicherung",
  "Feuerwehrspezifische Erste Hilfe",
  "Fahrberechtigung für Einsatzfahrzeuge (Feuerwehrführerschein)",
  "Wärmebildkamera",
  "Türöffnung (Module 1–3)",
  "Innenbrandbekämpfung und Einsatztraining",
  "Seminar Elektroantriebe (ASM)",
  "Maschinelle Zugeinrichtung",
  "Führungsnachwuchskompetenz (Baustein N)",
  "Führungslehre – Persönlichkeit und Führungsverhalten (Baustein A)",
  "Lagedarstellung und Lageführung mit ELW und Geobyte",
  "Fachberatung Bevölkerungsinformation und Medienarbeit",
  "Leiter einer Feuerwehr (F VI)",
  "Ausbilder in der Feuerwehr",
  "Atemschutzgeräteträger in der Brandsimulationsanlage",
  "Technische Hilfeleistung – Lkw-Rettung (Fortbildungsseminar)",
  "Brandbekämpfung und Hilfeleistung in Tunnelanlagen",
  "Instrukteur der Absturzsicherung",
  "Ersteinsatz bei Waldbränden (Gruppenführung)",
  "Einsatzleitung bei Waldbränden (Zug- und Verbandsführung)",
  "Instrukteur für Waldbrandbekämpfung",
  "Grundlagenlehrgang der Stabsarbeit (Führungshilfspersonal)",
  "Einführung in die Stabsarbeit (Sachgebietsleitung)",
  "Gruppenführer PSNV-B",
  "Kettensägenlehrgang in Kassel",
  "Kettensägen-Seminar auf Kreisebene",
  "Fortbildung für FF-Sanitäter – Herz-Lungen-Wiederbelebung (HLW)",
  "Fortbildung für FF-Sanitäter – Besondere Einsatzlagen",
  "BOS Drohnenpilot"
];
const tables = [
  "CREATE TABLE IF NOT EXISTS meldungen (\n  id TEXT PRIMARY KEY,\n  firstName TEXT NOT NULL, lastName TEXT NOT NULL,\n  street TEXT NOT NULL, houseNumber TEXT NOT NULL,\n  zip TEXT NOT NULL, city TEXT NOT NULL\n)",
  "CREATE TABLE IF NOT EXISTS limits (\n  bucket TEXT PRIMARY KEY, expires INTEGER NOT NULL, hits INTEGER NOT NULL\n)",
  "CREATE INDEX IF NOT EXISTS limits_expires ON limits(expires)",
  "CREATE TABLE IF NOT EXISTS qualifikationen (id TEXT PRIMARY KEY, licence TEXT NOT NULL, expiryMode TEXT NOT NULL, expiryDate TEXT NOT NULL, classExpiry TEXT NOT NULL, rank TEXT NOT NULL, position TEXT NOT NULL, courses TEXT NOT NULL)"
];
const fields = [
  ["lastName", "Nachname", 80], ["firstName", "Vorname", 80],
  ["street", "Straße", 120], ["houseNumber", "Hausnummer", 16],
  ["zip", "PLZ", 5], ["city", "Wohnort", 100]
];
const additionalFields = ["licence","expiryMode","expiryDate","classExpiry","rank","position","courses"];
const setup = new WeakMap();
async function ensureTables(db) {
  if (!setup.has(db)) setup.set(db, db.batch(tables.map(sql => db.prepare(sql))).catch(error => { setup.delete(db); throw error; }));
  await setup.get(db);
}
function expiryLabel(row) {
  if (row.expiryMode === "date") return row.expiryDate;
  if (row.expiryMode === "none") return "Kein Führerschein";
  if (row.expiryMode === "not-listed") return "Kein Datum eingetragen";
  return "";
}
const headers = {
  "Cache-Control": "no-store, private", "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin", "X-Frame-Options": "DENY"
};
const videoId = "vmHJlW7EQMc";
const encoder = new TextEncoder();
const json = (body, status = 200, extra = {}) => Response.json(body, { status, headers: { ...headers, ...extra } });
const textError = (message, status) => json({ message }, status);

function adminPage(message = "", status = 200) {
  const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#17191b"><title>CSV-Export · Volkszählung</title>
  <style>*{box-sizing:border-box}body{margin:0;background:#f3f3ef;font:1rem/1.5 system-ui,sans-serif;color:#17191b}main{max-width:31rem;margin:clamp(1rem,9vh,6rem) auto;background:#fff;border-top:5px solid #df0030;padding:clamp(20px,5vw,36px);border-radius:8px}header{font-weight:650;font-size:.88rem;color:#53585a}h1{font-size:2rem;line-height:1.13;letter-spacing:-.04em;margin:.7rem 0}label{display:block;font-weight:650;margin-top:1.5rem}input,button{width:100%;font:inherit;min-height:48px;border-radius:6px;padding:.65rem .8rem}input{margin-top:.3rem;border:1px solid #929795}button{background:#c9002c;color:white;border:0;font-weight:700;cursor:pointer;margin-top:1rem}a{color:#960020}p[role=alert]{padding:.65rem;background:#fff0f2;border-left:3px solid #ca002d}:focus-visible{outline:3px solid #990022;outline-offset:3px}</style>
  </head><body><main><header>Löschzug Grünberg Mitte · Wehrführung</header><h1>Volkszählung exportieren</h1><p>Die CSV-Datei enthält alle Rückmeldungen, sortiert nach Nachname und Vorname.</p>
  ${message ? '<p role="alert">' + message + '</p>' : ''}
  <form method="post" action="/verwaltung/export"><label for="pw">Passwort der Wehrführung</label><input id="pw" name="password" type="password" maxlength="160" autocomplete="current-password" required><button type="submit">CSV herunterladen</button></form></main></body></html>`;
  return new Response(html, { status, headers: { ...headers,
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"
  }});
}

async function smallBody(request) {
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 8192) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new Blob(chunks).text();
}

async function digest(value) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(value)));
}

async function passwordMatches(input, password) {
  const [a, b] = await Promise.all([digest(input), digest(password)]);
  let difference = 0;
  for (let i = 0; i < a.length; i++) difference |= a[i] ^ b[i];
  return difference === 0;
}

async function withinLimit(db, bucket, max, seconds) {
  const now = Math.floor(Date.now() / 1000);
  await db.prepare("DELETE FROM limits WHERE expires <= ?").bind(now).run();
  const result = await db.prepare(
    "INSERT INTO limits(bucket,expires,hits) VALUES(?,?,1) " +
    "ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 WHERE hits < ? RETURNING hits"
  ).bind(bucket, now + seconds, max).first();
  return Boolean(result);
}

function cleanEntry(body) {
  if (!body || typeof body !== "object" || typeof body.id !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.id)) return null;
  const entry = { id: body.id };
  for (const [key, , max] of fields) {
    if (typeof body[key] !== "string") return null;
    const value = body[key].trim().normalize("NFC");
    if (!value || value.length > max || /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/.test(value)) return null;
    entry[key] = value;
  }
  const lengths = {licence:100, rank:100, position:160, classExpiry:180};
  for (const [key,max] of Object.entries(lengths)) {
    if (typeof body[key] !== "string") return null;
    const value = body[key].trim().normalize("NFC");
    if (value.length > max || /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/.test(value)) return null;
    entry[key] = value;
  }
  if (!entry.rank || !entry.licence || !["none","date","not-listed"].includes(body.expiryMode)) return null;
  entry.expiryMode = body.expiryMode;
  entry.expiryDate = body.expiryDate;
  if (entry.expiryMode === "date") {
    if (typeof entry.expiryDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(entry.expiryDate)) return null;
    const parsed = new Date(entry.expiryDate);
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0,10) !== entry.expiryDate) return null;
  } else if (entry.expiryDate !== "") return null;
  if (entry.expiryMode === "none" && (entry.licence !== "kein Führerschein" || entry.classExpiry !== "")) return null;
  if (!Array.isArray(body.courses) || body.courses.length > catalog.length || body.courses.some(course => !catalog.includes(course))) return null;
  entry.courses = JSON.stringify(catalog.filter(course => body.courses.includes(course)));
  return /^[0-9]{5}$/.test(entry.zip) ? entry : null;
}

async function saveEntry(request, env, client) {
  if ((request.headers.get("Content-Type") || "").split(";")[0] !== "application/json")
    return textError("Ungültiges Datenformat.", 415);
  const raw = await smallBody(request);
  if (raw === null) return textError("Datenmenge zu groß.", 413);
  let body;
  try { body = JSON.parse(raw); } catch { return textError("Ungültige Eingabe.", 400); }
  const entry = cleanEntry(body);
  if (!entry) return textError("Bitte prüfe deine Angaben, insbesondere PLZ und Ablaufdatum.", 422);
  if (!await withinLimit(env.DB, "eintrag-" + client, 120, 600))
    return textError("Zu viele Rückmeldungen in kurzer Zeit. Bitte versuche es in zehn Minuten erneut.", 429);
  // A retry after a lost response must produce one row, without replacing an earlier submission.
  const columns = fields.map(([key]) => key);
  const results = await env.DB.batch([
    env.DB.prepare("INSERT INTO meldungen (id," + columns.join(",") + ") VALUES (?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING")
      .bind(entry.id, ...columns.map(key => entry[key])),
    env.DB.prepare("INSERT INTO qualifikationen (id," + additionalFields.join(",") + ") VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING")
      .bind(entry.id, ...additionalFields.map(key => entry[key])),
    env.DB.prepare("SELECT * FROM meldungen JOIN qualifikationen USING (id) WHERE id=?").bind(entry.id)
  ]);
  if (![...columns,...additionalFields].every(key => results[2].results[0]?.[key] === entry[key]))
    return textError("Diese Übermittlung ist bereits vergeben. Bitte lade das Formular neu.", 409);
  return json({ saved: true, videoId });
}

function csvCell(value) {
  const raw = String(value);
  const safe = /^[\s\uFEFF]*[=+@\-＝＋＠－]/u.test(raw) ? "'" + raw : raw;
  return '"' + safe.replaceAll('"', '""') + '"';
}

async function exportCsv(request, env, client) {
  if (request.headers.get("Origin") !== new URL(request.url).origin) return adminPage("Bitte öffne den Export über den Bereich der Wehrführung.", 403);
  if ((request.headers.get("Content-Type") || "").split(";")[0] !== "application/x-www-form-urlencoded") return adminPage("Ungültiges Formular.", 415);
  const raw = await smallBody(request);
  if (raw === null) return adminPage("Eingabe zu lang.", 413);
  if (!await withinLimit(env.DB, "export-" + client, 6, 900) || !await withinLimit(env.DB, "export-gesamt", 100, 900))
    return adminPage("Zu viele Versuche. Bitte warte 15 Minuten.", 429);
  const password = new URLSearchParams(raw).get("password") || "";
  if (!password || !await passwordMatches(password, env.ADMIN_PASSWORD))
    return adminPage("Das Passwort stimmt nicht. Bitte versuche es erneut.", 401);
  const { results } = await env.DB.prepare("SELECT * FROM meldungen LEFT JOIN qualifikationen USING (id) ORDER BY id").all();
  const collator = new Intl.Collator("de", { sensitivity: "base" });
  results.sort((a,b) => collator.compare(a.lastName,b.lastName) || collator.compare(a.firstName,b.firstName));
  const rows = [[...fields.map(([, title]) => title), "Aktueller Führerschein","Ablaufdatum Führerschein","Befristete Klassen und Ablaufdaten","Dienstgrad","Dienststellung",...catalog]];
  for (const row of results) {
    const chosen = new Set(JSON.parse(row.courses || "[]"));
    rows.push([...fields.map(([key]) => row[key]),row.licence || "",expiryLabel(row),row.classExpiry || "",row.rank || "",row.position || "",...catalog.map(course => chosen.has(course) ? "Ja" : "")]);
  }
  const csv = "\uFEFF" + rows.map(row => row.map(csvCell).join(";")).join("\r\n") + "\r\n";
  const date = new Date().toISOString().slice(0,10);
  return new Response(csv, { headers: { ...headers, "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition": 'attachment; filename="Volkszaehlung-' + date + '.csv"' } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");
    const isEntry = url.pathname === "/api/eintrag";
    const cors = isEntry && origin && origin === env.FORM_ORIGIN ? {
      "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin"
    } : {};
    if (isEntry && !cors["Access-Control-Allow-Origin"]) return textError("Formularadresse nicht freigegeben.", 403);
    if (isEntry && request.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...headers, ...cors } });
    if (url.pathname === "/verwaltung" && request.method === "GET") return adminPage();
    if ((!isEntry && url.pathname !== "/verwaltung/export") || request.method !== "POST") return textError("Seite nicht gefunden.", 404);
    let response;
    try {
      if (!env.DB || !env.ADMIN_PASSWORD || !env.FORM_ORIGIN) throw new Error("Setup incomplete");
      await ensureTables(env.DB);
      const ip = request.headers.get("CF-Connecting-IP") || "local";
      const saltKey = await crypto.subtle.importKey("raw", encoder.encode(env.ADMIN_PASSWORD), {name:"HMAC",hash:"SHA-256"}, false, ["sign"]);
      const day = new Date().toISOString().slice(0,10);
      const sig = new Uint8Array(await crypto.subtle.sign("HMAC", saltKey, encoder.encode(day + "|" + ip)));
      const client = Array.from(sig, byte => byte.toString(16).padStart(2, "0")).join("");
      response = isEntry ? await saveEntry(request, env, client) : await exportCsv(request, env, client);
    } catch {
      const message = "Der Dienst ist gerade nicht erreichbar. Bitte versuche es später erneut.";
      response = isEntry ? textError(message, 503) : adminPage(message, 503);
    }
    Object.entries(cors).forEach(([name, value]) => response.headers.set(name, value));
    return response;
  }
};
