// Verschönerte Startseite
const KARTEN = [
  ["11. Klasse", "🌐 Web, Daten, Zahlen", () => klassenseite(11)],
  ["12. Klasse", "☕ Java, E/R, Gatter", () => klassenseite(12)],
  ["13. Klasse", "🤖 Rechner und Automaten", () => klassenseite(13)],
  ["Abitur", "🚀 Alles auf einmal", abiturseite]
];

startseite = () => {
  seite("Wähle deine Mission");

  const figur = $("figur").cloneNode(true);
  figur.id = "vorschau";
  figur.removeAttribute("style");
  figur.className = "figur schwebt";
  $("auswahl").prepend(figur);
  avatarAnwenden(figur);

  const gitter = element("div", "");
  gitter.className = "karten";
  KARTEN.forEach(([titel, text, aktion]) => {
    const b = knopf("", aktion, gitter);
    element("strong", titel, b);
    element("span", text, b);
  });
  knopf("🎨 Avatar ändern", avatarseite);
};
startseite();
