# Quizblitz

[Aktuelles Quiz öffnen](https://herrhahn.github.io/quizblitz/?set=aktuell) · [Spielbrett öffnen](https://herrhahn.github.io/quizblitz/)

Die Startseite verlinkt auf das zuletzt veröffentlichte Fragenset. Eigene Sets im Browser bleiben unter **Fragensets** verfügbar. Für ein neues öffentliches Quiz in `app.js` einen Eintrag mit eindeutiger ID und Set am Ende von `published` ergänzen und in `quizblitz/index.html` die Versionsangabe am Skript aktualisieren. Die Startseite und die Links zu früheren Sets bleiben unverändert.

1. Öffne das Spielbrett am Beamer. Unter **Fragensets** kannst du ein Set anlegen, bearbeiten oder importieren. **Speichern & spielen** startet eine frische Partie.
2. Unter **Teams verbinden** bekommt jedes Team einen eigenen QR-Code. Ein Klick vergrößert den Code. Pro Team ein Gerät verwenden. Auf dem Handy einen Spitznamen wählen oder den Farbnamen behalten. Der Link funktioniert ohne Konto. Vor der nächsten Klasse mit **Neue Codes** den Raum wechseln.
3. Team Rot beginnt. Nach jedem abgeschlossenen Feld geht das erste Antwortrecht reihum an Blau, Grün, Gelb, Lila und wieder Rot. **Zurück** lässt das Feld und das erste Antwortrecht unverändert.
4. Mit jeder Frage starten 20 Sekunden Denkzeit. Bei 0 Sekunden verstummt die Musik. Das Team bleibt am Zug und kann seine Antwort beenden. Mit **Richtig** erhält es weiterhin den Feldwert. Erst **Buzzer freigeben** öffnet die Frage für alle Teams. Während des Countdowns geht das mit **Falsch · Buzzer freigeben**. Für den ersten Versuch ohne Buzzer gibt es keinen Abzug. Die Spielleitung muss das Spielbrett geöffnet lassen.
5. Das erste gültige Signal am Server erhält das Antwortrecht. Bei **Falsch · −100** verliert das Team genau 100 Punkte, auch unter null, und setzt für den Rest der Frage aus. Die anderen Teams können erneut buzzern. **Alle freigeben** löst die Sperren bei einem Fehlklick. Punkte lassen sich auf dem Spielfeld über den Teamnamen korrigieren.
6. **Lösung zeigen** beendet die Buzzerphase. Die letzte Antwort lässt sich noch werten. **Neues Spiel** setzt Punkte und Felder zurück und behält die Teamnamen und Codes. Ohne verbundene Spielrunde kann die Spielleitung nach der Freigabe einen Tastendruck über die Teamleiste simulieren.

[Runde 4](https://herrhahn.github.io/quizblitz/?set=runde4) enthält 25 Fragen zu Energydrinks, Sicherheit in der Metallwerkstatt, Hundekunde, dem Vogelsberg und „Hahn und Wollmi“. Die Antworten der Spaßrunde „Hahn und Wollmi“ sind frei erfunden. Die Bildfragen beginnen mit `{Dosen}` oder `{Gehörschutz}`. Fachliche Grundlagen sind das [Werkraumplakat der DGUV](https://publikationen.dguv.de/widgets/pdf/download/article/1431) und die [Koffein-Informationen des BfR](https://www.bfr.bund.de/veroeffentlichung/fragen-und-antworten-zu-koffein-und-koffeinhaltigen-lebensmitteln-einschliesslich-energy-drinks/).

[Runde 3](https://herrhahn.github.io/quizblitz/?set=runde3) enthält 25 Fragen rund um Fitness, Beauty, den Vogelsbergkreis, Gastro und Minijobs sowie die Weihnachtszeit. Die Bildfragen verwenden die Kürzel `{Hantel}` und `{Tiegel}` am Anfang der Frage.

[Runde 2](https://herrhahn.github.io/quizblitz/?set=runde2) enthält fünf Kategorien mit je fünf Fragen. Die Flaggen sind als Vektorgrafiken in der Website hinterlegt. Das [Jahresquiz](https://herrhahn.github.io/quizblitz/?set=11bg) bleibt verfügbar.

## Eigene Fragen

Die Reihenfolge innerhalb einer Kategorie bestimmt den Wert. Erlaubt sind eine bis sechs Kategorien mit jeweils einer bis acht Fragen. Beispiel für eine Textdatei oder zum Einfügen im Editor

```text
[Politics]
How many states are there in the US? | 50
Which branch of government does Congress belong to? | The legislative branch
[Language]
Give the past tense of "go". | Went
```

Alternativ die drei Spalten Kategorie, Frage und Lösung als tabulatorgetrennte Zeilen aus Excel einfügen. Für ein weiteres Set einen anderen Titel verwenden. JSON-Exporte können auf anderen Geräten importiert werden. Eigene Sets liegen im lokalen Browserspeicher. Vor dem Löschen von Browserdaten exportieren.

## Wenn der Spielrechner die Buzzer nicht erreicht

Unter **Teams verbinden** die Meldung prüfen. Der Rechner und die Teamgeräte brauchen Zugriff auf `https://quizblitz-buzzer.hahny0815.workers.dev/` über HTTPS. Eine erreichbare GitHub-Seite allein reicht nicht aus.

Alternativ die [Buzzer-Zentrale](https://herrhahn.github.io/quizblitz/?leitung=1) auf einem eigenen Handy mit funktionierendem Internet öffnen. Unter **Teams verbinden** die fünf Codes scannen lassen. Auf dem Präsentationsrechner ohne verbundenen Raum spielen. Nach der Denkzeit erst am Spielbrett und dann am Handy freigeben. Das vom Handy angezeigte Team am Spielbrett antippen und dort bewerten. Bei einer falschen Buzzer-Antwort auf dem Handy **Weitere Teams** wählen. Nach der Frage die Buzzer auf dem Handy **Sperren**. Die beiden Geräte sind unabhängig. Ohne Handys gehen auch Handzeichen und ein Klick auf das Team am Spielbrett.

## Betrieb

GitHub Pages liefert die Oberfläche aus. Die Fragen, Lösungen und Punkte werden im Browser der Spielleitung verarbeitet. Der Code für den separat bereitgestellten Cloudflare Worker steht in buzzer.mjs. Er verwendet eine eigene D1-Bindung DB und akzeptiert die GitHub-Pages-Origin. Änderungen am Worker müssen gesondert veröffentlicht werden.

Räume sind sechs Stunden gültig. Beim Erstellen eines Raums werden abgelaufene Einträge entfernt. Der Spielraum enthält zufällige Zugangskennungen, Teamnamen, Verbindungszeitpunkte und Buzzerzustand. Keine Klarnamen eintragen. Wer den jeweiligen QR-Code kennt, kann für das Team buzzern. Die Spielleitung bleibt im ursprünglichen Tab. Für die nächste Klasse frische Codes verwenden.

Die Denkzeitmusik in audio.js wird mit Web Audio erzeugt. Die QR-Codes entstehen lokal in qr.js.
