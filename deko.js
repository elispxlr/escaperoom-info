// Einrichtung der Räume (gezeichnet als SVG, nur Deko: man kann durchlaufen)
const RAUMFARBEN = { "Web und Internet": "#3498db", "Daten": "#2ecc71", "Programmierung": "#9b59b6",
  "Technische Informatik": "#e67e22", "Theoretische Informatik": "#e84393" };

// Wo die Konsolen stehen, je nach Anzahl (so wirken kleine Räume nicht schief)
function plaetze(anzahl) {
  if (anzahl === 1) return [[333, 320]];
  if (anzahl === 2) return [[80, 190], [586, 190]];
  if (anzahl === 3) return [[80, 120], [586, 120], [333, 340]];
  return [[60, 100], [606, 100], [60, 340], [606, 340], [333, 340], [333, 110]];
}

const kiste = (x, y) => `<g transform="translate(${x} ${y})"><rect width="44" height="40" rx="5" fill="#b9813f"/>
  <path d="M4 4L40 36M40 4L4 36" fill="none"/></g>`;
const fass = (x, y, farbe) => `<g transform="translate(${x} ${y})"><rect width="32" height="46" rx="10" fill="${farbe}"/>
  <path d="M0 15H32M0 31H32" fill="none"/></g>`;
const pflanze = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="6" cy="6" rx="9" ry="17" transform="rotate(-35 6 6)" fill="#27ae60"/>
  <ellipse cx="28" cy="6" rx="9" ry="17" transform="rotate(35 28 6)" fill="#27ae60"/><ellipse cx="17" cy="0" rx="9" ry="20" fill="#2ecc71"/>
  <path d="M2 14H32L27 40H7Z" fill="#c0704a"/></g>`;
const server = (x, y) => `<g transform="translate(${x} ${y})"><rect width="44" height="74" rx="6" fill="#2d3650"/>
  ${[10, 26, 42, 58].map((h, i) => `<rect x="7" y="${h}" width="30" height="9" fill="#151a2b" stroke-width="2"/>
  <circle class="led" style="animation-delay:${i * 0.3}s" cx="31" cy="${h + 4.5}" r="3" fill="#5dff8b" stroke="none"/>`).join("")}</g>`;
const tisch = (x, y, farbe) => `<g transform="translate(${x} ${y})"><rect width="96" height="44" rx="10" fill="#c8d0dc"/>
  <rect x="12" y="8" width="34" height="24" rx="3" fill="${farbe}"/><circle cx="70" cy="22" r="10" fill="#fff"/></g>`;

function dekorieren(gebiet) {
  const farbe = RAUMFARBEN[gebiet] || "#3498db";
  $("deko").innerHTML = `<svg viewBox="0 0 776 476" width="776" height="476" stroke="black" stroke-width="4" stroke-linejoin="round">
    <rect x="-4" y="-4" width="784" height="70" fill="#59647f"/>
    <path d="M0 76H776" stroke="${farbe}" stroke-width="12" fill="none"/>
    <path d="M0 24H180M596 24H776M0 42H180M596 42H776" stroke="#9aa6bd" stroke-width="8" fill="none"/>
    <rect x="300" y="62" width="176" height="24" fill="#f1c40f"/>
    <path d="M308 86l18 -24M338 86l18 -24M368 86l18 -24M398 86l18 -24M428 86l18 -24M452 86l18 -24" stroke-width="7"/>
    ${[222, 554].map(x => `<circle cx="${x}" cy="34" r="25" fill="#0b0d1a" stroke-width="6"/>
      <path d="M${x - 9} 26h2M${x + 8} 32h2M${x - 2} 44h2" stroke="white"/>`).join("")}
    <ellipse cx="388" cy="262" rx="150" ry="88" fill="${farbe}" fill-opacity="0.3" stroke="${farbe}" stroke-width="6"/>
    <text x="388" y="270" text-anchor="middle" font-size="22" font-weight="bold" fill="white" fill-opacity="0.8" stroke="none">${gebiet.toUpperCase()}</text>
    ${server(8, 96)}${server(724, 96)}
    ${kiste(16, 232)}${kiste(30, 272)}${kiste(72, 250)}
    ${fass(716, 236, farbe)}${fass(680, 266, "#e74c3c")}
    ${tisch(190, 396, farbe)}${tisch(490, 396, farbe)}
    ${pflanze(14, 420)}${pflanze(728, 420)}
  </svg>`;
}

const deko = document.createElement("div");
deko.id = "deko";
document.getElementById("raum").prepend(deko);
