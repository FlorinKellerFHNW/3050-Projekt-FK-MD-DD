# Passanten-Dashboard Bahnhofstrasse Zürich
Projektarbeit im Modul 3050 Webprogrammierung und interaktive Datenvisualisierung (FHNW, Institut Geomatik).
Web-Applikation zur Erkundung der Passantenfrequenzen an vier Standorten der Bahnhofstrasse Zürich.

## Fokusfrage
An welchem Tag und Standort pro Monat ist das Personenaufkommen am höchsten?
Die App beantwortet die Frage mit einem Satz unter dem Liniendiagramm.

## Applikation starten
Backend und Frontend laufen als zwei getrennte Prozesse (zwei Terminals).

**Voraussetzungen**
- Python 3.10 oder neuer
- Node.js (inkl. npm)
- Die Datei `Gesamtdatensatz.csv` (aus Moodle) im Ordner `Backend/`

**Terminal 1: Backend**
```bash
cd Backend
pip install fastapi "uvicorn[standard]" pandas altair
python -m uvicorn main:app --reload
```

Das Backend läuft auf http://localhost:8000, die API-Dokumentation steht unter http://localhost:8000/docs.

**Terminal 2: Frontend**
```bash
cd Frontend
npm install
npm run dev
```

Die App läuft auf http://localhost:5173 oder http://localhost:5174

> Das Backend erlaubt per CORS nur die Ports 5173 und 5174. 

## Technologien
| Bereich | Technologie |
|---|---|
| Frontend | React, Vite, CSS, React-Leaflet, Vega / Vega-Embed |
| Backend | Python, FastAPI, Pandas, Altair |

## Projektstruktur
```
Backend/    FastAPI-Server, Datenaufbereitung, Diagramm-Specs
Frontend/   React-App (Header, Sidebar, Karte, MainArea, Footer)
```

## Hinweise zu den Daten
- Zeitstempel werden in die Zeitzone Europe/Zurich umgerechnet.
- Nicht verifizierte Messwerte (`unverified`) werden nicht berücksichtigt.
