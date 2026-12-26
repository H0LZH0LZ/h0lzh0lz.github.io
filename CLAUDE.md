# CLAUDE.md – h0lzh0lz.github.io

Öffentliche Übersicht aller ESP32-Projekte. Aufbau siehe [`README.md`](README.md).

- Antworte auf Deutsch und eher knapp. Commit-Texte auf Deutsch, Seite immer in Deutsch und Englisch.
- Projekte stehen in `docs/projekte.js`. `getestet: true` nur setzen, wenn der Nutzer den Test am Board bestätigt hat.
- **Nicht aufnehmen** (Wunsch des Nutzers): Klimaknopf, Joysticks, Logik-Atlas. Auch keine Angaben zu Chats, die Seite ist öffentlich.
- Akzentfarbe der Übersicht ist Schwarz, im dunklen Design Weiß (Wunsch des Nutzers vom 2026-12-26, vorher Dunkelgrau). Farbig sind nur die Oberkanten der Projekte, die der Retro-Uhr ist ebenfalls schwarz bzw. weiß.
- Keine Abrufe von fremden Servern. Version und Datum kommen aus dem Manifest der Projektseiten auf derselben Adresse.
- `localStorage` teilen sich alle Projektseiten, darum Präfix `uebersicht.`.
- Bilder sitzen im gezeichneten T-Display-S3 (CSS-Hintergrund von `.p img`), in `docs/img/` liegt nur der Bildschirminhalt. Links öffnen einen neuen Tab.
