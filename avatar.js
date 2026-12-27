// Avatar: Farbe und Kopfschmuck wählen
const FARBEN = { Orange: "#ff8c1a", Rot: "#e74c3c", Blau: "#3498db", Grün: "#2ecc71", Pink: "#ff6fb5", Lila: "#9b59b6", Gelb: "#f4d03f", Weiß: "#ecf0f1" };
const SCHMUCK = { antenne: "Antenne", krone: "Krone", muetze: "Mütze", schleife: "Schleife", ohne: "Nichts" };

let avatar = { farbe: "#ff8c1a", schmuck: "antenne" };
try { // gespeicherten Avatar laden
  avatar = { ...avatar, ...JSON.parse(localStorage.getItem("avatar")) };
} catch (e) {}

function avatarAnwenden(figur) {
  figur.style.setProperty("--farbe", avatar.farbe);
  figur.querySelector(".antenne").className = "antenne " + avatar.schmuck;
}

function avatarseite() {
  seite("Dein Avatar");

  const vorschau = $("figur").cloneNode(true);
  vorschau.id = "vorschau";
  vorschau.classList.remove("laeuft", "links", "rechts");
  vorschau.removeAttribute("style");
  vorschau.classList.add("figur");
  $("auswahl").appendChild(vorschau);
  avatarAnwenden(vorschau);

  const aendern = (teil) => {
    Object.assign(avatar, teil);
    try { localStorage.setItem("avatar", JSON.stringify(avatar)); } catch (e) {}
    avatarAnwenden(vorschau);
    avatarAnwenden($("figur"));
  };

  element("h3", "Farbe");
  Object.entries(FARBEN).forEach(([name, wert]) => {
    const b = knopf("", () => aendern({ farbe: wert }));
    b.className = "farbe";
    b.style.background = wert;
    b.title = name;
    b.setAttribute("aria-label", name);
  });

  element("h3", "Kopfschmuck");
  Object.entries(SCHMUCK).forEach(([wert, name]) => knopf(name, () => aendern({ schmuck: wert })));

  element("br", "");
  knopf("Fertig", startseite).className = "haupt";
}
