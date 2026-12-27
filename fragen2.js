// Offene Fragen: Thema -> drei Fragen, je Antwortlisten für 10, 30, 60, 85 und 100 Punkte.
// "|" trennt Antworten, "=" trennt Schreibweisen derselben Antwort.
const FRAGEN = {
  "HTML": [["Nenne ein HTML-Tag.", "p|h1|a", "img|div|br", "ul|li|table|button", "ol|tr|td|form|input|head|body", "title|span|nav|header|footer|label"],
    ["Nenne ein HTML-Attribut.", "href|src", "class|id", "alt|style", "type|name|width|height", "value|action|method|placeholder|title"],
    ["Nenne ein Tag, das man für Tabellen oder Listen braucht.", "table|ul", "tr|li", "td|ol", "th", "caption|thead|tbody"]],
  "CSS": [["Nenne eine CSS-Eigenschaft.", "color", "background-color|font-size", "margin|padding|border|width|height", "font-family|text-align|background|display", "font-weight|position|border-radius"],
    ["Nenne einen Farbnamen, den CSS versteht.", "red=blue", "green|black|white", "yellow|orange", "pink|purple|gray=grey", "brown|cyan|magenta|gold|silver"],
    ["Wie kann man in CSS ein Element auswählen?", "Klasse=.klasse=Klassenselektor", "ID=#id=ID-Selektor", "Elementname=Tag=Element=Typselektor", "Stern=*=Universalselektor", "Pseudoklasse=hover=Nachfahrenselektor=Attributselektor"]],
  "PHP": [["Nenne einen PHP-Befehl.", "echo", "if|print", "for|while", "isset|else|include", "foreach|require|function|return"],
    ["Nenne eine vordefinierte PHP-Variable für Daten vom Browser oder Server.", "$_POST", "$_GET", "$_SESSION", "$_COOKIE", "$_SERVER|$_REQUEST|$_FILES"],
    ["Nenne einen Datentyp in PHP.", "String", "Integer=int", "Boolean=bool", "Float=double", "Array|Null|Object"]],
  "URL": [["Nenne einen Bestandteil einer URL.", "Domain", "Protokoll|Pfad", "Port|Top-Level-Domain=TLD", "Subdomain|Query-String=Query=Parameter", "Anker=Fragment|Dateiname"],
    ["Nenne ein Protokoll aus dem Internet.", "HTTP|HTTPS", "FTP", "TCP|IP", "SMTP", "POP3|IMAP|DNS"],
    ["Nenne eine Endung einer Domain.", ".de", ".com", ".org|.net", ".eu|.at|.ch", ".uk|.info|.fr|.gov|.edu"]],
  "Recht": [["Nenne ein Recht oder Gesetz rund ums Internet.", "Urheberrecht", "Datenschutz|Persönlichkeitsrecht", "Recht am eigenen Bild|DSGVO=Datenschutzgrundverordnung", "Markenrecht", "Jugendschutz=Jugendschutzgesetz|Impressumspflicht|Informationelle Selbstbestimmung"],
    ["Nenne etwas, das geschützt sein kann.", "Foto=Bild", "Musik=Lied|Video=Film", "Text|Name", "Logo|Marke", "Software=Programm|Design|Erfindung"],
    ["Was darfst du mit deinen gespeicherten Daten verlangen?", "Löschung=Löschen", "Auskunft", "Berichtigung=Korrektur", "Widerspruch|Widerruf", "Sperrung=Einschränkung|Datenübertragbarkeit=Übertragung"]],
  "Datenbanken": [["Nenne einen Begriff rund um Datenbanken.", "Tabelle|Daten", "SQL|Datensatz", "Primärschlüssel|Attribut", "Fremdschlüssel|Abfrage", "Redundanz|Relation|DBMS=Datenbankmanagementsystem"],
    ["Nenne einen SQL-Befehl oder ein SQL-Schlüsselwort.", "SELECT", "FROM|WHERE", "INSERT|DELETE", "UPDATE|CREATE", "ORDER BY|JOIN|DROP|GROUP BY"],
    ["Nenne einen Datentyp in einer Datenbank.", "INT=Integer", "VARCHAR", "TEXT|DATE", "BOOLEAN|CHAR", "FLOAT|DOUBLE|DECIMAL|DATETIME"]],
  "E/R-Diagramme": [["Nenne ein Element aus E/R-Diagrammen.", "Entität=Entitätstyp", "Attribut", "Beziehung=Beziehungstyp=Relation", "Kardinalität", "Primärschlüssel=Schlüsselattribut"],
    ["Nenne eine Kardinalität.", "1:n", "1:1", "n:m", "n:1", "m:n"],
    ["Nenne eine Form, die im E/R-Diagramm vorkommt.", "Rechteck", "Raute", "Ellipse", "Linie=Strich", "Oval=Kreis"]],
  "Zahlensysteme": [["Nenne ein Zahlensystem.", "Dezimalsystem=Dezimal", "Binärsystem=Binär=Dualsystem=Dual", "Hexadezimalsystem=Hexadezimal=Hexa", "Oktalsystem=Oktal", "Römische Zahlen=Römisch"],
    ["Nenne eine Ziffer, die es im Hexadezimalsystem gibt.", "A|F", "0|1", "B|C", "D|E", "2|3|4|5|6|7|8|9"],
    ["Nenne eine Zweierpotenz.", "2|4", "8|16", "32|64", "128|256", "512|1024|2048"]],
  "OOP Begriffe": [["Nenne einen Begriff der objektorientierten Programmierung.", "Klasse|Objekt", "Methode|Attribut", "Konstruktor", "Vererbung|Getter|Setter", "Instanz|Kapselung"],
    ["Was kann in einer Java-Klasse stehen?", "Attribut", "Methode", "Konstruktor", "Getter|Setter", "Variable|Kommentar"],
    ["Nenne ein Wort, das vor einem Attribut oder einer Methode stehen kann.", "public", "private", "void|static", "int|String", "boolean|double|protected|final"]],
  "Java-Syntax": [["Nenne ein Java-Schlüsselwort.", "public|class", "int|void", "if|else", "new|return|for", "while|boolean|private|static"],
    ["Nenne einen Datentyp in Java.", "int", "String", "boolean", "double", "char|float|long"],
    ["Nenne eine Schleife oder Verzweigung in Java.", "if", "for", "while", "else|else if", "switch|do while"]],
  "Digitaltechnik": [["Nenne ein Logikgatter.", "AND=UND", "OR=ODER", "NOT=NICHT", "NAND|NOR", "XOR|XNOR"],
    ["Nenne einen Begriff aus der Digitaltechnik.", "Gatter|Bit", "Wertetabelle", "Schaltung", "Schaltterm|DNF=Disjunktive Normalform", "Addierer=Halbaddierer=Volladdierer|Schaltsymbol"],
    ["Nenne ein Zeichen oder Symbol für ein Gatter.", "&", "≥1", "1", "∧|∨", "¬"]],
  "Von Neumann": [["Nenne einen Bestandteil eines Von-Neumann-Rechners.", "CPU=Prozessor", "Speicher", "Rechenwerk|Steuerwerk", "Bus=Bussystem|ALU", "Eingabewerk|Ausgabewerk=Ein-/Ausgabewerk"],
    ["Nenne einen Schritt des Von-Neumann-Zyklus.", "Fetch=Befehl holen=Holen", "Decode=Dekodieren", "Execute=Ausführen", "Operanden holen=Fetch Operands", "Zurückschreiben=Speichern=Write Back"],
    ["Nenne ein Ein- oder Ausgabegerät.", "Maus|Tastatur", "Bildschirm=Monitor", "Drucker|Lautsprecher", "Mikrofon|Kamera=Webcam", "Scanner|Touchscreen|Beamer"]],
  "Murmelrechner": [["Nenne einen Befehl des Murmelrechners.", "inc", "dec", "jmp", "tst", "hlt"],
    ["Nenne einen Begriff rund um Programme im Rechner.", "Befehl|Programm", "Register", "Speicher", "Sprung|Schleife", "Befehlszähler|Adresse|Akkumulator"],
    ["Was kann ein Programm mit einem Register machen?", "Erhöhen=inc", "Verringern=Erniedrigen=dec", "Testen=Prüfen=tst", "Lesen=Laden", "Speichern=Schreiben"]],
  "Zustandsautomaten": [["Nenne einen Bestandteil eines Automaten.", "Zustand", "Übergang", "Startzustand", "Endzustand", "Alphabet=Eingabealphabet|Übergangsfunktion"],
    ["Nenne ein Gerät aus dem Alltag, das wie ein Automat arbeitet.", "Ampel", "Getränkeautomat", "Aufzug", "Fahrkartenautomat|Waschmaschine", "Drehkreuz|Zahlenschloss|Lichtschalter"],
    ["Wie kann man einen Automaten darstellen?", "Zustandsdiagramm", "Zustandstabelle=Tabelle", "Diagramm=Graph", "Übergangsfunktion", "Ablaufprotokoll"]],
  "Grammatiken": [["Nenne eine Art von Automat oder Maschine.", "DEA", "NEA", "Turingmaschine", "Akzeptor", "Kellerautomat|Mealy-Automat|Moore-Automat"],
    ["Nenne einen Begriff zu Grammatiken.", "Wort|Sprache", "Regel=Produktion", "Alphabet|Terminal", "Nichtterminal=Variable", "Startsymbol|Ableitung"],
    ["Nenne einen Buchstaben oder ein Wort rund um Turingmaschinen.", "Band", "Kopf=Lesekopf=Schreibkopf", "Zustand", "Alphabet|Feld=Zelle", "Blank=Leerzeichen"]]
};
FRAGEN["Grammatiken"][2][0] = "Nenne etwas, das zu einer Turingmaschine gehört.";

const FRAGEN_PRO_KONSOLE = 2; // offene Fragen, dazu kommen alle Rätsel aus raetsel.js

THEMEN.forEach(t => {
  t.vorrat = FRAGEN[t.name].map(([frage, ...listen]) => ({ typ: "offen", frage, listen, code: "" }));
});

// Konsole zusammenstellen: offene Fragen, Wissensfragen, dann der Endgegner
function frageZiehen(t) {
  const offen = [...t.vorrat].sort(() => Math.random() - 0.5).slice(0, FRAGEN_PRO_KONSOLE);
  t.raetsel = [...offen, ...t.wissen, ...t.boss];
}
