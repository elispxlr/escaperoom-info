// Lernübersicht: merkt sich Fehler und Punkte pro Thema und zeigt sie am Ende
let lernstand = {}, aktuellesThema = "";
const eintrag = () => lernstand[aktuellesThema] ||= { fehler: 0, fragen: 0, punkte: 0 };

// Neue Mission: alles zurücksetzen
const missionZeigen = starten;
starten = (raeume) => { lernstand = {}; missionZeigen(raeume); };

// Merken, an welcher Konsole gerade gearbeitet wird
const raetselOeffnen = raetselZeigen;
raetselZeigen = (station) => {
  if (!fertig(station)) { aktuellesThema = station.thema.name; eintrag(); }
  raetselOeffnen(station);
};

// Die Meldungen im Rätselfenster verraten, ob es richtig oder falsch war
new MutationObserver(() => {
  const text = $("meldung").textContent;
  const offen = text.match(/\+(\d+) Punkte/);
  if (offen || text.startsWith("Zeit abgelaufen")) {
    eintrag().fragen++;
    eintrag().punkte += offen ? Number(offen[1]) : 0;
  } else if (/Leider falsch|Abgelehnt|zu kurz|sollte|verstehe ich nicht|Endlosschleife|steht kein Befehl/.test(text)) {
    eintrag().fehler++;
  }
}).observe($("meldung"), { childList: true });

// 2 = wiederholen, 1 = fast, 0 = sitzt
function bewertung(e) {
  const schnitt = e.fragen ? e.punkte / e.fragen : 100;
  if (e.fehler >= 2 || schnitt < 20) return 2;
  if (e.fehler === 1 || schnitt < 45) return 1;
  return 0;
}

const ergebnisZeigen = endbildschirm;
endbildschirm = () => {
  ergebnisZeigen();
  const block = element("div", "");
  block.className = "block";
  element("h3", "📚 Deine Lernübersicht", block);
  const liste = element("table", "", block);
  liste.className = "lernen";
  Object.entries(lernstand)
    .sort((a, b) => bewertung(b[1]) - bewertung(a[1])) // Schwächstes zuerst
    .forEach(([thema, e]) => {
      const zeile = element("tr", "", liste);
      element("td", ["✅ sitzt", "🟡 fast", "🔁 wiederholen"][bewertung(e)], zeile);
      element("td", thema, zeile);
      element("td", `${e.fehler} Fehler` + (e.fragen ? `, Ø ${Math.round(e.punkte / e.fragen)} Punkte` : ""), zeile);
    });
  $("auswahl").insertBefore(block, $("auswahl").lastElementChild); // über den Hauptmenü-Knopf
};
