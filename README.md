# LIFE CITY – Browser-Version 0.2

LIFE CITY läuft als normale Website im Browser. Der Node.js-Server liefert gleichzeitig die Website aus und übernimmt die Lobby-/Multiplayer-Verbindung.

## Kostenlos online veröffentlichen (Render)

**Du brauchst:** ein GitHub-Konto und ein Render-Konto. Die kostenlose Render-Variante ist für einen Prototyp gedacht.

1. Entpacke `LIFE_CITY_Browser_0_2.zip` auf deinem Computer.
2. Öffne https://github.com und erstelle ein neues Repository, z. B. `life-city`.
3. Lade den Inhalt des Ordners `life_city` in dieses Repository hoch. Wichtig: `package.json`, `server.js`, `render.yaml` und der Ordner `public` müssen direkt im Hauptverzeichnis des Repositorys liegen.
4. Öffne https://render.com und melde dich an.
5. Wähle **New → Blueprint** und verbinde dein GitHub-Repository.
6. Render liest `render.yaml` und richtet den Web-Service ein. Falls du stattdessen **Web Service** auswählst: Build Command `npm install`, Start Command `npm start`, Instance Type **Free**.
7. Starte das Deployment. Wenn Render fertig ist, bekommst du eine Adresse wie `https://dein-spielname.onrender.com`.
8. Öffne diese Adresse und teile denselben Link mit deinen Freunden. Einer klickt **Lobby erstellen**, die anderen geben den Lobby-Code ein und klicken **Lobby beitreten**.

## Grenzen des kostenlosen Tarifs

- Nach 15 Minuten ohne eingehenden Website-Aufruf oder WebSocket-Nachricht fährt der kostenlose Dienst herunter. Beim nächsten Besuch kann das Aufwachen ungefähr eine Minute dauern.
- 750 kostenlose Instanzstunden pro Monat gelten pro Workspace und werden mit dessen kostenlosen Web-Services geteilt.
- Der kostenlose Tarif ist für Tests/Prototypen gedacht, nicht für einen dauerhaft verfügbaren großen Multiplayer-Server.
- Die Multiplayer-Logik läuft auf Render, nicht auf dem PC des Lobby-Erstellers. Das ist also nicht Peer-Hosting.
- Noch nicht enthalten: persistente Spielstände, Sprachchat, Autos, Jobs, Shops, NPC-KI, begehbare Hochhäuser und die vollständige GTA-große Spielwelt. Dies ist weiterhin ein früher 3D-Prototyp.

## Lokal testen (optional)

1. Node.js LTS installieren: https://nodejs.org/
2. Im Projektordner ein Terminal öffnen.
3. `npm install` ausführen.
4. `npm start` ausführen.
5. Im Browser `http://localhost:3000` öffnen.

## Steuerung

- Desktop: WASD bewegen, Maus schauen, F5 Perspektive wechseln, Leertaste springen.
- Mobil: Touch-Joystick zum Bewegen. Die mobile Steuerung ist noch einfach gehalten.
