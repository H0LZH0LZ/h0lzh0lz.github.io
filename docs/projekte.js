// Projekte der Übersicht. Die Seite sortiert sie alphabetisch in der gewählten Sprache. Texte: [deutsch, englisch].
//   farbe      Oberkante der Kachel; var(--fg) = schwarz im hellen, weiß im dunklen Design
//   getestet   nur true, wenn der Nutzer den Test am Board bestätigt hat
//   tasten     Satz unter dem Live-Display
//   key, boot  Knopf der Demo, den die Taste am gezeichneten Board drückt (CSS-Auswahl)
//   live, bild, liveZusatz   Seite, Bildschirm darin und Zusatz zur Adresse, wenn es nicht demo/ und #lcd ist
//   bildEn     es gibt img/<name>-en.png
//   manifest, demo, demoAnker, pdf, zweig   nur, wenn es vom Üblichen abweicht
//   werte      Einstellungen, die die Vorschau zu Beginn setzt (/api/config der Demo)
//   wechsel    Vorschau alle 8 s weiterschalten: 'boot' = Taste drücken, sonst CSS-Auswahl eines Auswahlfelds. Pause, wenn jemand selbst drückt
// Version und Datum holt sich die Seite selbst.
var PROJEKTE = [
  { repo: 'esp32-retro-clock', werte: { seconds: 1 }, wechsel: 'boot', key: '#kKey', boot: '#kBoot', tasten: ['Die sechs Stile wechseln von selbst, BOOT schaltet weiter, KEY zeigt das Datum.', 'The six styles change by themselves, BOOT goes to the next, KEY shows the date.'],
    farbe: 'var(--fg)', getestet: false, name: ['Retro-Uhr', 'Retro Clock'],
    text: ['Eine Uhr, sechs alte Anzeigetechniken: Klappen, Nixie, VFD, LED, LCD und Punktmatrix.', 'One clock, six vintage display technologies: split-flap, Nixie, VFD, LED, LCD and dot matrix.'] },
  { repo: 'esp32-mvv-abfahrt', key: '[data-k=key]', boot: '[data-k=boot]', tasten: ['BOOT wechselt die Haltestelle, KEY filtert.', 'BOOT changes the stop, KEY filters.'],
    farbe: '#2f5fd0', getestet: false, bildEn: true, name: ['MVV-Abfahrtstafel', 'MVV Departure Board'],
    text: ['Die nächsten Abfahrten deiner Haltestelle im Münchner Verkehrsverbund, in Echtzeit. Kein offizielles Angebot von MVV oder MVG.', 'The next departures from your stop in the Munich transport network, in real time. Not an official service of MVV or MVG.'] },
  { repo: 'esp32-weather-station', key: '[data-k=key]', boot: '[data-k=boot]', tasten: ['Wischen oder BOOT wechselt die Ansicht, KEY den Ort.', 'Swipe or press BOOT to change the view, KEY changes the place.'],
    farbe: '#1f6fd1', getestet: false, bildEn: true, zweig: 'master', manifest: 'firmware/manifest.json', name: ['Wetterstation', 'Weather Station'],
    text: ['Wetter, Vorhersage und Regenradar für bis zu acht Orte. Ohne Konto, ohne API-Schlüssel.', 'Weather, forecast and rain radar for up to eight places. No account, no API key.'] },
  { repo: 'esp32-satellite-tracker', key: '#key', boot: '#boot', tasten: ['BOOT wechselt den Satelliten, KEY die Ansicht.', 'BOOT changes the satellite, KEY the view.'],
    farbe: '#12924a', getestet: false, bildEn: true, name: ['Satelliten-Tracker', 'Satellite Tracker'],
    text: ['Zeigt, wo ISS und andere Satelliten stehen, wann der nächste Überflug kommt und ob man ihn sieht.', 'Shows where the ISS and other satellites are, when the next pass is due and whether you can see it.'] },
  { repo: 'esp32-claude-usage', wechsel: '#sceneSel', key: '#kKey', boot: '#kBoot', tasten: ['Beispiele im Wechsel. BOOT: verbraucht oder übrig, KEY: Helligkeit.', 'Alternating examples. BOOT: used or left, KEY: brightness.'],
    farbe: '#e0761f', getestet: false, bildEn: true, name: ['Claude-Nutzungsanzeige', 'Claude Usage Display'],
    text: ['Zeigt, wie viel von den Limits deines Claude-Abos verbraucht ist und wann sie zurückgesetzt werden. Kein Produkt von Anthropic.', 'Shows how much of your Claude plan limits is used and when they reset. Not a product of Anthropic.'] },
  { repo: 'esp32-DigitalRain-Matrix', key: '#pauseBtn', boot: '#rotation', tasten: ['BOOT dreht das Bild, KEY hält den Regen an.', 'BOOT rotates the picture, KEY pauses the rain.'],
    farbe: '#17a34a', getestet: false, bildEn: true, manifest: 'firmware/manifest.json', name: ['Formelregen', 'Formula Rain'],
    text: ['Matrix-Regen aus 124 echten Formeln der Elektrotechnik, vom Ohmschen Gesetz bis Maxwell.', 'Matrix rain made of 124 real electrical engineering formulas, from Ohm’s law to Maxwell.'] },
  { repo: 'esp32-air-traffic-monitor', liveZusatz: '&vorschau', key: '#dKey', boot: '#dBoot', tasten: ['BOOT oder Antippen wählt ein Flugzeug, KEY die Reichweite.', 'BOOT or a tap selects an aircraft, KEY changes the range.'],
    farbe: '#d98a00', getestet: true, bildEn: true, manifest: 'firmware/manifest.json', name: 'Air Traffic Monitor',
    text: ['Flugzeuge über dir, live auf einem kleinen Radar, mit Route und Flugdaten.', 'Aircraft above you, live on a small radar, with route and flight data.'] },
  { repo: 'esp32-oszi-clock', live: 'display/', key: '#kKey', boot: '#kBoot', tasten: ['BOOT wechselt die Farbe, KEY die Ansicht. Halten: drehen, Zifferblatt.', 'BOOT changes the colour, KEY the view. Hold: rotate, dial.'],
    farbe: '#0a7d44', getestet: true, manifest: 'firmware/manifest.json', name: ['Oszi-Uhr', 'Oscilloscope Clock'],
    text: ['Eine analoge Uhr, gezeichnet auf einem echten Oszilloskop. Auch als kleine Display-Uhr für das T-Display-S3.', 'An analogue clock drawn on a real oscilloscope. Also available as a small display clock for the T-Display-S3.'] },
  { repo: 'esp32-mini-cpu', bild: '#screen', key: '#keys .btn:nth-of-type(2)', boot: '#keys .btn', tasten: ['BOOT: Pause oder Schritt.', 'BOOT: pause or step.'],
    farbe: '#7a7f87', getestet: true, name: ['Mini-CPU', 'Mini CPU'],
    text: ['Ein kleiner Prozessor zum Zusehen: Takt, Register, RAM und Rechenwerk, Schritt für Schritt.', 'A small processor to watch: clock, registers, RAM and ALU, step by step.'] },
  { repo: 'esp32-textdisplay', liveZusatz: '&board=s3&vorschau', boot: '#bootBtn', tasten: ['BOOT dreht die Anzeige.', 'BOOT rotates the display.'],
    farbe: '#c4452e', getestet: true, pdf: ['Anleitung-A4.pdf', 'Anleitung-A4-EN.pdf'], name: 'Textdisplay',
    text: ['Eigener Text als 16-Segment-Anzeige, eingestellt mit dem Handy, ohne App und ohne Internet.', 'Your own text as a 16-segment display, set from your phone, without an app or internet.'] },
];
