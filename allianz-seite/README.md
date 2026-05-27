# Allianz Empfehlungsseite

Dies ist eine fertige statische Webseite, mit der ein Allianz-Mitarbeiter einen persönlichen Empfehlungslink erstellen und an einen Freund senden kann. Der Freund sieht direkt, wer ihn eingeladen hat, und kann anschließend seine Kontaktdaten eingeben.

## So funktioniert die Seite

1. Der Nutzer öffnet die Seite und füllt das Formular „Persönlichen Einladungslink erstellen“ aus (Name, Telefonnummer).
2. Die Seite generiert einen Link mit dem Namen des Einladenden und Telefonnummer.
3. Der Mitarbeiter kopiert den Link oder sendet ihn per E-Mail direkt aus der Seite.
4. Der Freund öffnet den Link und sieht den Hinweis: „Sie wurden eingeladen von [Name]“.
5. Der Freund füllt seine Kontaktdaten aus, wählt die gewünschte Dienstleistung und sendet die Anfrage.
6. Die Seite öffnet auf dem Telefon des Kunden die SMS-App mit den Daten oder, falls nicht verfügbar, den E-Mail-Client.

**Agentur**: Diese Seite ist vorkonfiguriert mit Agentur-Angabe `Niklas Manßen`.

### Neue Funktionen

- QR-Code: Nach der Link-Erstellung wird ein QR-Code generiert, den man direkt scannen kann.
- WhatsApp-Sharing: Direktes Teilen per WhatsApp-Web ist möglich.
- Verbesserte Mobilanzeige: Responsives Layout für alle Geräte.

## Dateien

- `index.html` — Hauptseite.
- `styles.css` — Design im Allianz-Stil.
- `script.js` — Logik zur Link-Erstellung und Formularverarbeitung.
- `README.md` — diese Anleitung.

## Lokal starten

1. Speichern Sie alle Dateien in einem Ordner.
2. Öffnen Sie `index.html` im Browser.
3. Füllen Sie das Formular aus und erstellen Sie den Einladungslink.

## Seite online stellen

Sie können die Seite als statische Website veröffentlichen. Zwei einfache Möglichkeiten:

### Option 1: GitHub Pages

1. Erstellen Sie ein Repository bei GitHub.
2. Laden Sie die Dateien `index.html`, `styles.css`, `script.js` und `README.md` hoch.
3. Aktivieren Sie in den Repository-Einstellungen GitHub Pages und wählen Sie den Branch `main` sowie den Ordner `/`.
4. Die Seite ist unter `https://<IhrBenutzername>.github.io/<Repository>/` erreichbar.

### Option 2: Vercel oder Netlify

1. Erstellen Sie ein Konto bei [Vercel](https://vercel.com) oder [Netlify](https://netlify.com).
2. Verbinden Sie das Repository oder laden Sie den Ordner mit den Dateien hoch.
3. Der Hosting-Anbieter veröffentlicht die Seite automatisch.

## Weitere Optionen

- Speicherung von Anfragen in einer Datenbank.
- Direkter SMS-Versand über eine API.
- Admin-Bereich zur Verwaltung von Anfragen.
- Kurzlink-Funktion.

Wenn Sie möchten, kann ich Ihnen auch eine echte Veröffentlichung auf GitHub Pages oder Vercel einrichten und jeden Schritt erklären. Die Seite ist jetzt bereits als deutsche statische Seite einsatzbereit.