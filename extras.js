// Story, Ergebnisseite, Bestzeit und Töne
let startZeit = 0, missionName = "";

// ---------- Rekorde pro Level ----------
const schluessel = (raeume) => raeume.map(r => r.name + ":" + r.themen.map(t => t.name).join()).join(";");
const alsZeit = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} min`;
const lesen = (name) => { try { return Number(localStorage.getItem(name)) || 0; } catch (e) { return 0; } };

function missionsKnopf(text, raeume, eltern) {
  const b = knopf(text, () => starten(raeume), eltern);
  const punkteRekord = lesen("punkte " + schluessel(raeume));
  const zeitRekord = lesen("bestzeit " + schluessel(raeume));
  element("span", zeitRekord ? `🏆 ${punkteRekord} P · ⏱ ${alsZeit(zeitRekord)}` : "noch nicht geschafft", b).className = "rekord";
  return b;
}

// ---------- Story vor dem Start ----------
const spielStarten = starten;
starten = (raeume) => {
  seite("Alarm auf der Info-Station!");
  element("p", "Ein Virus hat den Bordcomputer übernommen und alle Türen verriegelt. " +
    "Nur dein Informatikwissen kann die Konsolen wieder aktivieren. Je seltener deine Antworten, " +
    "desto mehr Energie bekommt die Tür. Schaffst du es bis zur Rettungskapsel?").className = "block";
  knopf("Mission starten", () => {
    missionName = schluessel(raeume);
    startZeit = Date.now();
    spielStarten(raeume);
  }).className = "haupt";
  knopf("Zurück", startseite);
};

// ---------- Ergebnisseite ----------
function endbildschirm() {
  const sekunden = Math.round((Date.now() - startZeit) / 1000);
  let alt = null;
  try {
    alt = Number(localStorage.getItem("bestzeit " + missionName)) || null;
    if (!alt || sekunden < alt) localStorage.setItem("bestzeit " + missionName, Math.max(1, sekunden));
    if (punkte > lesen("punkte " + missionName)) localStorage.setItem("punkte " + missionName, punkte);
  } catch (e) {}

  seite("🚀 Du bist entkommen!");
  const block = element("div", "");
  block.className = "block";
  ergebnisText().split("\n").slice(1).forEach(zeile => element("h3", zeile, block));
  element("p", `Deine Zeit: ${alsZeit(sekunden)}`, block);
  element("p", !alt ? "Erste Bestzeit gespeichert!" : sekunden < alt ? "Neue Bestzeit!" : `Bestzeit: ${alsZeit(alt)}`, block);
  knopf("Zum Hauptmenü", startseite).className = "haupt";
}

// ---------- Töne (ohne Audiodateien) ----------
let audio = null, tonAn = true;
function ton(...frequenzen) {
  if (!tonAn) return;
  audio = audio || new AudioContext();
  frequenzen.forEach((f, i) => {
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.12;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + 0.15);
  });
}

new MutationObserver(() => {
  const text = $("meldung").textContent;
  if (/\+\d+ Punkte|funktioniert/.test(text)) ton(523, 784);
  else if (/falsch|nicht auf|abgelaufen|Abgelehnt|zu kurz|sollte/.test(text)) ton(200, 150);
}).observe($("meldung"), { childList: true });

let tuerWarOffen = false;
new MutationObserver(() => {
  const offen = $("tuer").classList.contains("offen");
  if (offen && !tuerWarOffen) ton(392, 523, 659, 784);
  tuerWarOffen = offen;
}).observe($("tuer"), { attributes: true });

const tonKnopf = knopf("🔊 Ton an", () => {
  tonAn = !tonAn;
  tonKnopf.textContent = tonAn ? "🔊 Ton an" : "🔇 Ton aus";
}, document.body);
