// Alle Rätsel. Neue Rätsel einfach in die passende Liste schreiben.
// Auswahlfrage: antworten + richtig (Nummer der richtigen Antwort, ab 0 gezählt)
// Eingabefrage: loesung (der Text, den man eintippen muss)
const F = (frage, antworten, richtig, code = "") => ({ frage, antworten, richtig, code });
const E = (frage, loesung, code = "") => ({ frage, loesung, code });
// T(Klasse, Themenfeld, Name, Rätsel ...)
const T = (klasse, gebiet, name, ...raetsel) => ({ klasse, gebiet, name, raetsel });

const THEMEN = [
  T(11, "Web und Internet", "HTML",
    F("Welches Tag erzeugt einen Link?", ["<link>", "<a>", "<href>"], 1),
    E("Welches Attribut fehlt, damit das Bild geladen wird?", "src", '<img ___="roboter.png">')),
  T(11, "Web und Internet", "CSS",
    F("Welcher Selektor trifft alle Elemente mit class=\"box\"?", ["#box", "box", ".box"], 2),
    F("CSS-Baum: Welche Farbe hat der Text im <p>?", ["rot", "schwarz", "blau"], 0,
      "body { color: red; }\n\n<body>\n  <div><p>Hallo</p></div>\n</body>")),
  T(11, "Web und Internet", "PHP",
    F("Was gibt dieser Code aus?", ["34", "7", "Fehler"], 1, '<?php\n$a = 3;\n$b = "4";\necho $a + $b;'),
    F("Womit liest man ein per POST gesendetes Formularfeld?", ["$_GET", "$_FORM", "$_POST"], 2)),
  T(11, "Web und Internet", "URL",
    F("Was ist in dieser URL der Query-String?", ["www.schule.de", "klasse=13", "/info/index.php"], 1,
      "https://www.schule.de:443/info/index.php?klasse=13"),
    E("Welcher Port wird hier benutzt?", "443", "https://www.schule.de:443/info/index.php?klasse=13")),
  T(11, "Web und Internet", "Recht",
    F("Wann entsteht das Urheberrecht an einem Foto?", ["Nach der Anmeldung beim Amt", "Automatisch beim Erstellen", "Erst mit dem © Zeichen"], 1),
    F("Du willst ein Foto einer Mitschülerin posten. Was brauchst du grundsätzlich?", ["Ihre Einwilligung", "Nichts, wenn du es gemacht hast", "Ein Markenrecht"], 0)),

  T(11, "Daten", "Datenbanken",
    F("Was macht ein Primärschlüssel?", ["Er verschlüsselt die Tabelle", "Er identifiziert jeden Datensatz eindeutig", "Er sortiert die Spalten"], 1),
    F("Wie nennt man es, wenn dieselbe Information mehrfach gespeichert ist?", ["Redundanz", "Relation", "Attribut"], 0)),
  T(12, "Daten", "E/R-Diagramme",
    F("Welche Form stellt eine Beziehung dar?", ["Rechteck", "Ellipse", "Raute"], 2),
    F("Schüler belegen mehrere Kurse, Kurse haben mehrere Schüler. Kardinalität?", ["1:1", "1:n", "n:m"], 2)),
  T(11, "Daten", "Zahlensysteme",
    E("Wandle in eine Dezimalzahl um.", "45", "101101 (binär)"),
    E("Wandle in eine Dezimalzahl um.", "47", "2F (hexadezimal)"),
    E("Wandle in eine Hexadezimalzahl um.", "C8", "200 (dezimal)")),

  T(12, "Programmierung", "OOP Begriffe",
    F("Was ist ein Objekt?", ["Eine konkrete Instanz einer Klasse", "Der Bauplan für Klassen", "Ein Datentyp für Zahlen"], 0),
    F("Welche Methode ist ein Getter?", ["void setName(String n)", "String getName()", "public Person()"], 1)),
  T(12, "Programmierung", "Java-Syntax",
    F("Welcher Datentyp speichert wahr oder falsch?", ["int", "String", "boolean"], 2),
    E("Was wird ausgegeben?", "klein", 'int x = 5;\nif (x > 10) {\n  System.out.println("gross");\n} else {\n  System.out.println("klein");\n}')),

  T(12, "Technische Informatik", "Digitaltechnik",
    F("Wann liefert ein AND-Gatter eine 1?", ["Wenn mindestens ein Eingang 1 ist", "Wenn beide Eingänge 1 sind", "Wenn beide Eingänge 0 sind"], 1),
    F("Welche DNF gehört zu dieser Wertetabelle?", ["(¬a ∧ b) ∨ (a ∧ ¬b)", "(a ∧ b) ∨ (¬a ∧ ¬b)", "(a ∨ b) ∧ (¬a ∨ ¬b)"], 0,
      "a b | y\n0 0 | 0\n0 1 | 1\n1 0 | 1\n1 1 | 0"),
    E("Rechne binär. Ergebnis auch binär eingeben.", "10001", "1011 + 0110"),
    { typ: "schaltung",
      frage: "Stecke die Schaltung so zusammen, dass y = (a ∨ b) ∧ ¬c gilt.",
      code: "Klick auf die weißen Bauteile, um sie zu wechseln.",
      soll: (a, b, c) => (a | b) & (1 - c) }),
  T(13, "Technische Informatik", "Von Neumann",
    F("Was ist typisch für einen Von-Neumann-Rechner?", ["Getrennte Speicher für Programm und Daten", "Ein gemeinsamer Speicher für Programm und Daten", "Er hat kein Steuerwerk"], 1),
    F("Was passiert im Zyklus direkt nach dem Holen des Befehls (Fetch)?", ["Ausführen", "Dekodieren", "Ergebnis speichern"], 1)),
  T(13, "Technische Informatik", "Murmelrechner",
    E("Am Start gilt r1 = 2 und r2 = 3. Was steht am Ende in r2?\n(tst überspringt den nächsten Befehl, wenn das Register 0 ist)", "5",
      "1: tst r1\n2: jmp 4\n3: hlt\n4: dec r1\n5: inc r2\n6: jmp 1"),
    { typ: "murmel",
      frage: "Schreib ein Programm: Am Ende soll r2 doppelt so groß wie r1 sein. r2 startet bei 0.",
      code: "Befehle: inc r1 | dec r1 | tst r1 | jmp 3 | hlt\n(tst überspringt den nächsten Befehl, wenn das Register 0 ist)",
      tests: [
        { start: { r1: 3, r2: 0 }, ziel: { r2: 6 } },
        { start: { r1: 0, r2: 0 }, ziel: { r2: 0 } },
        { start: { r1: 5, r2: 0 }, ziel: { r2: 10 } }
      ] }),

  T(13, "Theoretische Informatik", "Zustandsautomaten",
    F("Start q0, Endzustand q1. Welches Wort wird akzeptiert?", ["aa", "bab", "bbb"], 1,
      "q0 --a--> q1\nq0 --b--> q0\nq1 --a--> q0\nq1 --b--> q1"),
    E("Ablaufprotokoll: In welchem Zustand endet das Wort abba (Start q0)?", "q0",
      "Zustand | a  | b\n  q0    | q1 | q0\n  q1    | q0 | q1"),
    { typ: "automat",
      frage: "Knack das Schloss: Gib ein Wort mit mindestens 5 Zeichen ein, das der Automat akzeptiert.",
      code: "Zustand | a  | b\n  q0    | q1 | q0\n  q1    | q1 | q2\n  q2    | q0 | q2\nStart: q0, Endzustand: q2",
      start: "q0", ende: ["q2"], laenge: 5,
      delta: { q0: { a: "q1", b: "q0" }, q1: { a: "q1", b: "q2" }, q2: { a: "q0", b: "q2" } } }),
  T(13, "Theoretische Informatik", "Grammatiken",
    F("Was unterscheidet einen NEA von einem DEA?", ["Er darf mehrere Folgezustände für dasselbe Zeichen haben", "Er hat unendlich viele Zustände", "Er hat keinen Startzustand"], 0),
    F("Welche Sprache erzeugt diese Grammatik (n ≥ 1)?", ["(ab)ⁿ", "aⁿbⁿ", "aⁿbᵐ"], 1, "S -> aSb | ab"),
    F("Was hat eine Turingmaschine, was ein endlicher Automat nicht hat?", ["Zustände", "Ein Eingabealphabet", "Ein beschreibbares, unbegrenztes Band"], 2))
];
