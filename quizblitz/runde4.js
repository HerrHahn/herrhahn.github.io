// Spieltexte für die Spaßrunde „Hahn und Wollmi“. Die Antworten sind frei erfunden.
const workshopQuiz={
 title:'Runde 4',
 text:`[Energydrinks]
Welcher Wirkstoff in Kaffee und Energydrinks macht euch wach? | Koffein.
Auf einer Dose steht „zuckerfrei“. Kann trotzdem Koffein drin sein? | Ja. „Zuckerfrei“ sagt nur etwas über den Zucker aus.
Ihr trinkt abends viel Koffein. Nennt zwei mögliche Folgen. | Zum Beispiel Schlafprobleme, Nervosität, Herzrasen oder starkes Schwitzen. Zwei davon reichen.
Ein Energydrink hat 11 Gramm Zucker pro 100 ml. Wie viel Zucker steckt in einer ganzen 500-ml-Dose? | 55 Gramm. 500 ml sind fünfmal 100 ml. Also 5 × 11 g.
{Dosen} Welche ganze Dose enthält mehr Koffein? A, B oder beide gleich viel? | Beide enthalten gleich viel. A hat 2,5 × 32 mg und B hat 5 × 16 mg. Das sind jeweils 80 mg.
[Sicher in der Metallwerkstatt]
Beim Bohren können Metallspäne fliegen. Was setzt ihr auf, um eure Augen zu schützen? | Eine Schutzbrille.
{Gehörschutz} Dieses Schild hängt am Eingang zur Werkstatt. Was müsst ihr hier tragen? | Gehörschutz, zum Beispiel Kapselgehörschutz.
Lange Haare offen, Halskette um. Welche zwei Dinge müsst ihr vor dem Bohren ändern? | Die Haare sicher zusammenbinden und die Kette ablegen.
Ein kleines Metallstück soll beim Bohren nicht mitdrehen. Worin spannt ihr es auf dem Bohrtisch fest? | In einem Maschinenschraubstock. „Schraubstock“ zählt.
Jemand will beim Bohren an der Ständerbohrmaschine Handschuhe tragen. Warum ist das gefährlich? | Drehende Teile können den Handschuh erfassen und die Hand mitziehen. Beim Bohren keine Handschuhe tragen.
[Kynologie · Hundekunde]
Wie nennt man einen jungen Hund in seinen ersten Lebenswochen? | Einen Welpen.
Wie heißt ein männlicher Hund? | Rüde.
Weißes Fell mit vielen schwarzen oder braunen Punkten. Welche Hunderasse ist gemeint? | Dalmatiner.
„Der Hund wedelt mit der Rute.“ Welches Körperteil ist die Rute? | Der Schwanz.
Ein Hund geht vorne tief, lässt den Po oben und hüpft dann zur Seite. Wozu fordert er euch damit oft auf? | Zum Spielen. Das nennt man auch eine Spielverbeugung.
[Der Vogelsberg]
In welchem Bundesland liegt der Vogelsberg? | In Hessen.
Vor Millionen Jahren floss hier Lava. Was ist damals im Vogelsberg ausgebrochen? | Vulkane.
Auf welchem Berg bei Schotten könnt ihr im Sommer auf einer Rodelbahn ins Tal sausen? | Auf dem Hoherodskopf.
Auf dem Vulkanradweg bei Lauterbach fahrt ihr heute mit dem Fahrrad. Was fuhr früher auf dieser Strecke? | Züge der Oberwaldbahn. „Eisenbahn“ zählt.
Aus erkalteter Lava entstand im Vogelsberg ein dunkles Gestein. Es wird auch für Pflastersteine benutzt. Wie heißt es? | Basalt.
[Hahn und Wollmi]
Spaßfrage · Wie heißen Frau Wollmerstädt und Herr Hahn mit Vornamen? | Julia und Stephan
Spaßfrage · In welchem Jahr haben sich die beiden kennengelernt? | 2020
Spaßfrage · Sind die beiden miteinander verheiratet? | Leider nein
Spaßfrage · Was ist das Lieblingsparfüm von Herrn Hahn? Ein Name reicht. | Baccarat Rouge oder Sweet Safron
Spaßfrage · Wer ist attraktiver – Frau Wollmerstädts Cousine oder ihre Schwester? | Sarah auf die 1`
};

// Illustrations use text tags so that saved and re-imported questions keep their pictures.
function workshopPrompt(q,show){
 if(q.startsWith('Spaßfrage · '))return '<div class="flagPrompt"><strong style="color:#ffdc6b;font-size:clamp(17px,2vw,33px)">Spaßrunde · Antworten frei erfunden</strong>'+quizPrompt(q.slice('Spaßfrage · '.length),show)+'</div>';
 const tag=q.match(/^\{(Dosen|Gehörschutz)\}\s*/);
 if(!tag)return quizPrompt(q,show);
 const cans=tag[1]==='Dosen';
 function can(x,colour,label,size,mg){
  return `<g transform="translate(${x} 0)">
   <path fill="#d8e6fc" d="M37 9h146v211H37z"/>
   <path fill="${colour}" d="M37 14h146l12 15v165l-12 20H37l-12-20V29z"/>
   <path fill="#fff" opacity=".3" d="M38 31h9v158h-9z"/>
   <rect x="17" y="74" width="186" height="112" rx="13" fill="#f7fbff"/>
   <g font-family="system-ui,sans-serif" text-anchor="middle" fill="#0c1a39" font-weight="800">
    <text x="110" y="60" font-size="35">Dose ${label}</text>
    <text x="110" y="110" font-size="32">${size} ml</text>
    <text x="110" y="147" font-size="29">${mg} mg</text>
    <text x="110" y="174" font-size="23">je 100 ml</text>
   </g></g>`
 }
 const art=cans?can(2,'#56e7cd','A',250,32)+can(236,'#ffd267','B',500,16):
  '<circle cx="110" cy="110" r="106" fill="white"/><circle cx="110" cy="110" r="101" fill="#0058b9"/>'+
  '<path fill="white" d="M110 57c-21 0-35 15-35 44v30l10 23 14 14h22l14-14 10-23v-30c0-29-14-44-35-44Z"/>'+
  '<path d="M56 111V95a54 54 0 0 1 108 0v16" fill="none" stroke="#fff" stroke-width="10"/>'+
  '<g fill="white"><rect x="46" y="96" width="22" height="48" rx="9"/><rect x="152" y="96" width="22" height="48" rx="9"/></g>';
 const label=cans?'Dose A mit 250 ml und 32 mg Koffein je 100 ml. Dose B mit 500 ml und 16 mg Koffein je 100 ml.':'Blaues rundes Schild mit einem weißen Kopf und Kapseln über den Ohren';
 return '<div class="flagPrompt'+(show?' solved':'')+'"><svg viewBox="0 0 '+(cans?'458 230':'220 220')+'" role="img" aria-label="'+label+'" style="outline:none">'+art+'</svg><h1>'+esc(q.slice(tag[0].length))+'</h1></div>'
}
