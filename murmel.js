// Murmelrechner: führt ein selbst geschriebenes Programm aus.
// Befehle: inc r1, dec r1, tst r1, jmp 3, hlt   (eine Zeile = ein Befehl)

function murmelLauf(text, start) {
  const zeilen = text.toLowerCase().split("\n")
    .map(z => z.replace(/^\s*\d+\s*:/, "").trim()) // "1:" am Anfang ist erlaubt
    .filter(z => z !== "");

  // Erst alle Zeilen prüfen
  const programm = zeilen.map((z, i) => {
    const m = z.match(/^(inc|dec|tst)\s+(r\d)$|^(jmp)\s+(\d+)$|^(hlt)$/);
    if (!m) throw new Error(`Zeile ${i + 1} verstehe ich nicht: "${z}"`);
    return { befehl: m[1] || m[3] || m[5], ziel: m[2] || Number(m[4]) };
  });

  const r = { ...start };
  const protokoll = [];
  let pc = 1; // Befehlszähler

  for (let schritt = 0; schritt < 1000; schritt++) {
    const b = programm[pc - 1];
    if (!b) throw new Error(`Bei Zeile ${pc} steht kein Befehl. Fehlt ein hlt?`);
    const nr = pc;
    pc++;
    if (b.befehl === "inc") r[b.ziel] = (r[b.ziel] || 0) + 1;
    if (b.befehl === "dec") r[b.ziel] = Math.max(0, (r[b.ziel] || 0) - 1);
    if (b.befehl === "tst" && !r[b.ziel]) pc++; // nächsten Befehl überspringen
    if (b.befehl === "jmp") pc = b.ziel;
    protokoll.push(`${nr}: ${b.befehl} ${b.ziel ?? ""}`.padEnd(14) +
      Object.entries(r).map(([name, wert]) => `${name}=${wert}`).join("  "));
    if (b.befehl === "hlt") return { register: r, protokoll };
  }
  throw new Error("Nach 1000 Schritten kein Ende. Endlosschleife?");
}

// Testet das Programm mit mehreren Startwerten, damit man nicht schummeln kann
function murmelPruefen(text, raetsel) {
  let protokoll = [];
  for (const test of raetsel.tests) {
    const lauf = murmelLauf(text, test.start);
    if (!protokoll.length) protokoll = lauf.protokoll;
    for (const [name, soll] of Object.entries(test.ziel)) {
      const ist = lauf.register[name] || 0;
      if (ist !== soll) {
        return { ok: false, protokoll: lauf.protokoll,
          text: `Bei r1=${test.start.r1} sollte ${name}=${soll} sein, ist aber ${ist}.` };
      }
    }
  }
  return { ok: true, protokoll, text: "Dein Programm funktioniert!" };
}
