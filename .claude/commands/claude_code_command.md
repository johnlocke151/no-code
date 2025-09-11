# Claude Code Command: Förderantrag-Vorauswahlverfahren App

```bash
claude code create förderantrag-app --framework nextjs --description "Erstelle eine vollständige Next.js Webanwendung für das Vorauswahlverfahren von Förderanträgen mit folgenden Komponenten:

## Technische Anforderungen:
- Next.js 14+ mit App Router
- TypeScript
- Tailwind CSS für Styling
- Zustand Management mit React Context/useState
- Lokale Speicherung der Formulardaten (localStorage)
- Responsive Design
- Komponenten-basierte Architektur

## Hauptfunktionalitäten:

### 1. Förderfinder (Landing Page)
- Dropdown-Auswahlfelder für:
  * Sie sind eine: Bank/Sparkasse, Existenzgründer, Freiberufler, Privatperson
  * Branche: Privatperson, Dienstleistungen, Forschung und Entwicklung, Herstellung von Gütern
  * Wofür benötigen Sie die Förderung: Ausbildung und Weiterbildung, Existenzgründung, Digitalisierung, Forschung und Innovation
  * Was benötigen Sie: Bürgschaft/Garantie, Darlehen, Zuschuss
- Logik: Bei Auswahl 'Privatperson/Freiberufler + Privatperson/Dienstleistungen + Ausbildung und Weiterbildung + Zuschuss' → Anzeige 'Sachsen-Anhalt WEITERBILDUNG'
- 10 Dummy-Förderprogramme in verschiedenen Kategorien

### 2. Förderprogramm-Detailseite
- Detailansicht für 'Sachsen-Anhalt WEITERBILDUNG'
- Navigation zum IB-Kundenportal

### 3. IB-Kundenportal Dashboard
- Willkommensbereich
- Zwei Hauptaktionen: 'Registrieren/Anmelden' und 'Zum Antragsverfahren'
- Optional: Schnelle Registrierung implementieren

### 4. Mehrstufiger Antragsprozess (Wizard-Interface):

#### Schritt 1: Vorabprüfung Auswahlverfahren
- Prüfung ob Auswahlverfahren erforderlich
- Hinweis mit 'Mit Vorauswahlverfahren starten' Button

#### Schritt 2: Erfassung der Vorauswahldaten
Formularsektionen mit Validierung:
- **Belehrung Subventionsbetrug**: Text + Checkbox
- **Produktdetails**: Text + Checkbox
- **Persönliche Daten**:
  * Anrede, Titel, Vor-/Nachname
  * Adresse (Straße, PLZ, Ort, Land, Landkreis)
  * Ausweisdokument (Staatsangehörigkeit, Typ, Nummer, etc.)
  * Kontaktdaten (E-Mail, Telefon)
- **Qualifikation**:
  * Dropdown für Qualifikationsstufen
  * Beschäftigungsverhältnis (Mehrfachauswahl)
  * Monatliches Bruttoeinkommen
- **Vorhaben**:
  * Vorhabenbezeichnung
  * Zeitraum (Anmeldung, Beginn, Ende)
  * Motivation (Textfeld)
- **Finanzierungsplan**:
  * Ausgaben (Teilnahmegebühr, Fahrtkosten, Übernachtung, Kinderbetreuung)
  * Finanzierung (Eigenmittel, beantragte Zuwendung, weitere Förder, Summe)
  * Sonstige Förderungen (Ja/Nein)
- **Erklärung des Antragsstellers**: Checkbox für Korrektheit

#### Schritt 3: Zusammenfassung
- Alle eingegebenen Daten in zusammenklappbaren Sektionen
- Bearbeitungsmöglichkeit (zurück zu einzelnen Schritten)

#### Schritt 4: Unterlagen hochladen
- Checkliste der erforderlichen Dokumente
- File-Upload Komponente
- Abhängige Dokumente (z.B. Gewerbeanmeldung ODER Handelsregisterauszug)
- Validierung: Nicht registrierte Nutzer → BundID-Hinweis

#### Schritt 5: Bewerberantrag einreichen
- Finale Einreichung
- Bestätigungsseite
- Postfach-Benachrichtigung

### 5. Status- und Nachrichtensystem
- Postfach-Interface für Nachrichten
- Antragsstatusverfolgung
- Benachrichtigungssystem

### 6. Admin/Sachbearbeiter-Interface (optional)
- Übersicht eingereichte Anträge
- Scoring-Anzeige (0-20 Punkte)
- Bewertungsworkflow (1. und 2. Prüfer)

## UI/UX Anforderungen:
- Moderne, professionelle Benutzeroberfläche
- Progressbar für mehrstufigen Prozess
- Formular-Validierung mit Fehlermeldungen
- Responsive Design für mobile Geräte
- Barrierefreiheit (WCAG konform)
- Loading States und Erfolgs-/Fehlermeldungen

## Datenstruktur:
- TypeScript Interfaces für alle Formulardaten
- Lokale Speicherung des Fortschritts
- Mock-Daten für Förderprogramme und Validierungslogik

## Zusätzliche Features:
- Zurück/Weiter Navigation im Wizard
- Automatisches Speichern des Fortschritts
- Druckfunktion für Zusammenfassung
- Export-Funktion (PDF)

Erstelle eine vollständig funktionsfähige Anwendung mit allen genannten Features, realistischen Mock-Daten und einer professionellen Benutzeroberfläche."
```

## Verwendung:
1. Stelle sicher, dass Claude Code installiert ist
2. Führe den obigen Befehl in deinem Terminal aus
3. Claude Code wird automatisch die komplette Next.js Anwendung erstellen
4. Folge den Anweisungen zur Installation und zum Start der Entwicklungsumgebung

## Erwartetes Ergebnis:
Eine vollständige, funktionsfähige Web-Anwendung für das Förderantrag-Vorauswahlverfahren mit allen beschriebenen Funktionen und einer modernen Benutzeroberfläche.