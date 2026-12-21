// Built-in quiz. The flag references survive an editor export and re-import.
const challenge={
 title:'11 BG · Runde 2',
 text:`[Games]
Jason und Lucia ziehen 2026 durch den fiktiven US-Bundesstaat Leonida. Wie heißt das Spiel? | Grand Theft Auto VI (GTA 6)
Ein Minecraft-Entwickler vertauschte beim Modellieren die Maße eines Tiers. Daraus entstand der Creeper. Welches Tier sollte es werden? | Ein Schwein.
1981 sprang eine Figur namens Jumpman in „Donkey Kong“ über Fässer. Unter welchem Namen kennt ihr sie heute? | Mario.
Ein Spiel läuft mit 60 Bildern pro Sekunde. Eine Aktion dauert genau 15 Frames. Wie viele Millisekunden sind das? | 250 Millisekunden. 15 von 60 Frames entsprechen einer Viertelsekunde.
Der Name „Tetris“ verbindet das griechische Wort für eine Zahl mit einer Sportart. Welche Zahl und welcher Sport sind gemeint? | Vier und Tennis. Jeder Spielstein besteht aus vier Quadraten.
[Flaggen]
{Flagge 1} Zu welchem Land gehört diese Flagge? | Japan.
{Flagge 2} Zu welchem Land gehört dieses gelbe Kreuz auf blauem Grund? | Schweden.
{Flagge 3} Zu welchem heutigen EU-Staat gehört diese Flagge? | Tschechien (Tschechische Republik).
{Flagge 4} Welches Land hat hier seine Flagge gehisst? | Island. Bei Norwegen sind Rot und Blau vertauscht.
{Flagge 5} Welcher Inselstaat im Indischen Ozean führt diese Flagge? | Die Seychellen.
[Promi-Gossip]
Taylor Swift kündigte 2025 die Verlobung einer Englischlehrerin mit einem Sportlehrer an. Welchen NFL-Star meinte sie damit? | Travis Kelce.
Im Musikvideo zu „Taste“ liefert sich Sabrina Carpenter ein Duell mit der „Wednesday“-Darstellerin. Wie heißt die Schauspielerin? | Jenna Ortega.
Selena Gomez heiratete im September 2025 einen Musikproduzenten. Wie heißt er? | Benny Blanco.
Bad Bunny holte beim Super Bowl 2026 einen Überraschungsgast auf die Bühne. Wer sang „Die with a Smile“ als Salsa-Version? | Lady Gaga.
Beyoncé und Nicole Kidman gehörten 2026 zum Gastgeberteam der Met Gala. Welche der beiden Williams-Schwestern war ebenfalls dabei? | Venus Williams.
[Weltkriege]
Mit dem deutschen Überfall auf welches Land begann am 1. September 1939 der Zweite Weltkrieg in Europa? | Polen.
In welcher Stadt wurde 1914 der österreichisch-ungarische Thronfolger Franz Ferdinand ermordet? | Sarajevo.
Am D-Day, dem 6. Juni 1944, landeten die Westalliierten an fünf Stränden. In welcher französischen Region lagen sie? | In der Normandie.
Ein Schüler sagt, der Versailler Vertrag habe am 11. November 1918 die Kämpfe beendet. Was trat an diesem Tag in Kraft und wann wurde der Vertrag unterzeichnet? | 1918 trat der Waffenstillstand von Compiègne in Kraft. Der Versailler Vertrag wurde 1919 unterzeichnet.
Was vereinbarten Hitler und Stalin 1939 im geheimen Zusatzprotokoll zu ihrem Nichtangriffspakt über Polen? | Sie planten die Aufteilung Polens in eine deutsche und eine sowjetische Interessensphäre.
[Ukraine]
Wie heißt die Hauptstadt der Ukraine? | Kyjiw (Kiew oder Kyiv).
Ihr steht in der Hafenstadt Odesa am Strand. Auf welches Meer blickt ihr? | Auf das Schwarze Meer.
Welcher Fluss teilt die ukrainische Hauptstadt in ein linkes und ein rechtes Ufer und fließt weiter zum Schwarzen Meer? | Der Dnipro (Dnepr oder Dnieper).
1991 stimmten über 90 Prozent der Abstimmenden in der Ukraine mit Ja. Welche Entscheidung bestätigten sie? | Die Unabhängigkeit der Ukraine von der Sowjetunion.
Was löste im November 2013 die ersten Euromaidan-Proteste aus? | Die Regierung legte das geplante Assoziierungsabkommen mit der EU auf Eis.`
};

const flags=[
 ['0 0 900 600','<path fill="white" d="M0 0h900v600H0z"/><circle fill="#bc002d" cx="450" cy="300" r="180"/>','Roter Kreis mittig auf weißem Grund'],
 ['0 0 16 10','<path fill="#006aa7" d="M0 0h16v10H0z"/><path stroke="#fecc02" stroke-width="2" d="M6 0v10M0 5h16"/>','Gelbes nordisches Kreuz auf blauem Grund'],
 ['0 0 6 4','<path fill="white" d="M0 0h6v4H0z"/><path fill="#d7141a" d="M0 2h6v2H0z"/><path fill="#11457e" d="M0 0l3 2-3 2Z"/>','Oben weiß, unten rot, am Mast ein blaues Dreieck'],
 ['0 0 25 18','<path fill="#02529c" d="M0 0h25v18H0z"/><path stroke="white" stroke-width="4" d="M9 0v18M0 9h25"/><path stroke="#dc1e35" stroke-width="2" d="M9 0v18M0 9h25"/>','Blau mit einem weiß umrandeten roten nordischen Kreuz'],
 ['0 0 6 3','<path fill="#d62828" d="M0 0h6v3H0z"/><path fill="#fcd856" d="M0 3V0h4z"/><path fill="#003f87" d="M0 3V0h2z"/><path fill="white" d="M0 3l6-2v2Z"/><path fill="#007a3d" d="M0 3l6-1v1Z"/>','Fünf Strahlen in Blau, Gelb, Rot, Weiß und Grün von links unten']
];
function renderPrompt(q,show){
 const label=q.match(/^\{Flagge ([1-5])\}\s*/);
 if(!label)return '<h1 class="'+(q.length>105?'small':'')+'">'+esc(q)+'</h1>';
 const [box,shapes,alt]=flags[+label[1]-1];
 return '<div class="flagPrompt'+(show?' solved':'')+'"><svg viewBox="'+box+'" role="img" aria-label="'+esc(alt)+'">'+shapes+'</svg><h1>'+esc(q.slice(label[0].length))+'</h1></div>'
}
