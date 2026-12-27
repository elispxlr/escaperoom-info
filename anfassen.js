// Rätsel zum Anfassen: Schaltung stecken und Automat durchklicken
function neu(tag, text = "", klasse = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = klasse;
  return el;
}

// ---------- Schaltung: y = G2( G1(a, b), N(c) ) ----------
function schaltungBauen(r, box, weiter) {
  const GATTER = { "&": (x, y) => x & y, "≥1": (x, y) => x | y };
  const NEGATION = { "─ direkt ─": x => x, "1○ NOT": x => 1 - x };
  const wahl = { g1: "&", n: "─ direkt ─", g2: "≥1" };
  const ein = { a: 0, b: 0, c: 0 };
  const rechne = (a, b, c) => GATTER[wahl.g2](GATTER[wahl.g1](a, b), NEGATION[wahl.n](c));

  const plan = neu("div", "", "schaltung");
  const lampe = neu("div", "", "lampe");
  const tabelle = neu("pre", "", "ablauf");
  const fertigKnopf = neu("button", "Weiter");
  fertigKnopf.onclick = weiter;

  function zeichnen() {
    let richtig = true;
    let text = "a b c | soll | ist\n";
    for (let i = 0; i < 8; i++) {
      const [a, b, c] = [(i >> 2) & 1, (i >> 1) & 1, i & 1];
      const soll = r.soll(a, b, c), ist = rechne(a, b, c);
      if (soll !== ist) richtig = false;
      text += `${a} ${b} ${c} |  ${soll}   |  ${ist} ${soll === ist ? "✓" : "✗"}\n`;
    }
    tabelle.textContent = text;
    const an = rechne(ein.a, ein.b, ein.c) === 1;
    lampe.textContent = an ? "💡 y = 1" : "y = 0";
    lampe.classList.toggle("an", an);
    fertigKnopf.hidden = !richtig;
  }

  // Ein Klick auf ein Bauteil wechselt zur nächsten Möglichkeit
  const bauteil = (stelle, auswahl, platz) => {
    const b = neu("button", wahl[stelle], "gatter");
    b.style.gridArea = platz;
    b.onclick = () => {
      const namen = Object.keys(auswahl);
      wahl[stelle] = namen[(namen.indexOf(wahl[stelle]) + 1) % namen.length];
      b.textContent = wahl[stelle];
      zeichnen();
    };
    plan.appendChild(b);
  };
  const schalter = (name, platz) => {
    const b = neu("button", `${name} = 0`);
    b.style.gridArea = platz;
    b.onclick = () => {
      ein[name] = 1 - ein[name];
      b.textContent = `${name} = ${ein[name]}`;
      zeichnen();
    };
    plan.appendChild(b);
  };

  schalter("a", "a"); schalter("b", "b"); schalter("c", "c");
  bauteil("g1", GATTER, "g1");
  bauteil("n", NEGATION, "n");
  bauteil("g2", GATTER, "g2");
  lampe.style.gridArea = "y";
  plan.appendChild(lampe);
  box.append(plan, tabelle, fertigKnopf);
  setTimeout(() => leitungen(plan)); // erst zeichnen, wenn alles seinen Platz hat
  zeichnen();
}

// Verbindungslinien: Reihenfolge der Teile ist a, b, c, g1, n, g2, Lampe
function leitungen(plan) {
  const teile = [...plan.children];
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "leitungen");
  [[0, 3, -12], [1, 3, 12], [2, 4, 0], [3, 5, -12], [4, 5, 12], [5, 6, 0]].forEach(([von, nach, versatz]) => {
    const v = teile[von], n = teile[nach];
    const x1 = v.offsetLeft + v.offsetWidth, y1 = v.offsetTop + v.offsetHeight / 2;
    const x2 = n.offsetLeft, y2 = n.offsetTop + n.offsetHeight / 2 + versatz;
    const linie = document.createElementNS(svg.namespaceURI, "path");
    linie.setAttribute("d", `M${x1} ${y1} H${(x1 + x2) / 2} V${y2} H${x2}`);
    svg.appendChild(linie);
  });
  plan.prepend(svg);
}

// ---------- Automat: Zeichen für Zeichen durchklicken ----------
function automatBauen(r, box, weiter) {
  let zustand = r.start, wort = "";
  const reihe = neu("div", "", "zustaende");
  const kreise = {};
  Object.keys(r.delta).forEach(q => {
    kreise[q] = neu("div", q, r.ende.includes(q) ? "zustand ende" : "zustand");
    reihe.appendChild(kreise[q]);
  });
  const anzeige = neu("p");
  const meldung = $("meldung");

  function zeichnen() {
    Object.entries(kreise).forEach(([q, el]) => el.classList.toggle("aktiv", q === zustand));
    anzeige.textContent = `Dein Wort: ${wort || "ε"}`;
  }

  box.append(reihe, anzeige);
  ["a", "b"].forEach(zeichen => {
    const b = neu("button", zeichen);
    b.onclick = () => {
      zustand = r.delta[zustand][zeichen];
      wort += zeichen;
      meldung.textContent = "";
      zeichnen();
    };
    box.appendChild(b);
  });

  const reset = neu("button", "Zurücksetzen");
  reset.onclick = () => { zustand = r.start; wort = ""; meldung.textContent = ""; zeichnen(); };
  const pruefen = neu("button", "Wort prüfen", "haupt");
  pruefen.onclick = () => {
    if (!r.ende.includes(zustand)) meldung.textContent = `Abgelehnt: ${zustand} ist kein Endzustand.`;
    else if (wort.length < r.laenge) meldung.textContent = `Akzeptiert, aber zu kurz. Mindestens ${r.laenge} Zeichen!`;
    else weiter();
  };
  box.append(reset, pruefen);
  zeichnen();
}
