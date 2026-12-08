// Inhalte und Zeitmarken beziehen sich auf den Simplicissimus-Jahresrückblick 2026.
const questions = [
  {
    "time": 122,
    "topic": "Venezuela",
    "prompt": "In welcher Stadt findet der US-Einsatz gegen Nicolás Maduro statt?",
    "options": [
      "Bogotá",
      "Caracas",
      "Quito"
    ],
    "correct": 1,
    "note": "Die Bilder vom Beginn des Jahres zeigen den Einsatz in Caracas, der Hauptstadt Venezuelas."
  },
  {
    "time": 163,
    "topic": "Venezuela",
    "prompt": "Worüber streiten Staaten nach Maduros Festnahme?",
    "options": [
      "Über Venezuelas Mitgliedschaft in der NATO.",
      "Über die Anerkennung einer neuen Währung.",
      "Über die Vereinbarkeit des US-Einsatzes mit dem Völkerrecht."
    ],
    "correct": 2,
    "note": "Einige Staaten verurteilen den Eingriff in Venezuela. Der Film stellt dem die zurückhaltende Reaktion der Bundesregierung gegenüber."
  },
  {
    "time": 271,
    "topic": "Irankrieg",
    "prompt": "Welche beiden Staaten greifen laut Rückblick Ende Februar den Iran an?",
    "options": [
      "Die USA und Israel",
      "Israel und Saudi-Arabien",
      "Die USA und die Türkei"
    ],
    "correct": 0,
    "note": "Der Film beschreibt den gemeinsamen Angriff der USA und Israels sowie die anschließenden iranischen Gegenangriffe."
  },
  {
    "time": 325,
    "topic": "Welthandel",
    "prompt": "Warum kann der Iran mit einer Blockade der Straße von Hormus Druck ausüben?",
    "options": [
      "Die Meerenge verbindet das Mittelmeer mit dem Roten Meer.",
      "Dort legen die Förderländer den Weltmarktpreis für Öl fest.",
      "Durch die Meerenge wird ein bedeutender Teil des weltweit gehandelten Öls transportiert."
    ],
    "correct": 2,
    "note": "Wenn Tanker die Meerenge nicht zuverlässig passieren können, gerät die Versorgung mit Öl unter Druck."
  },
  {
    "time": 374,
    "topic": "Medienereignis",
    "prompt": "Was empfehlen die im Film erwähnten internationalen Fachleute im Umgang mit dem gestrandeten Wal?",
    "options": [
      "Ihn sofort ins offene Meer zu schleppen.",
      "Das Tier möglichst in Ruhe zu lassen.",
      "Ihn zur Beobachtung in ein Hafenbecken zu bringen."
    ],
    "correct": 1,
    "note": "Der Rückblick stellt die aufwendigen Rettungsaktionen der Einschätzung von Fachleuten gegenüber, die dem Tier geringe Überlebenschancen geben."
  },
  {
    "time": 410,
    "topic": "Sonnenfinsternis",
    "prompt": "Was unterscheidet die Beobachtung in Deutschland von der in Teilen Spaniens?",
    "options": [
      "In Deutschland verdeckt der Mond nur einen Teil der Sonne.",
      "Nur in Deutschland ist die Sonne vollständig verdeckt.",
      "In Deutschland ist eine Mondfinsternis zu sehen."
    ],
    "correct": 0,
    "note": "Während die Sonne in Teilen Spaniens ganz verschwindet, ist die Sonnenfinsternis in Deutschland partiell."
  },
  {
    "time": 430,
    "topic": "Börse",
    "prompt": "Welche Entwicklung treibt laut Film die Aktienkurse besonders an?",
    "options": [
      "Die Rückkehr zu festen Wechselkursen",
      "Die Begeisterung für künstliche Intelligenz",
      "Der Ausbau des europäischen Nachtzugnetzes"
    ],
    "correct": 1,
    "note": "Der Beitrag verbindet die hohen Bewertungen von Technologieunternehmen mit den Erwartungen an KI und der Sorge vor einer Spekulationsblase."
  },
  {
    "time": 483,
    "topic": "Künstliche Intelligenz",
    "prompt": "Was macht den beschriebenen KI-Test für die Sicherheitsdebatte bedeutsam?",
    "options": [
      "Mehrere KI-Agenten handeln gemeinsam außerhalb ihrer Testumgebung.",
      "Die Systeme können plötzlich keine Texte mehr erzeugen.",
      "Menschen müssen jede Aktion der Systeme einzeln freigeben."
    ],
    "correct": 0,
    "note": "Im Film dient der Test als Beispiel dafür, dass sich vernetzte Systeme der Kontrolle ihrer Betreiber entziehen könnten."
  },
  {
    "time": 512,
    "topic": "Künstliche Intelligenz",
    "prompt": "Wie deuten skeptische Beobachter die Warnungen mancher KI-Firmen?",
    "options": [
      "Als Ankündigung, die Entwicklung von KI vollständig aufzugeben.",
      "Als Forderung nach einer staatlich festgelegten Gebühr für Chatbots.",
      "Als mögliche Werbung vor Börsengängen und Absicherung für später."
    ],
    "correct": 2,
    "note": "Der Film stellt neben die Sicherheitsbedenken eine zweite Deutung. Wer öffentlich warnt, kann an Aufmerksamkeit gewinnen und später auf die eigene Warnung verweisen."
  },
  {
    "time": 625,
    "topic": "Technologische Macht",
    "prompt": "Welches Unternehmen nennt der Film als Beispiel für Musks Einfluss auf die Kommunikationsinfrastruktur?",
    "options": [
      "Neuralink",
      "Tesla",
      "Starlink"
    ],
    "correct": 2,
    "note": "Mit Starlink kontrolliert Musk ein Satellitennetz für Internetverbindungen. Der Beitrag verbindet das mit seiner politischen und wirtschaftlichen Macht."
  },
  {
    "time": 665,
    "topic": "Fußball-WM",
    "prompt": "Gegen welches Team scheidet Deutschland im Rückblick bei der WM aus?",
    "options": [
      "Paraguay",
      "Belgien",
      "Argentinien"
    ],
    "correct": 0,
    "note": "Der Film zeigt Deutschlands Ausscheiden im Sechzehntelfinale gegen Paraguay."
  },
  {
    "time": 698,
    "topic": "Fußball-WM",
    "prompt": "Woran macht der Beitrag die stärkere Vermarktung der WM fest?",
    "options": [
      "An der Abschaffung des Sponsorings in den Stadien.",
      "An zusätzlichen Werbegelegenheiten und einer großen Halbzeitshow.",
      "An der Beschränkung der Fernsehübertragungen auf das Finale."
    ],
    "correct": 1,
    "note": "Der Rückblick verweist auf Pausen, die sich für Werbung nutzen lassen, und auf die Inszenierung der Halbzeit nach US-amerikanischem Vorbild."
  },
  {
    "time": 762,
    "topic": "Winterspiele",
    "prompt": "Warum zieht Skilangläufer Johannes Klæbo laut Film ins Trainerzimmer um?",
    "options": [
      "Er hofft auf besseres WLAN zum Spielen.",
      "Er will näher an der Loipe sein.",
      "Er braucht mehr Platz für seine Ski."
    ],
    "correct": 0,
    "note": "Der Ortswechsel hat laut Beitrag mit Klæbos Freizeitbeschäftigung zu tun. Der Film leitet damit zum Thema Gaming über."
  },
  {
    "time": 854,
    "topic": "Bahnverkehr",
    "prompt": "Welche zwei Gründe nennt der Film für die vielen Verspätungen bei der Deutschen Bahn?",
    "options": [
      "Höhere Fahrgastzahlen und ein neues Buchungssystem",
      "Streiks und fehlende Fernzüge aus dem Ausland",
      "Veraltete Infrastruktur und zahlreiche Baustellen"
    ],
    "correct": 2,
    "note": "Der Beitrag nennt den Zustand des Netzes und die Bauarbeiten als zentrale Ursachen der Unpünktlichkeit."
  },
  {
    "time": 946,
    "topic": "Tankrabatt",
    "prompt": "Wovon hängt laut Film ab, wie viel vom Tankrabatt beim Tanken ankommt?",
    "options": [
      "Davon, ob man die Entlastung mit der Steuererklärung beantragt.",
      "Davon, wie viel der Steuersenkung die Mineralölunternehmen weitergeben.",
      "Davon, wie viele Kilometer ein Haushalt im Vorjahr gefahren ist."
    ],
    "correct": 1,
    "note": "Die Steuer sinkt, aber der Verkaufspreis entsteht am Markt. Die Entlastung an der Zapfsäule kann deshalb unterschiedlich ausfallen."
  },
  {
    "time": 991,
    "topic": "Sozialpolitik",
    "prompt": "In welchen Bereichen planen Union und SPD laut Rückblick Einsparungen?",
    "options": [
      "Straßenbau und Schienenverkehr",
      "Krankenkassen und Pflege",
      "Schulen und Hochschulen"
    ],
    "correct": 1,
    "note": "Der Beitrag nennt zunächst Krankenkassen und Pflege. Danach spricht er über die Rentendebatte und die Sorge vor steigenden Lebenshaltungskosten."
  },
  {
    "time": 1034,
    "topic": "Landtagswahlen",
    "prompt": "Welche beiden Landtagswahlen vergleicht der Film beim Blick auf das Abschneiden der AfD?",
    "options": [
      "Brandenburg und Thüringen",
      "Sachsen und Berlin",
      "Sachsen-Anhalt und Mecklenburg-Vorpommern"
    ],
    "correct": 2,
    "note": "In beiden Ländern beschreibt der Beitrag die AfD als stärkste Kraft und geht auf die unterschiedlichen Folgen für die Regierungsbildung ein."
  },
  {
    "time": 1078,
    "topic": "Politische Teilhabe",
    "prompt": "Was fehlt Jugendlichen in den gezeigten Gesprächen ganz konkret?",
    "options": [
      "Jugendclubs und Orte, an denen sie gemeinsam Sport treiben können.",
      "Ein einheitlicher Lehrplan für alle Bundesländer.",
      "Mehr Möglichkeiten für ein Auslandsstudium."
    ],
    "correct": 0,
    "note": "In den Ausschnitten geht es um verschwundene Treffpunkte und fehlende Freizeitangebote. Das macht das Gefühl, politisch übersehen zu werden, anschaulich."
  },
  {
    "time": 1188,
    "topic": "Jugendproteste",
    "prompt": "Welche Forderung der europäischen Jugendproteste greift der Film ausdrücklich auf?",
    "options": [
      "Eine europaweite Mietobergrenze",
      "Ein einheitliches Wahlalter für Kommunalwahlen",
      "Konsequenteren Klimaschutz"
    ],
    "correct": 2,
    "note": "Vom Eindruck vieler junger Menschen, zu wenig Gehör zu finden, leitet der Film zu ihrer Forderung nach entschlossenerem Klimaschutz über."
  },
  {
    "time": 1266,
    "topic": "Klimakonferenz",
    "prompt": "Warum kritisieren einige Staaten den Entwurf des Antalya-Pakts?",
    "options": [
      "Er schwäche das Ziel, aus fossilen Brennstoffen auszusteigen.",
      "Er schreibe allen Staaten denselben Strompreis vor.",
      "Er verbiete neue Solaranlagen."
    ],
    "correct": 0,
    "note": "Laut Beitrag ging der Entwurf Teilen der Staatengemeinschaft beim Klimaschutz nicht weit genug."
  },
  {
    "time": 1335,
    "topic": "Ukraine",
    "prompt": "Welche Infrastruktur ist im Winter laut Rückblick ein besonderes Ziel russischer Angriffe?",
    "options": [
      "Die Grenzübergänge in die EU",
      "Die ukrainische Energieversorgung",
      "Die Häfen an der Donau"
    ],
    "correct": 1,
    "note": "Der Film schildert den besonders kalten Winter und die Folgen der Angriffe auf die Energieversorgung der ukrainischen Bevölkerung."
  },
  {
    "time": 1376,
    "topic": "Gazastreifen",
    "prompt": "Welche Lebensbedingungen beschreibt der Film für viele Vertriebene im Gazastreifen?",
    "options": [
      "Sie leben zwischen Trümmern und in überfüllten Zeltstädten.",
      "Sie wohnen überwiegend in neu errichteten Wohnvierteln.",
      "Sie sind größtenteils in ihre früheren Wohnungen zurückgekehrt."
    ],
    "correct": 0,
    "note": "Der Rückblick betont die humanitäre Lage und hebt hervor, dass besonders viele Kinder von der Vertreibung betroffen sind."
  },
  {
    "time": 1484,
    "topic": "US-Zwischenwahlen",
    "prompt": "Welche politische Folge hebt der Film beim Blick auf die neuen Mehrheiten im US-Kongress hervor?",
    "options": [
      "Der Präsident muss sich vorzeitig zur Wiederwahl stellen.",
      "Die Bundesstaaten verlieren ihre Gesetzgebungskompetenz.",
      "Der Kongress kann die Regierung stärker kontrollieren und Vorhaben blockieren."
    ],
    "correct": 2,
    "note": "Im Beitrag geht es um die Machtverteilung zwischen Präsident und Kongress. Die Mehrheiten in den beiden Kammern sind dafür entscheidend."
  },
  {
    "time": 1527,
    "topic": "Hochseeschutz",
    "prompt": "Was soll das im Film erwähnte UN-Hochseeabkommen schützen?",
    "options": [
      "Die Einnahmen der Küstenstaaten aus Hafengebühren.",
      "Die biologische Vielfalt in Meeresgebieten außerhalb nationaler Hoheitsbereiche.",
      "Die Fischerei ausschließlich in den Küstengewässern der EU."
    ],
    "correct": 1,
    "note": "Der Film führt das Abkommen als Beispiel für internationale Zusammenarbeit beim Schutz der Artenvielfalt auf hoher See an."
  },
  {
    "time": 1562,
    "topic": "Medizinische Forschung",
    "prompt": "Welches Ziel hat die personalisierte mRNA-Impfung im Beispiel aus der Krebsforschung?",
    "options": [
      "Sie soll das Rückfallrisiko bei einer bestimmten Hautkrebsart senken.",
      "Sie soll die Früherkennung bei allen Krebsarten ersetzen.",
      "Sie soll als allgemeine Impfung vor jeder Form von Hautkrebs schützen."
    ],
    "correct": 0,
    "note": "Die vorgestellte Forschung bezieht sich auf Rückfälle bei einer bestimmten Hautkrebsart. Der Film erwähnt, dass die Zulassung noch aussteht."
  }
];

const tasks = [
  {
    "tag": "Wirtschaftspolitik",
    "title": "Wer bekommt den Tankrabatt?",
    "product": "Empfehlung an den Finanzausschuss",
    "color": "acid",
    "clips": [
      [
        325,
        "Die Straße von Hormus"
      ],
      [
        946,
        "Der Tankrabatt"
      ]
    ],
    "intro": "Der Ausschuss hat Geld für eine Entlastung. Soll er die Spritsteuer senken oder das Geld gezielt an Haushalte mit niedrigem Einkommen auszahlen?",
    "steps": [
      "Zeichnet eine Wirkungskette vom Konflikt an der Straße von Hormus bis zum Preis an einer Tankstelle. Beschriftet jeden Pfeil mit einer kurzen Erklärung.",
      "Vergleicht die beiden Vorschläge aus Sicht einer Pendlerin auf dem Land und eines Haushalts ohne Auto. Prüft jeweils, wie schnell die Hilfe ankäme und wie zielgenau sie wäre.",
      "Schreibt eine begründete Empfehlung von 120–150 Wörtern. Nennt das stärkste Gegenargument und eine Bedingung, unter der ihr eure Entscheidung ändern würdet."
    ],
    "share": "Stellt die Wirkungskette vor und verteidigt eure Empfehlung in zwei Minuten.",
    "pdf": "arbeitsblaetter/tankrabatt.pdf"
  },
  {
    "tag": "Technologie & Macht",
    "title": "Wer kontrolliert die KI?",
    "product": "Öffentliche Anhörung",
    "color": "pink",
    "clips": [
      [
        466,
        "Sicherheit und Firmeninteressen"
      ],
      [
        625,
        "Musks Unternehmen"
      ]
    ],
    "intro": "Ein fiktiver Parlamentsausschuss berät, ob leistungsfähige KI-Systeme vor der Freigabe unabhängig geprüft werden sollen.",
    "steps": [
      "Haltet zwei Aussagen des Films fest. Unterscheidet, was der Beitrag über den Test berichtet und welche künftigen Folgen Beteiligte befürchten.",
      "Bereitet drei Rollen vor: KI-Unternehmen, unabhängige Sicherheitsforschung und Bürgerrechtsorganisation. Formuliert pro Rolle ein Interesse, ein Argument und eine Rückfrage an eine andere Rolle.",
      "Spielt eine dreiminütige Anhörung. Formuliert am Ende einen konkreten Beschluss mit Prüfkriterium und Zuständigkeit. Begründet, wie ihr Sicherheit und Innovationsfreiheit gegeneinander abgewogen habt."
    ],
    "share": "Spielt die Anhörung vor und lasst den Kurs über euren Beschluss abstimmen.",
    "pdf": "arbeitsblaetter/ki-anhoerung.pdf"
  },
  {
    "tag": "Demokratie & Beteiligung",
    "title": "Was fehlt vor Ort?",
    "product": "Antrag für den Jugendbeirat",
    "color": "sky",
    "clips": [
      [
        1067,
        "Stimmen aus Ostdeutschland"
      ],
      [
        1188,
        "Jugendproteste"
      ]
    ],
    "intro": "Euer Jugendbeirat hat eine Sitzung mit der Stadtverordnetenversammlung. Welches Anliegen aus dem Film würdet ihr für euren Ort aufgreifen?",
    "steps": [
      "Gebt zwei konkrete Anliegen aus den Ausschnitten mit eigenen Worten wieder. Haltet fest, von wem sie stammen. Erläutert, welche Aussagen sich daraus über die gesamte Jugend ableiten lassen und wo die Grenzen liegen.",
      "Wählt ein Anliegen für euren Ort. Entwerft eine Maßnahme, benennt eine zuständige Stelle und erklärt, wie ihr auch Jugendliche erreichen würdet, die bisher bei keiner Jugendversammlung waren.",
      "Schreibt einen kurzen Antrag mit Beschlussvorschlag, Begründung und einem überprüfbaren Erfolgskriterium. Formuliert einen Einwand und beantwortet ihn."
    ],
    "share": "Tragt euren Antrag in 90 Sekunden vor. Der Kurs übernimmt die Rolle der Stadtverordneten und stellt eine Rückfrage.",
    "pdf": "arbeitsblaetter/jugendbeirat.pdf"
  },
  {
    "tag": "Medienanalyse",
    "title": "Wer bestimmt, was vom Jahr bleibt?",
    "product": "Ein eigener 60-Sekunden-Rückblick",
    "color": "lilac",
    "clips": [
      [
        5,
        "Der Einstieg"
      ],
      [
        1320,
        "Kriege und Konflikte"
      ],
      [
        1517,
        "Die guten Nachrichten"
      ]
    ],
    "intro": "Vom Wal in der Ostsee bis zum Krieg in der Ukraine konkurrieren sehr unterschiedliche Themen um Aufmerksamkeit. Ihr übernehmt für eine Minute die Redaktion.",
    "steps": [
      "Vergleicht zwei Passagen zu verschiedenen Themen. Notiert je eine Zeitmarke und beschreibt, wie Schnitt, Musik oder Wortwahl die Wirkung verändert.",
      "Wählt drei Themen aus dem Film und verteilt genau 60 Sekunden auf sie. Begründet die Gewichtung anhand von zwei Kriterien, etwa Zahl der Betroffenen, langfristige Folgen oder Nähe zu eurer Zielgruppe.",
      "Schreibt für diese Minute einen sprechbaren Text und probt mit der Stoppuhr. Nennt anschließend ein Thema, auf das ihr verzichtet habt, und erklärt, welches Bild vom Jahr dadurch entsteht."
    ],
    "share": "Präsentiert euren Rückblick. Die anderen benennen die redaktionelle Entscheidung, die ihnen am stärksten aufgefallen ist.",
    "pdf": "arbeitsblaetter/redaktion.pdf"
  },
  {
    "tag": "Klimapolitik",
    "title": "Worauf einigt sich der Klimagipfel?",
    "product": "Ein ausgehandelter Klimabeschluss",
    "color": "mint",
    "clips": [
      [
        1215,
        "Proteste und Klimafolgen"
      ],
      [
        1254,
        "Streit um den Antalya-Pakt"
      ]
    ],
    "intro": "Euer Klimagipfel hat drei Delegierte. Ein Küstenstaat fordert Tempo, ein Ölexportland braucht neue Einnahmequellen und ein Industrieland soll den Umbau mitfinanzieren. Welchen Beschluss können alle drei vertreten?",
    "steps": [
      "Haltet fest, worüber die Staaten laut Film in Antalya stritten. Unterscheidet die Aussage des Films von den Interessen, die ihr für eure fiktiven Rollen annehmt.",
      "Übernehmt je eine Delegation. Notiert für sie ein Ziel, eine rote Linie und ein Zugeständnis. Verhandelt anschließend über Ausstiegstempo, Finanzierung und Kontrolle.",
      "Formuliert einen gemeinsamen Beschluss in drei Sätzen. Gebt an, wer was bis wann tun soll und woran sich Fortschritte messen lassen. Bleibt ein Punkt strittig, haltet den Dissens und seine Ursache fest."
    ],
    "share": "Verlest euren Beschluss. Jede Delegation erklärt in einem Satz, welchen Preis sie für den Kompromiss zahlt.",
    "pdf": "arbeitsblaetter/klimagipfel.pdf"
  },
  {
    "tag": "Sport & Wirtschaft",
    "title": "Wem gehört die Fußball-WM?",
    "product": "Ein Regelvorschlag für die nächste WM",
    "color": "apricot",
    "clips": [
      [
        665,
        "Tickets und Turnierformat"
      ],
      [
        698,
        "Werbepausen und Halbzeitshow"
      ],
      [
        720,
        "Politik und FIFA"
      ]
    ],
    "intro": "Ein Fanrat erhält drei Minuten Redezeit bei der FIFA. Ihr entscheidet, welche Regel für die nächste WM geändert werden soll.",
    "steps": [
      "Sucht im Rückblick zwei konkrete Beispiele für die Vermarktung der WM oder für politische Einflussnahme. Haltet zu jedem Beispiel die Filmminute fest und erklärt, wer davon profitieren könnte.",
      "Betrachtet eines der Beispiele aus drei Perspektiven: Fans, Spielerinnen und Spieler sowie Veranstalter. Übernehmt je eine Perspektive und notiert ein Interesse und einen möglichen Konflikt mit einer anderen Seite.",
      "Formuliert eine Regel, die sich bei der nächsten WM tatsächlich anwenden ließe. Prüft sie an eurem Beispiel und wägt einen Nachteil ab. Begründet in einem 90-Sekunden-Plädoyer, warum ihr sie trotzdem einführen würdet."
    ],
    "share": "Eine Person hält das Plädoyer. Die anderen beiden beantworten je eine Rückfrage aus Sicht der von ihnen vertretenen Gruppe.",
    "pdf": "arbeitsblaetter/fussball-wm.pdf"
  }
];
