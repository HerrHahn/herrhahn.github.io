const seniorQuiz={
 title:'Runde 5',
 text:`[Geografie weltweit]
Welche Meerenge trennt in Istanbul den europäischen vom asiatischen Teil der Stadt? | Der Bosporus.
Ihr fahrt mit dem Schiff durch den Panamakanal. Zwischen welchen beiden Ozeanen wechselt ihr? | Atlantik und Pazifik. Das Karibische Meer gehört zum Atlantik.
Ihr steht am Kap Agulhas. Welchen Rekord hält dieses Kap, den viele dem Kap der Guten Hoffnung zuschreiben? | Es ist der südlichste Punkt des afrikanischen Festlands.
Kanada teilt sich die kleine Hans-Insel mit einem europäischen Königreich. Mit welchem? | Mit dem Königreich Dänemark. Die Grenze verläuft zwischen Kanada und Grönland.
Nur zwei Binnenstaaten der Welt haben ausschließlich Binnenstaaten als Nachbarn. Einer ist Liechtenstein. Welcher liegt in Zentralasien? | Usbekistan. Von dort muss man mindestens zwei Staatsgrenzen überqueren, um zum offenen Meer zu gelangen.
[Netflix für Gen Z]
Auf welches Internat kommt Wednesday Addams nach dem Vorfall mit den Piranhas? | Nevermore Academy. „Nevermore“ reicht.
Welche dreistellige Spielernummer trägt Seong Gi-hun in „Squid Game“? | 456.
Die reichen Kids in „Outer Banks“ heißen Kooks. Wie nennt sich die Clique um John B? | Die Pogues.
„Stranger Things“ verbindet drei Identitäten. Wie heißt Vecna mit bürgerlichem Namen und welche Nummer trug er im Labor? | Henry Creel und 001. „One“ oder „Eins“ zählt ebenfalls als Nummer.
Wie wurde jede Folge von „Adolescence“ gedreht? Nennt je eine Besonderheit beim Schnitt und beim Zeitverlauf. | Eine einzige durchgehende Aufnahme ohne Schnitt. Die Handlung läuft in Echtzeit.
[Memes]
{Meme 1} Im Original sitzt hier ein Hund. Welche drei englischen Wörter sagt er? | „This is fine.“ Er bleibt gelassen, obwohl um ihn herum alles brennt.
{Meme 2} Wie heißt dieser Internetstreich und wer singt im Video? | Ein Rickroll. Im Video singt Rick Astley „Never Gonna Give You Up“.
{Meme 3} Welches absichtlich falsch geschriebene Börsenwort passt hier? Erklärt den Witz. | „Stonks“ statt „stocks“. Ich feiere das als Spartrick, obwohl ich am Ende 35,01 € mehr zahle.
{Meme 4} Wie heißt die Meme-Vorlage auf Englisch? Erklärt, wofür der Blick nach links steht. | „Distracted Boyfriend“. Die nächste Folge lockt mich, obwohl ich mich an meinen Lernplan halten wollte.
{Meme 5} „Noch Fragen fürs Abi?“, fragt Herr Hahn kurz vor dem Klingeln. Beschriftet beide Knöpfe und nennt für jede Wahl einen Nachteil. | Zum Beispiel „Fragen“ – alle müssen länger bleiben. „Schweigen“ – ich verstehe das Thema weiter nicht. Zwei passende Optionen mit je einem Nachteil zählen.
[Hitler]
In welchem Jahr wurde Adolf Hitler Reichskanzler? | 1933, am 30. Januar.
„Das Volk wählte Hitler direkt zum Reichskanzler.“ Korrigiert den Satz. Wer übertrug ihm das Amt und wie? | Reichspräsident Paul von Hindenburg ernannte Hitler zum Reichskanzler.
Welche antisemitischen Gesetze von 1935 schränkten politische Rechte ein und verboten bestimmte Ehen? | Die Nürnberger Gesetze. Gemeint sind das Reichsbürgergesetz und das sogenannte Blutschutzgesetz.
Hitler behauptete am 1. September 1939 im Reichstag, es werde „zurückgeschossen“. Was sollte das „zurück“ verschleiern? | Deutschland hatte Polen überfallen. Hitler stellte den Angriff als Selbstverteidigung dar.
Wie halfen die Reichstagsbrandverordnung und das Ermächtigungsgesetz Hitler 1933 beim Aufbau der Diktatur? Nennt je eine Wirkung. | Die Verordnung setzte Grundrechte außer Kraft und erleichterte die Verfolgung der Opposition. Das Gesetz erlaubte der Regierung, ohne das Parlament Gesetze zu erlassen.
[Jugendwörter erklären]
„Ich winke zurück. Die Person meint den Typen hinter mir. Minus 1.000 Aura.“ Was habe ich gerade verloren? | Coolness oder Ansehen. Mir ist etwas Peinliches passiert.
„Drei Stunden früher Schluss und der Bus kommt sofort. Das ist Peak.“ Wie bewertet die Person den Moment? | Als absoluten Höhepunkt. Besser geht’s kaum.
Sieben Minuten Sprachnachricht über Liebeskummer. Die einzige Antwort lautet „Das crazy“. Warum kann das enttäuschend wirken? | Die Floskel klingt nach einer Reaktion, geht aber kaum auf das Erzählte ein. Sie kann Desinteresse oder Ratlosigkeit ausdrücken.
„Meine Facharbeit ist weg. Ich bin kurz vorm Crashout.“ Was droht hier, und was unterscheidet das von normalem Genervtsein? | Ein Ausraster oder Zusammenbruch. Die Person steht kurz davor, die Kontrolle über ihre Reaktion zu verlieren.
„Fürs Abi reicht ein Nachmittag. Wer mehr lernt, ist dumm.“ Woran würde man Ragebait erkennen? Was unterscheidet ihn von Clickbait? | Ragebait soll gezielt Wut und Reaktionen auslösen. Clickbait soll zum Anklicken verleiten, etwa durch Neugier. Beides kann zusammen auftreten.`
};

function seniorPrompt(q,show){
 const tag=q.match(/^\{Meme ([1-5])\}\s*/);
 if(!tag)return workshopPrompt(q,show);
 const n=Number(tag[1]);
 const memes={
  1:['Ein Capybara trinkt gelassen Kaffee in einer brennenden Küche.','Morgen Abi. Heute zum ersten Mal den Lehrplan geöffnet.'],
  3:['Eine Katze im Anzug posiert vor einem steigenden Börsenkurs.','Ich bestelle für 40 € extra, um 4,99 € Versand zu sparen.'],
  4:['Ein Mann schaut einer anderen Frau hinterher. Die Frau links ist die nächste Folge, der Mann bin ich, rechts steht mein entsetzter Lernplan.',''],
  5:['Eine Person schwitzt vor zwei roten Knöpfen und kann sich nicht entscheiden.','']
 };
 const media=n===2?
  '<div class="abiChat"><b>💬 Abi-Chat · heute</b><span>Hab die Lösungen für morgen 👀</span><span>📎 Abi_2027.pdf</span><span>Warum singt da ein Typ aus den 80ern? 😭</span></div>':
  '<div class="memeArt meme'+n+'" role="img" aria-label="'+esc(memes[n][0])+'">'+
  (n===4?'<div class="memeLabels"><b>Nächste Folge</b><b>Ich</b><b>Mein Lernplan</b></div>':'')+'</div>';
 const caption=memes[n]?.[1];
 return '<div class="memePrompt'+(show?' solved':'')+'">'+media+'<div class="memeCopy">'+
  (caption?'<strong>'+esc(caption)+'</strong>':'')+'<h1>'+esc(q.slice(tag[0].length))+'</h1></div></div>'
}
