/* ==========================================================================
   La Ruta del Procés Tecnològic — script.js
   Tecnologia 1r ESO · Interactivitat: fitxes de fase + 3 qüestionaris
   ========================================================================== */

/* ---------- 1. Fitxes de fase (Inici) ---------- */
const explicacionsFase = {
  necessitat: "En la fase de DETECCIÓ DE LA NECESSITAT identifiquem un problema " +
    "o una necessitat i definim l'objectiu del projecte: què hem de resoldre i " +
    "quines condicions inicials ha de complir la solució (pressupost, temps, materials...).",
  idea: "En la fase d'IDEA I RECERCA busquem informació sobre com s'han resolt " +
    "problemes semblants, fem una pluja d'idees sense descartar-ne cap d'entrada " +
    "i, finalment, triem la que compleix millor les condicions inicials. És la fase més creativa.",
  disseny: "En la fase de DISSENY donem forma a la idea escollida: fem esbossos, " +
    "croquis o plànols, i decidim materials, mides i detalls tècnics. També planifiquem " +
    "la producció: quines tasques cal fer, amb quins mitjans i en quin calendari.",
  construccio: "En la fase de CONSTRUCCIÓ posem en pràctica el pla de treball: " +
    "tallem, muntem i acabem l'objecte, respectant sempre les normes d'ús i seguretat " +
    "de les eines i controlant la qualitat i els terminis.",
  avaluacio: "En la fase d'AVALUACIÓ comprovem si el resultat satisfà la necessitat " +
    "plantejada a l'inici. Si no és així, tornem a dissenyar i construir (redisseny)."
};

function mostrarInfo(fase) {
  const text = explicacionsFase[fase];
  const box = document.getElementById("infoFase");
  box.textContent = text;
  box.classList.add("visible");
  document.querySelectorAll(".fase-card").forEach(c => c.classList.remove("activa"));
  document.getElementById("card-" + fase).classList.add("activa");
}

/* ==========================================================================
   2. ACTIVITAT 1 — Associar 15 descripcions amb la fase corresponent
   ========================================================================== */
const activitat1 = [
  { text: "Detectem que als companys els costa transportar els llibres i comencem a buscar-hi una solució.", fase: "necessitat" },
  { text: "Definim clarament l'objectiu del projecte i les condicions inicials que ha de complir l'objecte.", fase: "necessitat" },
  { text: "Identifiquem un problema al pati: no hi ha cap lloc a l'ombra on quedar-se.", fase: "necessitat" },
  { text: "Fem una pluja d'idees sense descartar cap opció, per poc adequada que sembli d'entrada.", fase: "idea" },
  { text: "Busquem a internet i en revistes com s'han resolt problemes semblants abans.", fase: "idea" },
  { text: "Escoltem totes les propostes i triem la que compleix millor les condicions inicials.", fase: "idea" },
  { text: "Fem un croquis amb les mides i els materials que farem servir.", fase: "disseny" },
  { text: "Decidim quines tasques farà cadascú, amb quins mitjans i en quin calendari.", fase: "disseny" },
  { text: "Donem forma definitiva a la idea escollida abans de començar a construir res.", fase: "disseny" },
  { text: "Comencem a tallar i muntar les peces seguint el pla de treball previst.", fase: "construccio" },
  { text: "Respectem les normes de seguretat mentre fem servir la serra i el trepant.", fase: "construccio" },
  { text: "Es controla la qualitat dels treballs i el compliment dels terminis mentre es fabrica l'objecte.", fase: "construccio" },
  { text: "Comprovem si l'objecte construït fa allò que havíem previst inicialment.", fase: "avaluacio" },
  { text: "Com que el resultat no satisfà la necessitat, tornem a dissenyar una part de l'objecte.", fase: "avaluacio" },
  { text: "Valorem si el procés seguit i el resultat final han estat satisfactoris.", fase: "avaluacio" }
];

const nomsFase = {
  necessitat: "Detecció de la necessitat",
  idea: "Idea i recerca",
  disseny: "Disseny i planificació",
  construccio: "Construcció",
  avaluacio: "Avaluació"
};

let at1Index = 0, at1Score = 0;

function iniciarActivitat1() {
  at1Index = 0; at1Score = 0;
  document.getElementById("at1-final").classList.remove("visible");
  document.getElementById("at1-quiz").classList.remove("oculta");
  renderActivitat1();
}

function renderActivitat1() {
  const item = activitat1[at1Index];
  document.getElementById("at1-progres").textContent = `Pregunta ${at1Index + 1} de ${activitat1.length}`;
  document.getElementById("at1-text").textContent = item.text;
  document.getElementById("at1-feedback").textContent = "";
  document.getElementById("at1-feedback").className = "feedback";

  const optsBox = document.getElementById("at1-opcions");
  optsBox.innerHTML = "";
  Object.keys(nomsFase).forEach(faseId => {
    const btn = document.createElement("button");
    btn.className = "opcio-btn";
    btn.textContent = nomsFase[faseId];
    btn.onclick = () => respondreActivitat1(faseId, btn);
    optsBox.appendChild(btn);
  });
}

function respondreActivitat1(faseTriada, btn) {
  const item = activitat1[at1Index];
  const correcta = faseTriada === item.fase;
  document.querySelectorAll("#at1-opcions .opcio-btn").forEach(b => b.disabled = true);
  const feedback = document.getElementById("at1-feedback");

  if (correcta) {
    at1Score++;
    btn.classList.add("correcte");
    feedback.textContent = "Correcte! Aquesta acció pertany a la fase: " + nomsFase[item.fase] + ".";
    feedback.classList.add("ok");
  } else {
    btn.classList.add("incorrecte");
    feedback.textContent = "No exactament. La resposta correcta és: " + nomsFase[item.fase] + ".";
    feedback.classList.add("error");
  }

  setTimeout(() => {
    at1Index++;
    if (at1Index < activitat1.length) {
      renderActivitat1();
    } else {
      finalActivitat1();
    }
  }, 1400);
}

function finalActivitat1() {
  document.getElementById("at1-quiz").classList.add("oculta");
  const finalBox = document.getElementById("at1-final");
  finalBox.classList.add("visible");
  const pct = Math.round((at1Score / activitat1.length) * 100);
  let missatge;
  if (pct >= 80) missatge = "Excel·lent! Domines molt bé les fases del procés tecnològic.";
  else if (pct >= 50) missatge = "Bona feina. Repassa les fases que t'han costat més.";
  else missatge = "Val la pena repassar l'esquema de les 5 fases a l'inici de la pàgina.";
  finalBox.innerHTML = `<p class="resultat-nombre">${at1Score} / ${activitat1.length} encerts (${pct}%)</p><p>${missatge}</p>
    <button class="btn-reiniciar" onclick="iniciarActivitat1()">Tornar a intentar-ho</button>`;
}

/* ==========================================================================
   3. ACTIVITAT 2 — Test de 30 preguntes (4 opcions, avanç automàtic)
   ========================================================================== */
const activitat2 = [
  { q: "Com s'anomena el mètode de treball propi de la tecnologia?", opts: ["Mètode científic", "Procés tecnològic", "Procés artesanal", "Pla de negoci"], correct: 1 },
  { q: "Quina és la primera fase del procés tecnològic?", opts: ["Construcció", "Avaluació", "Detecció de la necessitat", "Disseny"], correct: 2 },
  { q: "Com es diu la fase en què busquem informació i generem idees?", opts: ["Idea i recerca", "Memòria tècnica", "Oficina tècnica", "Planificació de la producció"], correct: 0 },
  { q: "Què fem servir per donar forma a la idea escollida?", opts: ["Un pressupost", "Esbossos, croquis i plànols", "Un qüestionari", "Un contracte"], correct: 1 },
  { q: "En quina fase s'elabora el \"pla de treball\"?", opts: ["Detecció de necessitats", "Disseny i planificació", "Avaluació", "Idea"], correct: 1 },
  { q: "Què es controla durant la fase de construcció?", opts: ["El preu de venda final", "La qualitat dels treballs i el compliment dels temps", "La quantitat d'idees generades", "El nombre d'enquestes"], correct: 1 },
  { q: "Què comprovem a la fase d'avaluació?", opts: ["Si l'objecte respon a la necessitat plantejada inicialment", "Si el pressupost inicial era correcte", "Quantes persones han participat", "El nom de l'empresa"], correct: 0 },
  { q: "Si el resultat no satisfà la necessitat, què cal fer?", opts: ["Abandonar el projecte", "Tornar a dissenyar i construir (redisseny)", "Canviar de necessitat", "Res, es dona per bo"], correct: 1 },
  { q: "Com s'anomena el conjunt de documents que defineixen un nou objecte i com es pot arribar a realitzar?", opts: ["Memòria tècnica", "Projecte tècnic", "Manual d'usuari", "Catàleg"], correct: 1 },
  { q: "Quin document escrit descriu detalladament el procés tecnològic seguit?", opts: ["La memòria tècnica", "El pressupost", "El diari de classe", "El manual de seguretat"], correct: 0 },
  { q: "Quin apartat inclou el títol del projecte i les dades de l'autor/a?", opts: ["Índex", "Portada", "Annexos", "Bibliografia"], correct: 1 },
  { q: "On es documenten les fonts consultades i la informació rellevant?", opts: ["A la recerca d'informació", "A l'avaluació", "A la portada", "Al pressupost"], correct: 0 },
  { q: "Quin apartat de la memòria recull els croquis i plànols del disseny?", opts: ["Esquemes i plànols", "Bibliografia", "Introducció", "Annexos"], correct: 0 },
  { q: "Quin apartat detalla els recursos materials i el seu cost?", opts: ["Pressupost", "Índex", "Portada", "Planificació"], correct: 0 },
  { q: "Quina àrea de l'empresa s'ocupa de dissenyar plànols i planificar la fabricació?", opts: ["L'oficina tècnica", "El departament comercial", "Recursos humans", "L'atenció al client"], correct: 0 },
  { q: "Què és la tècnica?", opts: ["El conjunt de coneixements que ens permet saber fer coses", "L'estudi de l'entorn per adquirir coneixements", "La venda de productes", "Un tipus de material"], correct: 0 },
  { q: "Què és la ciència?", opts: ["El conjunt de coneixements que ens permet comprendre els fenòmens del nostre voltant", "El conjunt de coneixements que ens permet saber fer coses", "Un document del projecte tècnic", "Una eina de taller"], correct: 0 },
  { q: "La tecnologia és la unió de...", opts: ["Art i comerç", "Coneixements tècnics i científics per construir objectes", "Idees i diners", "Necessitats i publicitat"], correct: 1 },
  { q: "Com s'anomenen les persones coneixedores de la tecnologia?", opts: ["Científics", "Tècnics", "Enginyers i enginyeres", "Artesans"], correct: 2 },
  { q: "Un producte tecnològic és...", opts: ["Només un objecte modern d'última generació", "Un objecte dissenyat i fabricat per satisfer una necessitat", "Un document escrit", "Una màquina-eina"], correct: 1 },
  { q: "Quin tipus de necessitats s'han de satisfer per sobreviure?", opts: ["Necessitats secundàries", "Necessitats bàsiques", "Necessitats de lleure", "Necessitats artístiques"], correct: 1 },
  { q: "L'artesania es caracteritza per...", opts: ["Produir objectes idèntics en grans quantitats", "Produir objectes únics en petits tallers", "Utilitzar sempre robots", "No necessitar cap eina"], correct: 1 },
  { q: "La indústria es caracteritza per...", opts: ["La producció en massa de productes idèntics", "La feina d'un sol artesà", "No usar màquines", "Ser anterior a la prehistòria"], correct: 0 },
  { q: "Un dels principis d'evolució dels productes tecnològics és...", opts: ["Mantenir sempre el mateix disseny", "Substituir materials tradicionals per nous", "Eliminar totes les mesures de seguretat", "Reduir sempre la qualitat"], correct: 1 },
  { q: "Per què és important el reciclatge i la reutilització en tecnologia?", opts: ["Per reduir el consum de recursos naturals", "Per augmentar la contaminació", "Per encarir els productes", "No té relació amb la tecnologia"], correct: 0 },
  { q: "Quina és la fase \"més creativa\" del procés tecnològic?", opts: ["Construcció", "Idea (investigació i recerca)", "Avaluació", "Detecció de necessitats"], correct: 1 },
  { q: "Què cal fer abans de descartar una idea durant la pluja d'idees?", opts: ["Res, es descarta directament si sembla poc adequada", "Escoltar-la igualment: no es pot descartar cap idea d'entrada", "Votar-la en secret", "Preguntar només al professorat"], correct: 1 },
  { q: "Quines normes cal respectar sempre durant la fase de construcció?", opts: ["Les normes d'ús i seguretat de les eines i màquines", "Les normes d'ortografia", "Les normes de trànsit", "No n'hi ha cap"], correct: 0 },
  { q: "Qui supervisa tot el procés en un taller artesanal?", opts: ["Diversos especialistes diferents", "L'artesà o l'artesana, de manera completa", "Ningú, és automàtic", "Una màquina"], correct: 1 },
  { q: "Per què és important fer una bona planificació de la producció?", opts: ["Per concretar tasques, mitjans i calendari abans de construir", "Per evitar haver de dissenyar l'objecte", "Per substituir l'avaluació", "No és necessari si es té pressa"], correct: 0 }
];

let at2Index = 0, at2Score = 0;

function iniciarActivitat2() {
  at2Index = 0; at2Score = 0;
  document.getElementById("at2-final").classList.remove("visible");
  document.getElementById("at2-quiz").classList.remove("oculta");
  renderActivitat2();
}

function renderActivitat2() {
  const item = activitat2[at2Index];
  document.getElementById("at2-progres").textContent = `Pregunta ${at2Index + 1} de ${activitat2.length}`;
  document.getElementById("at2-text").textContent = item.q;

  const optsBox = document.getElementById("at2-opcions");
  optsBox.innerHTML = "";
  item.opts.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "opcio-btn";
    btn.textContent = opt;
    btn.onclick = () => respondreActivitat2(i, btn);
    optsBox.appendChild(btn);
  });
}

function respondreActivitat2(i, btn) {
  const item = activitat2[at2Index];
  document.querySelectorAll("#at2-opcions .opcio-btn").forEach((b, idx) => {
    b.disabled = true;
    if (idx === item.correct) b.classList.add("correcte");
    else if (idx === i) b.classList.add("incorrecte");
  });
  if (i === item.correct) at2Score++;

  setTimeout(() => {
    at2Index++;
    if (at2Index < activitat2.length) {
      renderActivitat2();
    } else {
      finalActivitat2();
    }
  }, 900);
}

function finalActivitat2() {
  document.getElementById("at2-quiz").classList.add("oculta");
  const finalBox = document.getElementById("at2-final");
  finalBox.classList.add("visible");
  const pct = Math.round((at2Score / activitat2.length) * 100);
  let missatge;
  if (pct >= 80) missatge = "Molt bon nivell! Coneixes a fons el procés tecnològic i el projecte tècnic.";
  else if (pct >= 50) missatge = "Bona feina. Repassa la memòria tècnica i les fases per acabar de consolidar-ho.";
  else missatge = "Convé repassar l'apartat d'Inici i els Recursos abans de tornar a fer el test.";
  finalBox.innerHTML = `<p class="resultat-nombre">${at2Score} / ${activitat2.length} encerts (${pct}%)</p><p>${missatge}</p>
    <button class="btn-reiniciar" onclick="iniciarActivitat2()">Tornar a intentar-ho</button>`;
}

/* ==========================================================================
   4. ACTIVITAT 3 — 30 afirmacions vertader / fals
   ========================================================================== */
const activitat3 = [
  { text: "El procés tecnològic comença sempre amb la detecció d'una necessitat.", cert: true },
  { text: "La fase de construcció és la primera fase del procés tecnològic.", cert: false, corregit: "La primera fase del procés tecnològic és la detecció de la necessitat." },
  { text: "La memòria tècnica és un document escrit que descriu el procés seguit en un projecte.", cert: true },
  { text: "L'avaluació serveix per decidir el pressupost inicial del projecte.", cert: false, corregit: "L'avaluació serveix per comprovar si el resultat satisfà la necessitat plantejada inicialment." },
  { text: "En la fase d'idea es fa una pluja d'idees sense descartar cap opció d'entrada.", cert: true },
  { text: "El disseny consisteix a construir directament l'objecte sense fer cap esbós previ.", cert: false, corregit: "El disseny consisteix a donar forma a la idea amb esbossos, croquis o plànols abans de construir." },
  { text: "L'oficina tècnica s'ocupa de dissenyar plànols i planificar la fabricació.", cert: true },
  { text: "La tècnica és el conjunt de coneixements per comprendre fenòmens naturals.", cert: false, corregit: "La tècnica és el conjunt de coneixements que permeten saber fer coses; la ciència és la que estudia els fenòmens." },
  { text: "La ciència estudia l'entorn per adquirir coneixements i donar resposta a fenòmens.", cert: true },
  { text: "La tecnologia només s'ocupa del funcionament dels objectes, no dels materials ni les eines.", cert: false, corregit: "La tecnologia s'ocupa del procés de creació, el funcionament, els materials, les eines i les tècniques." },
  { text: "Un cotxe de fa 70 anys i un cotxe de Fórmula 1 són tots dos productes tecnològics.", cert: true },
  { text: "Les necessitats bàsiques són les que no calen per sobreviure.", cert: false, corregit: "Les necessitats bàsiques són aquelles que s'han de satisfer per sobreviure." },
  { text: "L'artesania es desenvolupa en petits tallers i produeix objectes únics.", cert: true },
  { text: "La indústria va sorgir abans que l'artesania.", cert: false, corregit: "L'artesania és anterior a la indústria: ve des de la prehistòria, mentre que la indústria va sorgir al segle XIX." },
  { text: "El reciclatge i la reutilització ajuden a reduir l'ús de recursos naturals.", cert: true },
  { text: "Utilitzar sempre combustibles fòssils és un dels principis d'evolució tecnològica actual.", cert: false, corregit: "Un dels principis és adoptar noves fonts d'energia, substituint els combustibles fòssils per l'energia elèctrica." },
  { text: "El projecte tècnic inclou tant la construcció de l'objecte com la documentació que l'acompanya.", cert: true },
  { text: "La portada de la memòria tècnica ha d'incloure la bibliografia consultada.", cert: false, corregit: "La portada ha d'incloure el títol del projecte i les dades de l'autor/a; la bibliografia va en un altre apartat." },
  { text: "Cal fer una recerca d'informació abans de generar les idees per resoldre un problema.", cert: true },
  { text: "La planificació de la producció es fa després de construir l'objecte.", cert: false, corregit: "La planificació de la producció es fa abans de construir, dins la fase de disseny." },
  { text: "Cal respectar sempre les normes de seguretat quan es fan servir eines i màquines.", cert: true },
  { text: "Si el resultat no satisfà la necessitat, el projecte s'atura definitivament.", cert: false, corregit: "Si el resultat no satisfà la necessitat, es torna a dissenyar i construir l'objecte (redisseny)." },
  { text: "Els enginyers i les enginyeres són persones coneixedores de la tecnologia.", cert: true },
  { text: "Un producte tecnològic ha de ser sempre un objecte modern d'última generació.", cert: false, corregit: "Un producte tecnològic pot ser antic o modern; el que importa és que satisfaci una necessitat." },
  { text: "La selecció de la millor idea té en compte si respon a la necessitat i compleix les condicions prèvies.", cert: true },
  { text: "El pla de treball no cal que especifiqui qui farà cada tasca ni quan.", cert: false, corregit: "El pla de treball ha d'especificar qui farà cada tasca, com i el calendari previst." },
  { text: "La detecció de necessitats és el punt de partida de qualsevol projecte tecnològic.", cert: true },
  { text: "L'índex de la memòria tècnica no cal que reculli els apartats del document.", cert: false, corregit: "La memòria tècnica ha d'incloure un índex amb la relació ordenada dels continguts." },
  { text: "La tecnologia i el medi ambient estan relacionats, ja que cal reduir la contaminació i els recursos utilitzats.", cert: true },
  { text: "Un producte tecnològic industrial es fabrica en petites quantitats per un sol artesà.", cert: false, corregit: "Un producte industrial es fabrica en grans quantitats de manera uniforme, en grans fàbriques." }
];

let at3Index = 0, at3Score = 0;

function iniciarActivitat3() {
  at3Index = 0; at3Score = 0;
  document.getElementById("at3-final").classList.remove("visible");
  document.getElementById("at3-quiz").classList.remove("oculta");
  renderActivitat3();
}

function renderActivitat3() {
  const item = activitat3[at3Index];
  document.getElementById("at3-progres").textContent = `Afirmació ${at3Index + 1} de ${activitat3.length}`;
  document.getElementById("at3-text").textContent = item.text;
  document.getElementById("at3-feedback").textContent = "";
  document.getElementById("at3-feedback").className = "feedback";
  document.getElementById("at3-seguent").classList.add("oculta");
  document.getElementById("at3-vertader").disabled = false;
  document.getElementById("at3-fals").disabled = false;
  document.getElementById("at3-vertader").className = "opcio-btn";
  document.getElementById("at3-fals").className = "opcio-btn";
}

function respondreActivitat3(clicatCert) {
  const item = activitat3[at3Index];
  const encert = clicatCert === item.cert;
  document.getElementById("at3-vertader").disabled = true;
  document.getElementById("at3-fals").disabled = true;
  const feedback = document.getElementById("at3-feedback");

  const botoClicat = clicatCert ? document.getElementById("at3-vertader") : document.getElementById("at3-fals");

  if (encert) at3Score++;

  if (item.cert) {
    // Afirmació certa
    if (encert) {
      botoClicat.classList.add("correcte");
      feedback.textContent = "Correcte! Aquesta afirmació és certa. Passem a la següent.";
      feedback.classList.add("ok");
      setTimeout(avancarActivitat3, 1100);
      return;
    } else {
      botoClicat.classList.add("incorrecte");
      feedback.textContent = "Incorrecte: aquesta afirmació és certa tal com està escrita.";
      feedback.classList.add("error");
    }
  } else {
    // Afirmació falsa
    if (encert) {
      botoClicat.classList.add("correcte");
    } else {
      botoClicat.classList.add("incorrecte");
    }
    feedback.textContent = (encert ? "Correcte, era falsa. " : "Incorrecte, era falsa. ") + "La versió certa és: “" + item.corregit + "”";
    feedback.classList.add(encert ? "ok" : "error");
  }
  document.getElementById("at3-seguent").classList.remove("oculta");
}

function avancarActivitat3() {
  at3Index++;
  if (at3Index < activitat3.length) {
    renderActivitat3();
  } else {
    finalActivitat3();
  }
}

function finalActivitat3() {
  document.getElementById("at3-quiz").classList.add("oculta");
  const finalBox = document.getElementById("at3-final");
  finalBox.classList.add("visible");
  const pct = Math.round((at3Score / activitat3.length) * 100);
  let missatge;
  if (pct >= 80) missatge = "Excel·lent! Distingeixes molt bé els conceptes correctes dels incorrectes.";
  else if (pct >= 50) missatge = "Bona feina, però revisa les afirmacions corregides que t'han sortit.";
  else missatge = "Repassa l'apartat d'Inici i torna-ho a provar quan vulguis.";
  finalBox.innerHTML = `<p class="resultat-nombre">${at3Score} / ${activitat3.length} encerts (${pct}%)</p><p>${missatge}</p>
    <button class="btn-reiniciar" onclick="iniciarActivitat3()">Tornar a intentar-ho</button>`;
}

/* ==========================================================================
   5. Formulari de reflexió final (sense servidor: mostra confirmació local)
   ========================================================================== */
function enviarReflexio(event) {
  event.preventDefault();
  document.getElementById("reflexio-form").classList.add("oculta");
  document.getElementById("reflexio-gracies").classList.add("visible");
  return false;
}

/* ---------- 6. Inicialització ---------- */
document.addEventListener("DOMContentLoaded", () => {
  iniciarActivitat1();
  iniciarActivitat2();
  iniciarActivitat3();
});
