// Projekte der Übersicht, in dieser Reihenfolge. Texte: [deutsch, englisch].
//   farbe      Oberkante der Kachel; var(--fg) = schwarz im hellen, weiß im dunklen Design
//   getestet   nur true, wenn der Nutzer den Test am Board bestätigt hat
//   ohneBoard  Bild nicht im T-Display-S3 zeigen (läuft auf mehreren Boards)
//   bildEn     es gibt img/<name>-en.png
//   manifest, demo, demoAnker, pdf, zweig   nur, wenn es vom Üblichen abweicht
// Version und Datum holt sich die Seite selbst.
var PROJEKTE = [
  { repo: 'esp32-retro-clock', farbe: 'var(--fg)', getestet: false, name: ['Retro-Uhr', 'Retro Clock'],
    text: ['Eine Uhr, sechs alte Anzeigetechniken: Klappen, Nixie, VFD, LED, LCD und Punktmatrix.', 'One clock, six vintage display technologies: split-flap, Nixie, VFD, LED, LCD and dot matrix.'] },
  { repo: 'esp32-mvv-abfahrt', farbe: '#2f5fd0', getestet: false, bildEn: true, name: ['MVV-Abfahrtstafel', 'MVV Departure Board'],
    text: ['Die nächsten Abfahrten deiner Haltestelle im Münchner Verkehrsverbund, in Echtzeit. Kein offizielles Angebot von MVV oder MVG.', 'The next departures from your stop in the Munich transport network, in real time. Not an official service of MVV or MVG.'] },
  { repo: 'esp32-weather-station', farbe: '#1f6fd1', getestet: false, bildEn: true, zweig: 'master', manifest: 'firmware/manifest.json', name: ['Wetterstation', 'Weather Station'],
    text: ['Wetter, Vorhersage und Regenradar für bis zu acht Orte. Ohne Konto, ohne API-Schlüssel.', 'Weather, forecast and rain radar for up to eight places. No account, no API key.'] },
  { repo: 'esp32-satellite-tracker', farbe: '#12924a', getestet: false, bildEn: true, name: ['Satelliten-Tracker', 'Satellite Tracker'],
    text: ['Zeigt, wo ISS und andere Satelliten stehen, wann der nächste Überflug kommt und ob man ihn sieht.', 'Shows where the ISS and other satellites are, when the next pass is due and whether you can see it.'] },
  { repo: 'esp32-claude-usage', farbe: '#e0761f', getestet: false, bildEn: true, name: ['Claude-Nutzungsanzeige', 'Claude Usage Display'],
    text: ['Zeigt, wie viel von den Limits deines Claude-Abos verbraucht ist und wann sie zurückgesetzt werden. Kein Produkt von Anthropic.', 'Shows how much of your Claude plan limits is used and when they reset. Not a product of Anthropic.'] },
  { repo: 'esp32-DigitalRain-Matrix', farbe: '#17a34a', getestet: false, bildEn: true, manifest: 'firmware/manifest.json', name: ['Formelregen', 'Formula Rain'],
    text: ['Matrix-Regen aus 124 echten Formeln der Elektrotechnik, vom Ohmschen Gesetz bis Maxwell.', 'Matrix rain made of 124 real electrical engineering formulas, from Ohm’s law to Maxwell.'] },
  { repo: 'esp32-air-traffic-monitor', farbe: '#d98a00', getestet: true, bildEn: true, manifest: 'firmware/manifest.json', name: 'Air Traffic Monitor',
    text: ['Flugzeuge über dir, live auf einem kleinen Radar, mit Route und Flugdaten.', 'Aircraft above you, live on a small radar, with route and flight data.'] },
  { repo: 'esp32-oszi-clock', farbe: '#0a7d44', getestet: true, manifest: 'firmware/manifest.json', name: ['Oszi-Uhr', 'Oscilloscope Clock'],
    text: ['Eine analoge Uhr, gezeichnet auf einem echten Oszilloskop. Auch als kleine Display-Uhr für das T-Display-S3.', 'An analogue clock drawn on a real oscilloscope. Also available as a small display clock for the T-Display-S3.'] },
  { repo: 'esp32-mini-cpu', ohneBoard: true, farbe: '#7a7f87', getestet: true, demo: '', demoAnker: '#projekt-h', name: ['Mini-CPU', 'Mini CPU'],
    text: ['Ein kleiner Prozessor zum Zusehen: Takt, Register, RAM und Rechenwerk, Schritt für Schritt.', 'A small processor to watch: clock, registers, RAM and ALU, step by step.'] },
  { repo: 'esp32-textdisplay', farbe: '#c4452e', getestet: true, pdf: ['Anleitung-A4.pdf', 'Anleitung-A4-EN.pdf'], name: 'Textdisplay',
    text: ['Eigener Text als 16-Segment-Anzeige, eingestellt mit dem Handy, ohne App und ohne Internet.', 'Your own text as a 16-segment display, set from your phone, without an app or internet.'] },
];
