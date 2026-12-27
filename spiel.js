const $ = (id) => document.getElementById(id);
const POSITIONEN = [[60, 100], [630, 100], [60, 340], [630, 340], [345, 340], [345, 180]];

let stationen = [];   // eine Station pro Thema im Raum
let level = [];       // Liste der Räume, die nacheinander gespielt werden
let levelNr = 0;
let x = 375, y = 220; // Position der Figur
const tasten = {};

// ---------- Menü ----------
// Aus einer Themenliste wird pro Themenfeld ein Raum
const raeumeAus = (themen) => [...new Set(themen.map(t => t.gebiet))]
  .map(g => ({ name: g, themen: themen.filter(t => t.gebiet === g) }));

function element(tag, text, eltern = $("auswahl")) {
  const el = document.createElement(tag);
  el.textContent = text;
  eltern.appendChild(el);
  return el;
}

function knopf(text, aktion, eltern) {
  const b = element("button", text, eltern);
  b.onclick = aktion;
  return b;
}

function seite(titel) {
  $("auswahl").innerHTML = "";
  element("h2", titel);
}

function startseite() {
  seite("Wähle deine Stufe");
  [11, 12, 13].forEach(k => knopf(`${k}. Klasse`, () => klassenseite(k)));
  knopf("Abitur", abiturseite);
  element("br", "");
  knopf("Avatar ändern", avatarseite);
}

function klassenseite(klasse) {
  seite(`${klasse}. Klasse`);
  const themen = THEMEN.filter(t => t.klasse === klasse);
  raeumeAus(themen).forEach((raum, i) => {
    const block = element("div", "");
    block.className = "block";
    element("h3", `Level ${i + 1}: ${raum.name}`, block);
    missionsKnopf("Ganzes Level", [raum], block).className = "haupt";
    raum.themen.forEach(t => missionsKnopf(t.name, [{ name: t.name, themen: [t] }], block));
  });
  missionsKnopf(`Alle Level der ${klasse}. Klasse`, raeumeAus(themen)).className = "haupt";
  element("br", "");
  knopf("Zurück", startseite);
}

function abiturseite() {
  seite("Abitur");
  const block = element("div", "");
  block.className = "block";
  element("h3", "Themenfelder", block);
  raeumeAus(THEMEN).forEach(raum => missionsKnopf(raum.name, [raum], block));
  missionsKnopf("Komplette Abitur-Flucht", raeumeAus(THEMEN)).className = "haupt";
  element("br", "");
  knopf("Zurück", startseite);
}

// ---------- Spielablauf ----------
function starten(raeume) {
  level = raeume;
  levelNr = 0;
  punkte = 0;
  maxPunkte = 0;
  $("menue").hidden = true;
  $("spiel").hidden = false;
  raumLaden();
}

function raumLaden() {
  const raum = level[levelNr];
  raum.themen.forEach(frageZiehen);
  stationen = raum.themen.map(t => ({ thema: t, nr: 0 }));
  $("raumname").textContent = `Raum ${levelNr + 1}/${level.length}: ${raum.name}`;
  $("konsolen").innerHTML = "";

  stationen.forEach((s, i) => {
    const b = document.createElement("button");
    b.className = "konsole";
    s.platz = plaetze(stationen.length)[i];
    b.style.left = s.platz[0] + "px";
    b.style.top = s.platz[1] + "px";
    b.textContent = s.thema.name;
    b.onclick = () => {
      if (stehtDrauf(s)) raetselZeigen(s);
      else $("hinweis").textContent = "Lauf erst zur Konsole " + s.thema.name + "!";
    };
    s.element = b;
    $("konsolen").appendChild(b);
  });

  dekorieren(raum.name in RAUMFARBEN ? raum.name : raum.themen[0].gebiet);
  x = 363; y = 180;
  statusAktualisieren();
}

// Stehen die Füße der Figur an der Konsole?
function stehtDrauf(s) {
  const fussX = x + 25, fussY = y + 62;
  const [px, py] = s.platz;
  return fussX > px - 5 && fussX < px + 115 && fussY > py - 5 && fussY < py + 105;
}

const fertig = (s) => s.nr >= s.thema.raetsel.length;

function statusAktualisieren() {
  const gesamt = stationen.reduce((n, s) => n + s.thema.raetsel.length, 0);
  const geloest = stationen.reduce((n, s) => n + s.nr, 0);
  $("fortschritt").textContent = `${geloest}/${gesamt} Aufgaben · ${raumPunkte()}/${raumZiel()} Punkte`;
  stationen.forEach(s => s.element.classList.toggle("geloest", fertig(s)));

  const offen = geloest === gesamt && raumPunkte() >= raumZiel();
  $("tuer").classList.toggle("offen", offen);
  $("tuer").textContent = offen ? "OFFEN" : "ZU";
}

// ---------- Rätselfenster ----------
function raetselZeigen(station) {
  if (fertig(station)) return;
  Object.keys(tasten).forEach(k => tasten[k] = false);
  const r = station.thema.raetsel[station.nr];

  $("frage").textContent = r.frage;
  $("code").textContent = r.code; // textContent, damit HTML-Code als Text erscheint
  $("meldung").textContent = "";
  $("antworten").innerHTML = "";

  // Fenster schließen oder das nächste Rätsel dieser Konsole zeigen
  const zeigeNaechstes = () => {
    $("schliessen").hidden = false;
    if (!fertig(station)) return raetselZeigen(station);
    $("fenster").hidden = true;
    if (stationen.every(fertig) && raumPunkte() < raumZiel()) raumGescheitert();
  };
  const weiter = () => {
    station.nr++;
    statusAktualisieren();
    zeigeNaechstes();
  };
  const falsch = () => $("meldung").textContent = "Leider falsch, versuch es nochmal!";

  if (r.typ === "offen") {
    offenStellen(r, station, zeigeNaechstes);
  } else if (r.typ === "schaltung") {
    schaltungBauen(r, $("antworten"), weiter);
  } else if (r.typ === "automat") {
    automatBauen(r, $("antworten"), weiter);
  } else if (r.typ === "murmel") {
    const feld = document.createElement("textarea");
    feld.rows = 8;
    feld.placeholder = "Ein Befehl pro Zeile";
    feld.setAttribute("aria-label", "Dein Murmelprogramm");
    const start = document.createElement("button");
    start.textContent = "Ausführen";
    const ablauf = document.createElement("pre");
    ablauf.className = "ablauf";
    start.onclick = () => {
      try {
        const ergebnis = murmelPruefen(feld.value, r);
        $("meldung").textContent = ergebnis.text;
        ablauf.textContent = ergebnis.protokoll.join("\n");
        if (ergebnis.ok) {
          start.textContent = "Weiter";
          start.onclick = weiter;
          feld.readOnly = true;
        }
      } catch (fehler) {
        $("meldung").textContent = fehler.message;
        ablauf.textContent = "";
      }
    };
    $("antworten").append(feld, start, ablauf);
  } else if (r.loesung !== undefined) {
    // Eingabefrage: Groß-/Kleinschreibung und Leerzeichen sind egal
    const sauber = (t) => t.replace(/\s/g, "").toLowerCase();
    const formular = document.createElement("form");
    formular.innerHTML = '<input autocomplete="off" aria-label="Antwort"><button>Prüfen</button>';
    formular.onsubmit = (e) => {
      e.preventDefault();
      sauber(formular.firstChild.value) === sauber(r.loesung) ? weiter() : falsch();
    };
    $("antworten").appendChild(formular);
    setTimeout(() => formular.firstChild.focus());
  } else {
    r.antworten.forEach((antwort, i) => {
      const b = document.createElement("button");
      b.textContent = antwort;
      b.onclick = () => i === r.richtig ? weiter() : falsch();
      $("antworten").appendChild(b);
    });
  }

  $("fenster").hidden = false;
}

$("schliessen").onclick = () => $("fenster").hidden = true;
$("zurueck").onclick = () => {
  $("spiel").hidden = true;
  $("menue").hidden = false;
};

// ---------- Steuerung ----------
document.addEventListener("keydown", (e) => {
  if (e.target.matches("input, textarea")) return; // beim Tippen nicht steuern
  const k = e.key.toLowerCase();
  tasten[k] = true;
  if (k.startsWith("arrow") && !$("spiel").hidden) e.preventDefault();

  if (k === "e" && !$("spiel").hidden && $("fenster").hidden) {
    const nah = stationen.find(stehtDrauf);
    if (nah) raetselZeigen(nah);
  }
});
document.addEventListener("keyup", (e) => tasten[e.key.toLowerCase()] = false);

function schleife() {
  // Laufanimation und Blickrichtung
  const links = tasten["a"] || tasten["arrowleft"], rechts = tasten["d"] || tasten["arrowright"];
  const laeuft = links || rechts || tasten["w"] || tasten["s"] || tasten["arrowup"] || tasten["arrowdown"];
  $("figur").classList.toggle("laeuft", !!laeuft && $("fenster").hidden);
  $("figur").classList.toggle("links", !!links);
  $("figur").classList.toggle("rechts", !!rechts);

  if (!$("spiel").hidden && $("fenster").hidden) {
    const tempo = 4;
    if (tasten["a"] || tasten["arrowleft"]) x -= tempo;
    if (tasten["d"] || tasten["arrowright"]) x += tempo;
    if (tasten["w"] || tasten["arrowup"]) y -= tempo;
    if (tasten["s"] || tasten["arrowdown"]) y += tempo;

    x = Math.max(0, Math.min(726, x)); // nicht durch die Wände laufen
    y = Math.max(0, Math.min(406, y));
    $("figur").style.left = x + "px";
    $("figur").style.top = y + "px";

    stationen.forEach(s => s.element.classList.toggle("bereit", stehtDrauf(s) && !fertig(s)));
    if (stationen.some(stehtDrauf)) $("hinweis").textContent = "Drücke E oder klick die Konsole an.";

    // Durch die offene Tür in den nächsten Raum
    if ($("tuer").classList.contains("offen") && y < 30 && x > 320 && x < 430) {
      levelNr++;
      if (levelNr < level.length) {
        raumLaden();
      } else {
        
        Object.keys(tasten).forEach(k => tasten[k] = false);
        $("zurueck").click();
        endbildschirm();
      }
    }
  }
  requestAnimationFrame(schleife);
}

avatarAnwenden($("figur"));
startseite();
schleife();
