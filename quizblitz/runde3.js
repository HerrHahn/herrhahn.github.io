const winterQuiz={
 title:'11 BG · Runde 3',
 text:`[Gym & Fitnessstudio]
Auf eurem Trainingsplan stehen „Squats“. Welche Übung ist das auf Deutsch? | Kniebeugen.
Beim Bankdrücken fragt jemand, ob ihr kurz „spotten“ könnt. Was sollt ihr tun? | Die Person sichern und bei Bedarf beim Anheben oder Ablegen der Hantel helfen.
{Hantel} Die Stange wiegt 20 kg. Wie viel Gewicht hebt ihr insgesamt? Alle Angaben sind in Kilogramm. | 90 kg. Auf jeder Seite sind es 20 + 10 + 5 = 35 kg. Dazu kommt die Stange.
Im Trainingsplan steht „8 Reps, 2 RIR“. Wie viele Wiederholungen macht ihr und wie viele wären danach noch möglich? | 8 Wiederholungen machen, 2 weitere wären noch möglich. RIR steht für „Reps in Reserve“.
Beim Bizepscurl senkt ihr die Hantel langsam ab. Der Bizeps bleibt unter Spannung und wird länger. Wie heißt diese Phase fachsprachlich? | Exzentrische Phase. „Exzentrisch“ genügt.
[Beautyprodukte]
Welches Produkt tragt ihr mit einem Bürstchen auf, damit die Wimpern länger und dichter aussehen? | Mascara oder Wimperntusche.
Auf dem höchsten Punkt der Wangenknochen soll das Licht schimmern. Welches Make-up-Produkt setzt genau diesen Akzent? | Highlighter.
{Tiegel} Dieses Symbol steht auf einer Gesichtscreme. Was bedeutet es genau und wann beginnt die Frist? | Die Creme ist nach dem ersten Öffnen zwölf Monate haltbar. Der Kaufzeitpunkt spielt dafür keine Rolle.
Beim „Color Correcting“ sollt ihr rote Stellen optisch ausgleichen. Zu welcher Farbe greift ihr? | Grün. Es ist im klassischen Farbkreis die Komplementärfarbe zu Rot.
Zwei Popstars, zwei Marken. Wer hat Fenty Beauty gegründet und wer Rare Beauty? Ordnet beide richtig zu. | Rihanna gründete Fenty Beauty, Selena Gomez gründete Rare Beauty.
[Vogelsbergkreis]
Welches Kleidungsstück fehlt dem Lauterbacher Strolch und wird auch im bekannten Lied besungen? | Einen Strumpf. „Socke“ zählt auch.
Wo im Vogelsbergkreis wird der Hinterturm im Advent mit rotem Stoff in eine riesige Weihnachtskerze verwandelt? | In Schlitz.
Dieses Fachwerkrathaus entstand von 1512 bis 1516. Am selben Marktplatz stehen das Weinhaus und das Hochzeitshaus. In welcher Stadt seid ihr? | In Alsfeld.
Auf dem Hoherodskopf behauptet jemand, höher gehe es im Vogelsberg nicht. Welcher Gipfel ist noch rund zehn Meter höher? | Der Taufstein mit rund 774 Metern. Der Hoherodskopf liegt bei rund 764 Metern.
Drei der 19 Städte und Gemeinden im Vogelsbergkreis beginnen mit „Sch“. Nennt alle drei. Es zählen keine Ortsteile. | Schlitz, Schotten und Schwalmtal.
[Gastro & Minijobs]
Ihr habt aus Versehen zwei statt einer Apfelschorle gebucht. Wie heißt es an der Kasse, wenn ihr die zweite Buchung rückgängig macht? | Storno oder Stornierung. „Stornieren“ zählt.
Beim Kassensturz zählt ihr 287 Euro. Laut Kassensystem müssten es 295 Euro sein. Wie heißt die Differenz fachlich und wie hoch ist sie? | Ein Kassenfehlbetrag von 8 Euro. Auch „Minusdifferenz“ oder „Kassenminus“ zählt.
„Tisch sieben steht am Pass!“ Wo genau holt ihr die Teller ab? | An der Ausgabestelle zwischen Küche und Service. Dort stehen die fertigen Gerichte.
Am Montag und Mittwoch kommen identische Dosen an. Welche Charge verbraucht ihr nach FIFO zuerst und wofür steht FIFO? | Die vom Montag. FIFO bedeutet „First In, First Out“.
Vor dem Ansturm poliert ihr Gläser, faltet Servietten und legt Besteck bereit. Welcher französische Fachbegriff fasst diese Vorbereitung zusammen? | Mise en place.
[Weihnachtszeit]
Welches britische Popduo veröffentlichte 1984 den Song „Last Christmas“? | Wham! Das Duo bestand aus George Michael und Andrew Ridgeley.
Kevin bleibt in Chicago zurück. In welche europäische Hauptstadt fliegt seine Familie im ersten „Kevin – Allein zu Haus“-Film? | Nach Paris.
Heiligabend 1818, Oberndorf bei Salzburg. Zwei Männer singen zur Gitarre ein Lied, das heute weltweit bekannt ist. Wie beginnt es auf Deutsch? | „Stille Nacht, heilige Nacht“. „Stille Nacht“ genügt.
Drei Weihnachtsgeister zeigen einem Geizhals seine Vergangenheit, Gegenwart und Zukunft. Wie heißt er mit Vor- und Nachnamen? | Ebenezer Scrooge aus „A Christmas Carol“ von Charles Dickens.
Vom 1. Advent (29.11.2026) bis einschließlich 24.12. kommt täglich eine Kerze auf den Kranz. Sonntags weiß, sonst rot. Wie viele rote braucht ihr? | 22 rote Kerzen. Zwei Novembertage und 24 Dezembertage ergeben 26 Tage. Vier davon sind Sonntage.`
};

// Picture tags stay in the question text so exported sets can be imported again.
function quizPrompt(q,show){
 const tag=q.match(/^\{(Hantel|Tiegel)\}\s*/);
 if(!tag)return renderPrompt(q,show);
 const bar=tag[1]==='Hantel';
 const plates=[[49,86,42,'#69dfaa',5],[94,116,48,'#ffcf51',10],[145,148,52,'#67b6ff',20]];
 const drawing=bar?
 '<rect x="14" y="81" width="612" height="18" rx="6" fill="#d8e3f3"/><rect x="248" y="81" width="144" height="18" fill="#879ab4"/>'+
 [-1,1].map(side=>plates.map(([x,h,w,color,kg])=>{
  const left=side<0?x:640-x-w;
  return '<rect x="'+left+'" y="'+(90-h/2)+'" width="'+w+'" height="'+h+'" rx="9" fill="'+color+'"/><text x="'+(left+w/2)+'" y="100" text-anchor="middle" fill="#091939" font-size="29" font-weight="800">'+kg+'</text>'
 }).join('')).join(''):
 '<g fill="none" stroke="#181328" stroke-width="5" stroke-linejoin="round"><g transform="rotate(-21 103 47)"><path d="M37 45v13a66 12 0 0 0 132 0V45"/><ellipse cx="103" cy="45" rx="66" ry="12"/></g><path d="M41 96v53a69 13 0 0 0 138 0V96"/><ellipse cx="110" cy="96" rx="69" ry="13"/></g><text x="110" y="146" text-anchor="middle" fill="#181328" font-weight="bold" font-size="40">12M</text>';
 const alt=bar?'Stange mit je einer 20er-, 10er- und 5er-Scheibe pro Seite':'Geöffneter Tiegel mit der Aufschrift 12M';
 return '<div class="flagPrompt'+(show?' solved':'')+'"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(bar?640:220)+' 180" role="img" aria-label="'+alt+'" style="border-radius:12px;outline:none;background:'+(bar?'#0c1948':'#fff5ed')+'">'+drawing+'</svg><h1>'+esc(q.slice(tag[0].length))+'</h1></div>'
}
