# Quizblitz

[Aktuelles Quiz öffnen](https://herrhahn.github.io/quizblitz/?set=aktuell) · [Spielbrett öffnen](https://herrhahn.github.io/quizblitz/)

Die Startseite verlinkt auf das zuletzt veröffentlichte Fragenset. Eigene Sets im Browser bleiben unter **Fragensets** verfügbar. Für ein neues öffentliches Quiz in `app.js` einen Eintrag mit eindeutiger ID und Set am Ende von `published` ergänzen und in `quizblitz/index.html` die Versionsangabe am Skript aktualisieren. Die Startseite und die Links zu früheren Sets bleiben unverändert.

1. Öffne das Spielbrett am Beamer. Unter **Fragensets** kannst du ein Set anlegen, bearbeiten oder importieren. **Speichern & spielen** startet eine frische Partie.
2. Unter **Teams verbinden** bekommt jedes Team einen eigenen QR-Code. Ein Klick vergrößert den Code. Pro Team ein Gerät verwenden. Auf dem Handy einen Spitznamen wählen oder den Farbnamen behalten. Der Link funktioniert ohne Konto. Vor der nächsten Klasse mit **Neue Codes** den Raum wechseln.
3. Ein Feld auswählen. Der erste gültige Tastendruck am Server erhält das Antwortrecht. Die Verbindungsgeschwindigkeit kann die Reihenfolge beeinflussen. Bei einer falschen Antwort **Falsch · weiter** wählen. Das betreffende Team setzt für diese Frage aus. **Alle freigeben** macht die Sperren rückgängig.
4. Eine richtige Antwort mit **Richtig** bestätigen. **Zurück** lässt die Frage offen, **Ohne Punkte beenden** entfernt sie vom Brett. Auf dem Brett lassen sich die Punkte über den jeweiligen Teamnamen korrigieren.
5. Mit **Neues Spiel** bleiben Codes und Teamnamen erhalten. Die Buzzer benötigen Internet. Für ein Spiel ohne Geräte während der Frage das richtige Team unten auswählen.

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

## Betrieb

GitHub Pages liefert die Oberfläche aus. Die Fragen, Lösungen und Punkte werden im Browser der Spielleitung verarbeitet. Der Code für den separat bereitgestellten Cloudflare Worker steht in buzzer.mjs. Er verwendet eine eigene D1-Bindung DB und akzeptiert die GitHub-Pages-Origin. Änderungen am Worker müssen gesondert veröffentlicht werden.

Räume sind sechs Stunden gültig. Beim Erstellen eines Raums werden abgelaufene Einträge entfernt. Der Spielraum enthält zufällige Zugangskennungen, Teamnamen, Verbindungszeitpunkte und Buzzerzustand. Keine Klarnamen eintragen. Wer den jeweiligen QR-Code kennt, kann für das Team buzzern. Die Spielleitung bleibt im ursprünglichen Tab. Für die nächste Klasse frische Codes verwenden.

Die Denkzeitmusik in audio.js wird mit Web Audio erzeugt. Die QR-Codes entstehen lokal in qr.js.
