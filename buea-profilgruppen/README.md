# BÜA-Profilgruppen der Vogelsbergschule Lauterbach
Das Smartphone-Formular und die Gruppenplanung unterstützen Deutsch, Arabisch (RTL) und Ukrainisch. Der öffentliche Dummy startet mit fiktiven Musterdaten in drei Schritten. Die Beispielverwaltung verwendet fiktive Datensätze. In der lokalen Testfassung stehen eigene Testeingaben in diesem Browsertab zur Verfügung.

## Cloudflare
Der Worker in `cloudflare/` nimmt Anmeldungen entgegen. Eine eigene D1-Datenbank speichert Einträge und Gruppeneinteilung. Die Verwaltung benötigt einen separaten zufälligen Zugangsschlüssel. Dieser wird ausschließlich beim Worker als Secret gesetzt und im Browser nur bis zum Verlassen der Verwaltung im Arbeitsspeicher gehalten. Der öffentliche Beispielbereich liest keine zentralen Anmeldungen.
- D1-Datenbank `vbs-buea-profilgruppen` mit EU-Jurisdiktion anlegen und die zurückgegebene `database_id` im Binding DB ergänzen.
- In `cloudflare/` den Worker mit Wrangler bereitstellen und den eigenen Schlüssel (mindestens 28 Zeichen) per `wrangler secret put ADMIN_KEY` hinterlegen. Das Schema wird beim ersten Zugriff angelegt.
- Die HTTPS-Worker-Adresse als `apiOrigin` in `config.mjs` eintragen. Das Formular zeigt den Speicherort an. Bei ausgefallenem verbundenen Dienst werden keine Anmeldungen lokal als erfolgreich bestätigt.
- Für echte Anmeldungen ist ein separater Worker mit eigener Datenbank und `MODE=live` vorgesehen. Die öffentliche Testadresse bleibt bei Musterdaten.

## Planung
Die Abteilungsleitung legt Gruppenzahl und Platzanzahl je Schwerpunkt fest. Der Vorschlag berücksichtigt drei verschiedene Pflichtwünsche in ihrer Rangfolge sowie die Kapazität. Zuerst wird die Zahl der Zuteilungen innerhalb der drei Wünsche maximiert, dann die Zahl der Erstwünsche, danach die der Zweitwünsche. Gleichartige Gruppen werden nach Auslastung gefüllt. Bei Platzmangel bleiben Lernende zur Entscheidung offen. Manuelle Zuordnungen sind bis zur Platzgrenze möglich. Ein gespeicherter Plan ist mit Versions- und Bestandsprüfung vor gegenseitigem Überschreiben geschützt.
