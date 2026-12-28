# CLAUDE.md – h0lzh0lz.github.io

Öffentliche Übersicht aller ESP32-Projekte. Aufbau siehe [`README.md`](README.md).

- Antworte auf Deutsch und eher knapp. Commit-Texte auf Deutsch, Seite immer in Deutsch und Englisch.
- Projekte stehen in `docs/projekte.js`. Ändert sich der Aufbau der Einträge (nicht nur ein Text), in `docs/index.html` die Zahl hinter `projekte.js?` erhöhen, sonst bleibt die Seite bei Besuchern mit alter Liste im Browserspeicher leer. `getestet: true` nur setzen, wenn der Nutzer den Test am Board bestätigt hat. Dann auch im Projekt die erste Stelle der Version umstellen: `0` = nicht getestet, `1` = getestet, `2` = getestet und auf einem fremden Projekt aufgebaut (Oszi-Uhr, Air Traffic Monitor, Formelregen, Wetterstation). Mitte = größere, hinten = kleinere Änderungen (Regel des Nutzers vom 2026-12-28).
- **Nicht aufnehmen** (Wunsch des Nutzers): Klimaknopf, Joysticks, Logik-Atlas. Auch keine Angaben zu Chats, die Seite ist öffentlich.
- Akzentfarbe der Übersicht ist Dunkelgrau `#3f4348`, im dunklen Design Hellgrau `#c4c7cc` (Wunsch des Nutzers, gilt). Auch die Oberkanten der Kacheln sind grau, Projektfarben gibt es auf der Übersicht nicht (Wunsch des Nutzers); auf den Projektseiten bleiben sie.
- Keine Abrufe von fremden Servern. Version und Datum kommen aus dem Manifest der Projektseiten auf derselben Adresse.
- `localStorage` teilen sich alle Projektseiten, darum Präfix `uebersicht.`.
- Aufbau (Wunsch des Nutzers): Sprache, Darstellung und alle Projekte mit Version stehen im Seitenmenü, keine zusätzliche Liste oben. Die Einträge springen zur Kachel. Sortiert wird alphabetisch.
- In jeder Kachel läuft die Demo des Projekts live im gezeichneten T-Display-S3, auch bei der Mini-CPU: ein Rahmen (`iframe`) auf der Anzeige, die gezeichneten Tasten drücken die Knöpfe der Demo (`key`, `boot` in `docs/projekte.js`). `docs/img/` ist das Bild, bis die Demo läuft. Links öffnen einen neuen Tab.
- Retro-Uhr und Textdisplay wechseln ihren Stil auf der Übersicht nicht von selbst (Wunsch des Nutzers, gilt nur für diese beiden), dafür ist BOOT da. Ab Werk ist bei beiden nur ein Teil der Stile an, die Vorschau zeigt genau diese Auswahl und schaltet keine weiteren frei. Claude-Nutzung (`wechsel`) und Air Traffic Monitor (Auto-Modus der Firmware) schalten weiter von selbst um. Demos mit gespeicherten Einstellungen bekommen `&vorschau`, damit immer der Auslieferungszustand zu sehen ist.
- Unter jedem Display genau zwei Zeilen, eine für BOOT, eine für KEY (`tasten` in `docs/projekte.js`, so kurz, dass jede einzeilig bleibt). Überschriften, Status und Knöpfe liegen in jeder Reihe auf gleicher Höhe (Wunsch des Nutzers).
- Knöpfe jeder Kachel in dieser Reihenfolge: Projektseite, Demo, Schnellstart, GitHub. Keiner wird hervorgehoben (Wunsch des Nutzers).
