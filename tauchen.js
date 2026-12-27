// Offene Fragen nach dem Seltenheits-Prinzip: je seltener die Antwort, desto mehr Punkte
const ZEIT = 25;          // Sekunden pro Frage
const ZIEL_PRO_FRAGE = 30; // so viele Punkte braucht man im Schnitt für die Tür
const STUFEN = [[10, "Staubkorn"], [30, "Meteor"], [60, "Komet"], [85, "Planet"], [100, "Supernova"]];

// Die Fragen stehen in fragen2.js. Hier die alten Rätsel nach Art sortieren:
THEMEN.forEach(t => {
  t.wissen = t.raetsel.filter(r => !r.typ);
  t.boss = t.raetsel.filter(r => r.typ);
});

// Schreibweise egal: Groß/klein, Leerzeichen, Bindestriche, Klammern, $ ...
const putzen = (text) => text.toLowerCase().replace(/[\s\-_<>()$;\/.]/g, "");

function bewerten(listen, eingabe) {
  const gesucht = putzen(eingabe);
  if (!gesucht) return null; // leere Eingabe zählt nicht
  const i = listen.findIndex(liste => liste.split(/[|=]/).some(a => putzen(a) === gesucht));
  return i < 0 ? null : { punkte: STUFEN[i][0], stufe: STUFEN[i][1] };
}

let punkte = 0, maxPunkte = 0; // für den ganzen Durchlauf
let uhr = null;

function offenStellen(r, station, weiter) {
  const box = $("antworten");
  const zeit = document.createElement("p");
  zeit.className = "uhr";
  const formular = document.createElement("form");
  formular.innerHTML = '<input autocomplete="off" aria-label="Antwort"><button>Abschicken</button>';
  box.append(zeit, formular);
  const feld = formular.firstChild;
  setTimeout(() => feld.focus());

  // Nach einer Pause geht es mit der restlichen Zeit weiter
  const ende = Date.now() + (station.rest ?? ZEIT * 1000);
  station.element.classList.remove("pausiert");

  const normalSchliessen = $("schliessen").onclick;
  const zuruecksetzen = () => {
    clearInterval(uhr);
    $("schliessen").onclick = normalSchliessen;
    $("schliessen").textContent = "Schließen";
    document.removeEventListener("keydown", perEsc);
  };
  const pausieren = () => {
    zuruecksetzen();
    station.rest = ende - Date.now();
    station.element.classList.add("pausiert");
    $("fenster").hidden = true;
  };
  const perEsc = (e) => { if (e.key === "Escape") pausieren(); };
  $("schliessen").textContent = "⏸ Pause (Esc)";
  $("schliessen").onclick = pausieren;
  document.addEventListener("keydown", perEsc);
  const fertigMit = (ergebnis) => {
    zuruecksetzen();
    formular.remove();
    zeit.remove();
    const neu = ergebnis ? ergebnis.punkte : 0;
    station.punkte = (station.punkte || 0) + neu;
    punkte += neu;
    delete station.rest; // die nächste Frage hat wieder die volle Zeit
    maxPunkte += 100;
    station.nr++; // gleich zählen, damit man die Frage nicht wiederholen kann
    statusAktualisieren();

    const selten = r.listen[4].split("|").map(a => a.split("=")[0]).join(", ");
    $("meldung").textContent = (ergebnis ? `${ergebnis.stufe}! +${ergebnis.punkte} Punkte.` : "Zeit abgelaufen. 0 Punkte.") +
      ` Supernova wäre gewesen: ${selten}`;
    const b = document.createElement("button");
    b.textContent = "Weiter";
    b.onclick = () => weiter();
    box.appendChild(b);
    $("schliessen").hidden = true;
  };

  const ticken = () => {
    const rest = Math.ceil((ende - Date.now()) / 1000);
    zeit.textContent = `⏱ ${Math.max(0, rest)} s`;
    if (rest <= 0) fertigMit(null);
  };
  uhr = setInterval(ticken, 200);
  ticken();

  formular.onsubmit = (e) => {
    e.preventDefault();
    const ergebnis = bewerten(r.listen, feld.value);
    if (ergebnis) fertigMit(ergebnis);
    else $("meldung").textContent = "Steht nicht auf meiner Liste. Probier etwas anderes!";
  };
}

const raumPunkte = () => stationen.reduce((n, s) => n + (s.punkte || 0), 0);
const offeneImRaum = () => stationen.length * FRAGEN_PRO_KONSOLE;
const raumZiel = () => offeneImRaum() * ZIEL_PRO_FRAGE;

// Alle Konsolen fertig, aber zu wenig Punkte: Raum wiederholen
function raumGescheitert() {
  $("frage").textContent = "Nicht genug Energie für die Tür!";
  $("code").textContent = `${raumPunkte()} von ${raumZiel()} benötigten Punkten`;
  $("meldung").textContent = "";
  $("antworten").innerHTML = "";
  $("schliessen").hidden = true;
  const b = document.createElement("button");
  b.textContent = "Raum neu starten";
  b.onclick = () => {
    punkte -= raumPunkte();
    maxPunkte -= offeneImRaum() * 100;
    $("fenster").hidden = true;
    $("schliessen").hidden = false;
    raumLaden();
  };
  $("antworten").appendChild(b);
  $("fenster").hidden = false;
}

function ergebnisText() {
  const anteil = punkte / maxPunkte;
  const rang = anteil >= 0.8 ? "Supernova" : anteil >= 0.6 ? "Planet" : anteil >= 0.45 ? "Komet" : "Meteor";
  return `Geschafft! Du bist entkommen!\n${punkte} von ${maxPunkte} Punkten. Dein Rang: ${rang}`;
}
