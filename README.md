# AHIF Simple Chat

Gemeinsames Repository für das React-Frontend und das Node.js-WebSocket-Backend.

## Struktur

- `ahif-simple-chat-frontend/`: React, TypeScript, Vite und Material UI
- `ahif-simple-chat-backend/`: Express, TypeScript und WebSockets mit `ws`

Beide Projekte haben eine eigene `package.json` und `package-lock.json`.
Voraussetzung ist eine mit den Projektabhängigkeiten kompatible Node.js-Version mit npm.

## Backend starten

In einem Terminal im Repository-Verzeichnis:

```sh
cd ahif-simple-chat-backend
npm ci
npx tsc
npm start
```

Das Backend läuft unter `http://localhost:3002`; der WebSocket-Endpunkt ist
`ws://localhost:3002`. Der Health-Check ist unter `http://localhost:3002/health` erreichbar.

## Frontend starten

In einem zweiten Terminal im Repository-Verzeichnis:

```sh
cd ahif-simple-chat-frontend
npm ci
npm run dev
```

Die von Vite im Terminal angezeigte Adresse im Browser öffnen.
Das Frontend verbindet sich mit `ws://localhost:3002`.

## Frontend-Build

```sh
cd ahif-simple-chat-frontend
npm run build
```

Abhängigkeiten, Build-Ausgaben, lokale Umgebungsdateien und IDE-Einstellungen werden
nicht in Git eingecheckt.
