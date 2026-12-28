// Projekte der Übersicht. Die Seite sortiert sie alphabetisch in der gewählten Sprache. Texte: [deutsch, englisch].
//   getestet   nur true, wenn der Nutzer den Test am Board bestätigt hat
//   tasten     Satz unter dem Live-Display
//   key, boot  Knopf der Demo, den die Taste am gezeichneten Board drückt (CSS-Auswahl)
//   live, bild, liveZusatz   Seite, Bildschirm darin und Zusatz zur Adresse, wenn es nicht demo/ und #lcd ist
//   bildEn     es gibt img/<name>-en.png
//   manifest, demo, demoAnker, pdf, zweig   nur, wenn es vom Üblichen abweicht
//   bald       Projektseite noch in Arbeit: nur Standbild und GitHub-Link, bis ihr Manifest erreichbar ist, dann von selbst wie alle anderen
//   auf        zugeklappter Bereich (<details>) der Demo, in dem das Display steckt; die Vorschau klappt ihn auf
//   werte      Einstellungen, die die Vorschau zu Beginn setzt (/api/config der Demo), Texte auch als [deutsch, englisch]
//   wechsel    Vorschau alle 8 s weiterschalten: 'boot' = Taste drücken, sonst CSS-Auswahl eines Auswahlfelds. Pause, wenn jemand selbst drückt
// Version und Datum holt sich die Seite selbst.
var PROJEKTE = [
  { repo: 'esp32-retro-clock', werte: { seconds: 1 }, key: '#kKey', boot: '#kBoot', tasten: ['BOOT wechselt den Stil, KEY zeigt das Datum. Weitere Stile schaltet man in den Einstellungen ein.', 'BOOT changes the style, KEY shows the date. More styles can be switched on in the settings.'],
    getestet: false, bildEn: true, name: ['Retro-Uhr', 'Retro Clock'],
    text: ['Eine Uhr, neun Anzeigen: Klappen, Nixie, VFD, LED, LCD, Punktmatrix, Wortuhr, Stromzähler und Platine.', 'One clock, nine displays: split-flap, Nixie, VFD, LED, LCD, dot matrix, word clock, power meter and circuit board.'] },
  { repo: 'esp32-mvv-abfahrt', key: '[data-k=key]', boot: '[data-k=boot]', tasten: ['BOOT wechselt die Haltestelle, KEY filtert.', 'BOOT changes the stop, KEY filters.'],
    getestet: false, bildEn: true, name: ['MVV-Abfahrtstafel', 'MVV Departure Board'],
    text: ['Die nächsten Abfahrten deiner Haltestelle im Münchner Verkehrsverbund, in Echtzeit. Mit Fahrplankarte im Browser. Kein offizielles Angebot von MVV oder MVG.', 'The next departures from your stop in the Munich transport network, in real time. With a network map in the browser. Not an official service of MVV or MVG.'] },
  { repo: 'esp32-weather-station', key: '[data-k=key]', boot: '[data-k=boot]', tasten: ['Wischen oder BOOT wechselt die Ansicht, KEY den Ort.', 'Swipe or press BOOT to change the view, KEY changes the place.'],
    getestet: false, bildEn: true, zweig: 'master', manifest: 'firmware/manifest.json', name: ['Wetterstation', 'Weather Station'],
    text: ['Wetter, Vorhersage und Regenradar für bis zu acht Orte. Ohne Konto, ohne API-Schlüssel.', 'Weather, forecast and rain radar for up to eight places. No account, no API key.'] },
  { repo: 'esp32-satellite-tracker', key: '#key', boot: '#boot', tasten: ['BOOT wechselt den Satelliten, KEY die Ansicht.', 'BOOT changes the satellite, KEY the view.'],
    getestet: false, bildEn: true, name: ['Satelliten-Tracker', 'Satellite Tracker'],
    text: ['Zeigt, wo ISS und andere Satelliten stehen, wann der nächste Überflug kommt und ob man ihn sieht.', 'Shows where the ISS and other satellites are, when the next pass is due and whether you can see it.'] },
  { repo: 'esp32-claude-usage', wechsel: '#sceneSel', key: '#kKey', boot: '#kBoot', tasten: ['Beispiele im Wechsel. BOOT: WLAN-Info, KEY: Helligkeit.', 'Alternating examples. BOOT: Wi-Fi info, KEY: brightness.'],
    getestet: false, bildEn: true, name: ['Claude-Nutzungsanzeige', 'Claude Usage Display'],
    text: ['Zeigt, wie viel von den Limits deines Claude-Abos verbraucht ist und wann sie zurückgesetzt werden. Kein Produkt von Anthropic.', 'Shows how much of your Claude plan limits is used and when they reset. Not a product of Anthropic.'] },
  { repo: 'esp32-DigitalRain-Matrix', key: '#pauseBtn', boot: '#rotation', tasten: ['BOOT dreht das Bild, KEY hält den Regen an.', 'BOOT rotates the picture, KEY pauses the rain.'],
    getestet: false, bildEn: true, manifest: 'firmware/manifest.json', name: ['Formelregen', 'Formula Rain'],
    text: ['Matrix-Regen aus 124 echten Formeln der Elektrotechnik, vom Ohmschen Gesetz bis Maxwell.', 'Matrix rain made of 124 real electrical engineering formulas, from Ohm’s law to Maxwell.'] },
  { repo: 'esp32-air-traffic-monitor', liveZusatz: '&vorschau', key: '#dKey', boot: '#dBoot', tasten: ['BOOT oder Antippen wählt ein Flugzeug, KEY die Reichweite.', 'BOOT or a tap selects an aircraft, KEY changes the range.'],
    getestet: true, bildEn: true, manifest: 'firmware/manifest.json', name: 'Air Traffic Monitor',
    text: ['Flugzeuge über dir, live auf einem kleinen Radar, mit Route und Flugdaten.', 'Aircraft above you, live on a small radar, with route and flight data.'] },
  { repo: 'esp32-oszi-clock', live: 'display/', key: '#kKey', boot: '#kBoot', tasten: ['BOOT wechselt die Farbe, KEY die Ansicht. Halten: drehen, Zifferblatt.', 'BOOT changes the colour, KEY the view. Hold: rotate, dial.'],
    getestet: true, manifest: 'firmware/manifest.json', name: ['Oszi-Uhr', 'Oscilloscope Clock'],
    text: ['Eine analoge Uhr, gezeichnet auf einem echten Oszilloskop. Auch als kleine Display-Uhr für das T-Display-S3.', 'An analogue clock drawn on a real oscilloscope. Also available as a small display clock for the T-Display-S3.'] },
  { repo: 'esp32-mini-cpu', bild: '#screen', key: '#keys .btn:nth-of-type(2)', boot: '#keys .btn', tasten: ['BOOT: Pause oder Schritt.', 'BOOT: pause or step.'],
    getestet: true, name: ['Mini-CPU', 'Mini CPU'],
    text: ['Ein kleiner Prozessor zum Zusehen: Takt, Register, RAM und Rechenwerk, Schritt für Schritt.', 'A small processor to watch: clock, registers, RAM and ALU, step by step.'] },
  { repo: 'esp32-textdisplay', liveZusatz: '&board=s3&vorschau', werte: { chars: 8, width: 42, thick: 8, fade: 40, text: ['Dein Text als Laufschrift', 'Your text as a marquee'] }, boot: '#bootBtn', tasten: ['BOOT 1 Sekunde halten dreht die Anzeige. Weitere Stile schaltet man in den Einstellungen ein.', 'Hold BOOT for 1 second to rotate the display. More styles can be switched on in the settings.'],
    getestet: true, pdf: ['Anleitung-A4.pdf', 'Anleitung-A4-EN.pdf'], name: 'Textdisplay',
    text: ['Eigener Text in sieben Stilen: Neon, Klappen, Röhrenmonitor, VFD, LED, LCD und Punktmatrix. Eingestellt mit dem Handy, ohne App und ohne Internet.', 'Your own text in seven styles: neon, split-flap, CRT monitor, VFD, LED, LCD and dot matrix. Set from your phone, without an app or internet.'] },
  { repo: 'esp32-serato-companion', bald: true, auf: '#display', liveZusatz: '&vorschau', key: '#lcdbox [data-key=key]', boot: '#lcdbox [data-key=boot]', tasten: ['BOOT wechselt die Ansicht, KEY die Sprache.', 'BOOT changes the view, KEY the language.'],
    getestet: false, name: 'Serato Companion',
    text: ['Zeigt deinen Gästen, was gerade läuft: QR-Code, Titel und Interpret auf dem Display, alle gespielten Songs auf dem Handy. Braucht einen PC mit Serato DJ Pro. Kein Produkt von Serato.', 'Shows your guests what is playing: QR code, title and artist on the display, every played track on their phones. Needs a PC with Serato DJ Pro. Not a product of Serato.'] },
];
