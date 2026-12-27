# Flucht von der Info-Station

## Idee
Ein Escape Room im Browser zu den Informatikthemen der Klassen 11 bis 13. Offene Fragen geben
mehr Punkte, je seltener die Antwort ist. Die Tür öffnet sich, wenn alle Aufgaben gelöst sind
und im Schnitt 30 Punkte pro offener Frage erreicht wurden.

## Start
index.html im Browser öffnen. Steuerung: Pfeiltasten oder WASD, E oder Mausklick.

## Dateien
| Datei | Aufgabe |
|---|---|
| index.html | Aufbau der Seite |
| style.css, grafik.css | Aussehen |
| raetsel.js | Themen und Rätsel zum Anfassen |
| tauchen.js, fragen2.js | offene Fragen, Punkte, Timer |
| spiel.js | Menü, Räume, Bewegung, Tür |
| anfassen.js | Schaltung und Automat |
| murmel.js | Murmelrechner-Interpreter |
| avatar.js | Avatar (in localStorage gespeichert) |
| extras.js | Story, Ergebnisseite, Bestzeit, Töne |
| start.js, start.css | Startseite |
| deko.js | Einrichtung der Räume |
| lern.js | Lernübersicht am Ende |

## Ablauf
Menü -> Story -> Raum -> Konsole (offene Frage, ggf. Endgegner) -> Punkte reichen?
nein: Raum neu starten / ja: Tür offen -> nächster Raum -> Ergebnisseite

## Informatik im Spiel
- Automat: Übergangsfunktion als Objekt, `delta[zustand][zeichen]`
- Murmelrechner: Befehlszähler und Register, Abbruch nach 1000 Schritten
- Schaltung: alle 8 Belegungen der Wertetabelle werden verglichen
- Reihenfolge der Skripte ist wichtig, weil spätere auf frühere zugreifen

## Grenzen
Die Antwortlisten und ihre Seltenheit sind selbst festgelegt und nicht vollständig.
Es gibt keinen Server, Bestzeiten gelten nur für den eigenen Browser.

## Hilfsmittel
Der Code wurde mit Unterstützung der KI Claude erstellt.
