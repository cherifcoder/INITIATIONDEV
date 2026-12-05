import { projet } from './project-helpers'

const jsProjects = [
  projet({
    id: 'projet-calculatrice',
    title: 'Calculatrice',
    tagline: 'Une calculatrice fonctionnelle en JavaScript',
    description:
      'Construis une calculatrice avec écran, touches numériques, opérateurs et remise à zéro. La logique de calcul est testée automatiquement.',
    trackId: 'javascript',
    moduleId: 'js-bases',
    level: 'Débutant',
    difficulty: 2,
    hours: '2 h',
    icon: 'Calculator',
    gradient: 'linear-gradient(135deg,#facc15,#f97316)',
    skills: ['variables', 'conditions', 'fonctions', 'DOM'],
    brief: [
      'Un écran qui affiche l’expression courante.',
      'Des boutons pour les chiffres et les opérateurs + - * /.',
      'Une touche C pour tout effacer.',
      'Une fonction calculer(a, operateur, b) testable.',
    ],
    steps: [
      'Écris la fonction calculer avec un switch.',
      'Branche les boutons sur l’état de l’expression.',
      'Affiche le résultat ou une erreur.',
    ],
    tips: [
      'Number() convertit proprement une saisie.',
      'La division par zéro doit afficher une erreur.',
      'Sépare la logique de calcul de l’affichage.',
    ],
    starter: {
      html: `<main class="calc">
  <output id="ecran">0</output>
  <div class="touches">
    <button data-touche="7">7</button>
    <button data-touche="8">8</button>
    <button data-touche="9">9</button>
    <button data-touche="C">C</button>
    <button data-touche="4">4</button>
    <button data-touche="5">5</button>
    <button data-touche="6">6</button>
    <button data-touche="+">+</button>
    <button data-touche="1">1</button>
    <button data-touche="2">2</button>
    <button data-touche="3">3</button>
    <button data-touche="-">-</button>
    <button data-touche="0">0</button>
    <button data-touche=".">.</button>
    <button data-touche="=">=</button>
    <button data-touche="*">*</button>
  </div>
</main>`,
      css: `.calc { max-width: 300px; margin: 24px auto; padding: 16px; border-radius: 20px; background: #0f172a; }
#ecran { display: block; padding: 16px; border-radius: 12px; background: #1e293b; color: #5eead4; font-size: 28px; text-align: right; }
.touches { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 12px; }
button { padding: 14px; border: 0; border-radius: 10px; background: #334155; color: #fff; font: inherit; cursor: pointer; }
button:hover { background: #475569; }`,
      js: `const ecran = document.querySelector('#ecran');
let expression = '';

// Écris la fonction calculer(a, operateur, b)
function calculer(a, operateur, b) {
  return 0;
}`,
    },
    solution: {
      html: `<main class="calc">
  <output id="ecran">0</output>
  <div class="touches">
    <button data-touche="7">7</button>
    <button data-touche="8">8</button>
    <button data-touche="9">9</button>
    <button data-touche="C">C</button>
    <button data-touche="4">4</button>
    <button data-touche="5">5</button>
    <button data-touche="6">6</button>
    <button data-touche="+">+</button>
    <button data-touche="1">1</button>
    <button data-touche="2">2</button>
    <button data-touche="3">3</button>
    <button data-touche="-">-</button>
    <button data-touche="0">0</button>
    <button data-touche=".">.</button>
    <button data-touche="=">=</button>
    <button data-touche="*">*</button>
  </div>
</main>`,
      css: `.calc { max-width: 300px; margin: 24px auto; padding: 16px; border-radius: 20px; background: #0f172a; }
#ecran { display: block; padding: 16px; border-radius: 12px; background: #1e293b; color: #5eead4; font-size: 28px; text-align: right; }
.touches { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 12px; }
button { padding: 14px; border: 0; border-radius: 10px; background: #334155; color: #fff; font: inherit; cursor: pointer; }
button:hover { background: #475569; }`,
      js: `const ecran = document.querySelector('#ecran');
let expression = '';

function calculer(a, operateur, b) {
  const x = Number(a);
  const y = Number(b);
  if (operateur === '+') return x + y;
  if (operateur === '-') return x - y;
  if (operateur === '*') return x * y;
  if (operateur === '/') return y === 0 ? 'Erreur' : x / y;
  return 'Erreur';
}

function afficher() {
  ecran.textContent = expression || '0';
}

document.querySelectorAll('button').forEach(function (bouton) {
  bouton.addEventListener('click', function () {
    const touche = bouton.dataset.touche;
    if (touche === 'C') {
      expression = '';
    } else if (touche === '=') {
      const parties = expression.split(/[+\\-*/]/);
      const operateur = expression.match(/[+\\-*/]/);
      if (parties.length === 2 && operateur) {
        expression = String(calculer(parties[0], operateur[0], parties[1]));
      }
    } else {
      expression += touche;
    }
    afficher();
  });
});

afficher();`,
    },
    checks: [
      'sel|#ecran',
      'count|button|16',
      'code|addEventListener',
      'text|7',
      { type: 'js', expr: "calculer(2, '+', 3)", expected: 5, label: '2 + 3 = 5' },
      { type: 'js', expr: "calculer(8, '/', 2)", expected: 4, label: '8 / 2 = 4' },
      { type: 'js', expr: "calculer(4, '*', 5)", expected: 20, label: '4 * 5 = 20' },
      { type: 'js', expr: "calculer(5, '-', 8)", expected: -3, label: '5 - 8 = -3' },
      { type: 'js', expr: "calculer(4, '/', 0)", expected: 'Erreur', label: 'Division par zéro' },
    ],
  }),

  projet({
    id: 'projet-todo',
    title: 'Todo list',
    tagline: 'Ajoute, coche et supprime des tâches',
    description:
      'Développe une todo list interactive : ajout, case à cocher, suppression et compteur de tâches restantes.',
    trackId: 'javascript',
    moduleId: 'js-dom',
    level: 'Intermédiaire',
    difficulty: 3,
    hours: '2 h',
    icon: 'ListChecks',
    gradient: 'linear-gradient(135deg,#facc15,#22c55e)',
    skills: ['tableaux', 'DOM', 'événements', 'immuabilité'],
    brief: [
      'Un formulaire avec champ texte et bouton Ajouter.',
      'Une liste de tâches avec case à cocher.',
      'Chaque tâche peut être supprimée.',
      'Un compteur affiche les tâches restantes.',
      'Deux fonctions pures ajouterTache et basculerTache.',
    ],
    steps: [
      'Écris les fonctions pures sur les tableaux.',
      'Rends la liste à partir du tableau.',
      'Recalcule le compteur après chaque action.',
    ],
    tips: [
      'map et filter évitent de muter le tableau.',
      'trim() empêche d’ajouter une tâche vide.',
      'Un id stable facilite la suppression.',
    ],
    starter: {
      html: `<section class="todo">
  <h1>Mes tâches</h1>
  <form id="form">
    <input id="tache" placeholder="Nouvelle tâche" autocomplete="off">
    <button type="submit">Ajouter</button>
  </form>
  <ul id="liste"></ul>
  <p id="compteur">0 tâche restante</p>
</section>`,
      css: `.todo { max-width: 460px; margin: 24px auto; padding: 24px; border-radius: 20px; background: #f8fafc; }
form { display: flex; gap: 8px; }
input { flex: 1; padding: 10px; border: 1px solid #cbd5e1; border-radius: 10px; }
button { padding: 10px 14px; border: 0; border-radius: 10px; background: #0f766e; color: #fff; font-weight: 700; }
ul { list-style: none; padding: 0; display: grid; gap: 8px; }
li { display: flex; align-items: center; gap: 8px; padding: 10px; border-radius: 10px; background: #fff; }
li.faite span { text-decoration: line-through; color: #94a3b8; }
li span { flex: 1; }
li button { background: #fee2e2; color: #b91c1c; padding: 6px 10px; }`,
      js: `let taches = [{ id: 1, texte: 'Découvrir InitiaDev', faite: false }];

function ajouterTache(liste, texte) {
  return liste;
}

function basculerTache(liste, id) {
  return liste;
}`,
    },
    solution: {
      html: `<section class="todo">
  <h1>Mes tâches</h1>
  <form id="form">
    <input id="tache" placeholder="Nouvelle tâche" autocomplete="off">
    <button type="submit">Ajouter</button>
  </form>
  <ul id="liste"></ul>
  <p id="compteur">0 tâche restante</p>
</section>`,
      css: `.todo { max-width: 460px; margin: 24px auto; padding: 24px; border-radius: 20px; background: #f8fafc; }
form { display: flex; gap: 8px; }
input { flex: 1; padding: 10px; border: 1px solid #cbd5e1; border-radius: 10px; }
button { padding: 10px 14px; border: 0; border-radius: 10px; background: #0f766e; color: #fff; font-weight: 700; }
ul { list-style: none; padding: 0; display: grid; gap: 8px; }
li { display: flex; align-items: center; gap: 8px; padding: 10px; border-radius: 10px; background: #fff; }
li.faite span { text-decoration: line-through; color: #94a3b8; }
li span { flex: 1; }
li button { background: #fee2e2; color: #b91c1c; padding: 6px 10px; }`,
      js: `let taches = [{ id: 1, texte: 'Découvrir InitiaDev', faite: false }];
let prochainId = 2;

function ajouterTache(liste, texte) {
  const propre = texte.trim();
  if (!propre) return liste;
  return liste.concat({ id: prochainId++, texte: propre, faite: false });
}

function basculerTache(liste, id) {
  return liste.map(function (tache) {
    return tache.id === id ? { ...tache, faite: !tache.faite } : tache;
  });
}

const form = document.querySelector('#form');
const input = document.querySelector('#tache');
const liste = document.querySelector('#liste');
const compteur = document.querySelector('#compteur');

function rendre() {
  liste.innerHTML = '';
  taches.forEach(function (tache) {
    const li = document.createElement('li');
    li.className = tache.faite ? 'faite' : '';
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = tache.faite;
    box.addEventListener('change', function () {
      taches = basculerTache(taches, tache.id);
      rendre();
    });
    const span = document.createElement('span');
    span.textContent = tache.texte;
    const suppr = document.createElement('button');
    suppr.textContent = 'Supprimer';
    suppr.addEventListener('click', function () {
      taches = taches.filter(function (t) { return t.id !== tache.id; });
      rendre();
    });
    li.append(box, span, suppr);
    liste.append(li);
  });
  const restantes = taches.filter(function (t) { return !t.faite; }).length;
  compteur.textContent = restantes + ' tâche' + (restantes > 1 ? 's' : '') + ' restante' + (restantes > 1 ? 's' : '');
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  taches = ajouterTache(taches, input.value);
  input.value = '';
  rendre();
});

rendre();`,
    },
    checks: [
      'sel|form',
      'sel|#tache',
      'sel|ul#liste',
      'sel|#compteur',
      'code|addEventListener',
      'text|Découvrir InitiaDev',
      { type: 'js', expr: "ajouterTache([], '  Apprendre  ')", expected: [{ id: 2, texte: 'Apprendre', faite: false }], label: 'Ajout avec trim' },
      { type: 'js', expr: "ajouterTache([], '   ')", expected: [], label: 'Tâche vide ignorée' },
      { type: 'js', expr: "basculerTache([{ id: 1, texte: 'A', faite: false }], 1)", expected: [{ id: 1, texte: 'A', faite: true }], label: 'Bascule une tâche' },
    ],
  }),

  projet({
    id: 'projet-meteo',
    title: 'Météo simulée',
    tagline: 'Une app météo asynchrone, sans API externe',
    description:
      'Affiche la météo de plusieurs villes à partir de données simulées, avec conversion Celsius/Fahrenheit et gestion d’erreur.',
    trackId: 'javascript',
    moduleId: 'js-moderne',
    level: 'Avancé',
    difficulty: 4,
    hours: '2 h',
    icon: 'CloudSun',
    gradient: 'linear-gradient(135deg,#38bdf8,#facc15)',
    skills: ['async/await', 'promesses', 'fetch simulé', 'gestion d’erreur'],
    brief: [
      'Un champ ville et un bouton Rechercher.',
      'Une fonction async chargerMeteo(ville).',
      'Les données viennent d’un objet local simulé.',
      'Affiche la température en °C et °F.',
      'Une erreur claire si la ville est inconnue.',
    ],
    steps: [
      'Crée le jeu de données météo.',
      'Écris chargerMeteo avec une promesse.',
      'Branche le formulaire et affiche le résultat.',
    ],
    tips: [
      'async/await rend la lecture linéaire.',
      'try/catch capture les villes inconnues.',
      'Une fonction de conversion pure se teste facilement.',
    ],
    starter: {
      html: `<section class="meteo">
  <h1>Météo</h1>
  <form id="form">
    <input id="ville" placeholder="Paris, Lyon, Marseille…">
    <button type="submit">Rechercher</button>
  </form>
  <div id="resultat">Choisis une ville.</div>
</section>`,
      css: `.meteo { max-width: 460px; margin: 24px auto; padding: 24px; border-radius: 20px; background: #0f172a; color: #fff; }
form { display: flex; gap: 8px; }
input { flex: 1; padding: 10px; border-radius: 10px; border: 0; }
button { padding: 10px 14px; border: 0; border-radius: 10px; background: #38bdf8; color: #0f172a; font-weight: 700; }
#resultat { margin-top: 16px; padding: 16px; border-radius: 12px; background: #1e293b; }`,
      js: `const donnees = {
  paris: { temperature: 18, ciel: 'Nuageux' },
  lyon: { temperature: 21, ciel: 'Ensoleillé' },
  marseille: { temperature: 24, ciel: 'Grand soleil' },
};

function convertirFahrenheit(celsius) {
  return celsius;
}

async function chargerMeteo(ville) {
  throw new Error('À compléter');
}`,
    },
    solution: {
      html: `<section class="meteo">
  <h1>Météo</h1>
  <form id="form">
    <input id="ville" placeholder="Paris, Lyon, Marseille…">
    <button type="submit">Rechercher</button>
  </form>
  <div id="resultat">Choisis une ville.</div>
</section>`,
      css: `.meteo { max-width: 460px; margin: 24px auto; padding: 24px; border-radius: 20px; background: #0f172a; color: #fff; }
form { display: flex; gap: 8px; }
input { flex: 1; padding: 10px; border-radius: 10px; border: 0; }
button { padding: 10px 14px; border: 0; border-radius: 10px; background: #38bdf8; color: #0f172a; font-weight: 700; }
#resultat { margin-top: 16px; padding: 16px; border-radius: 12px; background: #1e293b; }`,
      js: `const donnees = {
  paris: { temperature: 18, ciel: 'Nuageux' },
  lyon: { temperature: 21, ciel: 'Ensoleillé' },
  marseille: { temperature: 24, ciel: 'Grand soleil' },
};

function convertirFahrenheit(celsius) {
  return celsius * 9 / 5 + 32;
}

async function chargerMeteo(ville) {
  const cle = ville.trim().toLowerCase();
  await new Promise(function (resolve) { setTimeout(resolve, 250); });
  if (!donnees[cle]) throw new Error('Ville inconnue : ' + ville);
  return donnees[cle];
}

const form = document.querySelector('#form');
const champ = document.querySelector('#ville');
const resultat = document.querySelector('#resultat');

form.addEventListener('submit', async function (event) {
  event.preventDefault();
  resultat.textContent = 'Chargement…';
  try {
    const meteo = await chargerMeteo(champ.value);
    resultat.innerHTML = '<strong>' + champ.value + '</strong><br>' +
      meteo.ciel + ' · ' + meteo.temperature + ' °C · ' +
      convertirFahrenheit(meteo.temperature).toFixed(1) + ' °F';
  } catch (erreur) {
    resultat.textContent = erreur.message;
  }
});`,
    },
    checks: [
      'sel|#ville',
      'sel|#resultat',
      'sel|button',
      'code|async',
      'code|try',
      'text|Météo',
      { type: 'js', expr: 'convertirFahrenheit(0)', expected: 32, label: '0 °C = 32 °F' },
      { type: 'js', expr: 'convertirFahrenheit(20)', expected: 68, label: '20 °C = 68 °F' },
      { type: 'js', expr: 'convertirFahrenheit(100)', expected: 212, label: '100 °C = 212 °F' },
    ],
  }),

  projet({
    id: 'projet-quiz-interactif',
    title: 'Quiz interactif',
    tagline: 'Questions, score et feedback immédiat',
    description:
      'Construis un quiz de quatre questions avec boutons de réponse, score en direct et message final.',
    trackId: 'javascript',
    moduleId: 'js-dom',
    level: 'Intermédiaire',
    difficulty: 3,
    hours: '2 h',
    icon: 'CircleHelp',
    gradient: 'linear-gradient(135deg,#facc15,#f43f5e)',
    skills: ['tableaux d’objets', 'DOM', 'état', 'comparaison'],
    brief: [
      'Un tableau de questions avec réponses et bonne réponse.',
      'Affiche une question à la fois avec quatre boutons.',
      'Le score augmente pour chaque bonne réponse.',
      'Un écran final affiche le score sur le total.',
      'La fonction estBonneReponse ignore casse et espaces.',
    ],
    steps: [
      'Prépare les données du quiz.',
      'Écris la fonction de comparaison.',
      'Gère l’index de question et le score.',
    ],
    tips: [
      'trim().toLowerCase() rend la comparaison tolérante.',
      'Désactive les réponses après un clic.',
      'Un état unique évite les incohérences.',
    ],
    starter: {
      html: `<section class="quiz">
  <h1 id="question">Question</h1>
  <div id="options"></div>
  <p id="score">Score : 0</p>
</section>`,
      css: `.quiz { max-width: 520px; margin: 24px auto; padding: 24px; border-radius: 20px; background: #f8fafc; }
#options { display: grid; gap: 8px; }
button { padding: 12px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; text-align: left; font: inherit; cursor: pointer; }
button:hover { border-color: #0f766e; }
button.bonne { background: #dcfce7; border-color: #16a34a; }
button.mauvaise { background: #fee2e2; border-color: #dc2626; }`,
      js: `const questions = [
  { question: 'Quel langage structure une page web ?', options: ['HTML', 'CSS', 'Python', 'SQL'], bonne: 'HTML' },
  { question: 'Quelle propriété change la couleur du texte ?', options: ['background', 'color', 'font', 'border'], bonne: 'color' },
  { question: 'Que renvoie typeof 42 ?', options: ['"int"', '"number"', '"string"', '"float"'], bonne: '"number"' },
  { question: 'Quelle classe Bootstrap centre un conteneur ?', options: ['container', 'center', 'wrapper', 'box'], bonne: 'container' },
];

function estBonneReponse(reponse, bonne) {
  return false;
}`,
    },
    solution: {
      html: `<section class="quiz">
  <h1 id="question">Question</h1>
  <div id="options"></div>
  <p id="score">Score : 0</p>
</section>`,
      css: `.quiz { max-width: 520px; margin: 24px auto; padding: 24px; border-radius: 20px; background: #f8fafc; }
#options { display: grid; gap: 8px; }
button { padding: 12px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; text-align: left; font: inherit; cursor: pointer; }
button:hover { border-color: #0f766e; }
button.bonne { background: #dcfce7; border-color: #16a34a; }
button.mauvaise { background: #fee2e2; border-color: #dc2626; }`,
      js: `const questions = [
  { question: 'Quel langage structure une page web ?', options: ['HTML', 'CSS', 'Python', 'SQL'], bonne: 'HTML' },
  { question: 'Quelle propriété change la couleur du texte ?', options: ['background', 'color', 'font', 'border'], bonne: 'color' },
  { question: 'Que renvoie typeof 42 ?', options: ['"int"', '"number"', '"string"', '"float"'], bonne: '"number"' },
  { question: 'Quelle classe Bootstrap centre un conteneur ?', options: ['container', 'center', 'wrapper', 'box'], bonne: 'container' },
];

function estBonneReponse(reponse, bonne) {
  return String(reponse).trim().toLowerCase() === String(bonne).trim().toLowerCase();
}

const elQuestion = document.querySelector('#question');
const elOptions = document.querySelector('#options');
const elScore = document.querySelector('#score');
let index = 0;
let score = 0;

function afficherQuestion() {
  if (index >= questions.length) {
    elQuestion.textContent = 'Quiz terminé !';
    elOptions.innerHTML = '<p>Score final : ' + score + ' / ' + questions.length + '</p>';
    return;
  }
  const q = questions[index];
  elQuestion.textContent = q.question;
  elOptions.innerHTML = '';
  q.options.forEach(function (option) {
    const bouton = document.createElement('button');
    bouton.textContent = option;
    bouton.addEventListener('click', function () {
      if (estBonneReponse(option, q.bonne)) {
        score += 1;
        bouton.classList.add('bonne');
      } else {
        bouton.classList.add('mauvaise');
      }
      elScore.textContent = 'Score : ' + score;
      setTimeout(function () {
        index += 1;
        afficherQuestion();
      }, 450);
    });
    elOptions.append(bouton);
  });
}

afficherQuestion();`,
    },
    checks: [
      'sel|#question',
      'sel|#options',
      'sel|#score',
      'code|addEventListener',
      { type: 'js', expr: "estBonneReponse('Paris', 'paris')", expected: true, label: 'Comparaison insensible à la casse' },
      { type: 'js', expr: "estBonneReponse('  HTML  ', 'html')", expected: true, label: 'Espaces ignorés' },
      { type: 'js', expr: "estBonneReponse('CSS', 'HTML')", expected: false, label: 'Mauvaise réponse détectée' },
    ],
  }),

  projet({
    id: 'projet-convertisseur',
    title: 'Convertisseur de devises',
    tagline: 'Un convertisseur instantané et testable',
    description:
      'Crée un convertisseur euro vers dollar, livre et franc suisse à partir de taux fixes, avec arrondi à deux décimales.',
    trackId: 'javascript',
    moduleId: 'js-bases',
    level: 'Débutant',
    difficulty: 2,
    hours: '1 h 30',
    icon: 'ArrowLeftRight',
    gradient: 'linear-gradient(135deg,#facc15,#38bdf8)',
    skills: ['formulaires', 'nombres', 'toFixed', 'événements'],
    brief: [
      'Un champ montant, un select de devise et un bouton.',
      'Une fonction convertir(montant, taux).',
      'Le résultat est arrondi à deux décimales.',
      'Affiche une erreur si le montant est invalide.',
    ],
    steps: [
      'Déclare les taux de change.',
      'Écris la fonction de conversion.',
      'Branche le formulaire sur l’affichage.',
    ],
    tips: [
      'Number.isFinite vérifie une saisie numérique.',
      'toFixed renvoie une chaîne : convertis-la si besoin.',
      'Un select bien étiqueté est plus accessible.',
    ],
    starter: {
      html: `<section class="convertisseur">
  <h1>Convertisseur</h1>
  <form id="form">
    <input id="montant" type="number" min="0" step="0.01" value="100">
    <select id="devise">
      <option value="1.09">Dollar US</option>
      <option value="0.86">Livre sterling</option>
      <option value="0.95">Franc suisse</option>
    </select>
    <button type="submit">Convertir</button>
  </form>
  <output id="resultat">—</output>
</section>`,
      css: `.convertisseur { max-width: 420px; margin: 24px auto; padding: 24px; border-radius: 20px; background: #f8fafc; }
form { display: grid; gap: 10px; }
input, select { padding: 10px; border: 1px solid #cbd5e1; border-radius: 10px; }
button { padding: 12px; border: 0; border-radius: 10px; background: #0f766e; color: #fff; font-weight: 700; }
#resultat { display: block; margin-top: 16px; font-size: 28px; font-weight: 800; color: #0f766e; }`,
      js: `function convertir(montant, taux) {
  return montant;
}`,
    },
    solution: {
      html: `<section class="convertisseur">
  <h1>Convertisseur</h1>
  <form id="form">
    <input id="montant" type="number" min="0" step="0.01" value="100">
    <select id="devise">
      <option value="1.09">Dollar US</option>
      <option value="0.86">Livre sterling</option>
      <option value="0.95">Franc suisse</option>
    </select>
    <button type="submit">Convertir</button>
  </form>
  <output id="resultat">—</output>
</section>`,
      css: `.convertisseur { max-width: 420px; margin: 24px auto; padding: 24px; border-radius: 20px; background: #f8fafc; }
form { display: grid; gap: 10px; }
input, select { padding: 10px; border: 1px solid #cbd5e1; border-radius: 10px; }
button { padding: 12px; border: 0; border-radius: 10px; background: #0f766e; color: #fff; font-weight: 700; }
#resultat { display: block; margin-top: 16px; font-size: 28px; font-weight: 800; color: #0f766e; }`,
      js: `function convertir(montant, taux) {
  return Number((Number(montant) * Number(taux)).toFixed(2));
}

const form = document.querySelector('#form');
const champ = document.querySelector('#montant');
const devise = document.querySelector('#devise');
const resultat = document.querySelector('#resultat');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const montant = Number(champ.value);
  if (!Number.isFinite(montant) || montant < 0) {
    resultat.textContent = 'Montant invalide';
    return;
  }
  resultat.textContent = convertir(montant, devise.value).toFixed(2) + ' ' + devise.options[devise.selectedIndex].text;
});`,
    },
    checks: [
      'sel|#montant',
      'sel|#devise',
      'sel|#resultat',
      'code|toFixed(2)',
      'code|addEventListener',
      { type: 'js', expr: 'convertir(100, 0.92)', expected: 92, label: '100 × 0,92 = 92' },
      { type: 'js', expr: 'convertir(50, 1.09)', expected: 54.5, label: '50 × 1,09 = 54,5' },
      { type: 'js', expr: 'convertir(10, 1)', expected: 10, label: 'Taux neutre' },
    ],
  }),

  projet({
    id: 'projet-horloge',
    title: 'Horloge numérique',
    tagline: 'Le temps réel, seconde après seconde',
    description:
      'Affiche une horloge numérique mise à jour chaque seconde, avec une fonction de formatage testable.',
    trackId: 'javascript',
    moduleId: 'js-bases',
    level: 'Débutant',
    difficulty: 2,
    hours: '1 h',
    icon: 'Clock',
    gradient: 'linear-gradient(135deg,#facc15,#22d3ee)',
    skills: ['Date', 'setInterval', 'padStart', 'formatage'],
    brief: [
      'Un affichage HH:MM:SS.',
      'Mise à jour automatique chaque seconde.',
      'Une fonction formaterHeure(date).',
      'Les nombres à un chiffre sont complétés par zéro.',
    ],
    steps: [
      'Écris formaterHeure avec padStart.',
      'Crée la fonction de rafraîchissement.',
      'Lance setInterval et un premier appel immédiat.',
    ],
    tips: [
      'padStart(2, "0") complète les nombres.',
      'Appelle la fonction une fois avant setInterval.',
      'Date est injectable, donc facile à tester.',
    ],
    starter: {
      html: `<section class="horloge">
  <p class="label">Il est</p>
  <div id="horloge">00:00:00</div>
</section>`,
      css: `.horloge { max-width: 420px; margin: 40px auto; padding: 32px; border-radius: 24px; background: #0f172a; color: #fff; text-align: center; }
.label { color: #94a3b8; text-transform: uppercase; letter-spacing: 0.15em; }
#horloge { font: 700 54px/1 "JetBrains Mono", monospace; color: #5eead4; }`,
      js: `function formaterHeure(date) {
  return '';
}`,
    },
    solution: {
      html: `<section class="horloge">
  <p class="label">Il est</p>
  <div id="horloge">00:00:00</div>
</section>`,
      css: `.horloge { max-width: 420px; margin: 40px auto; padding: 32px; border-radius: 24px; background: #0f172a; color: #fff; text-align: center; }
.label { color: #94a3b8; text-transform: uppercase; letter-spacing: 0.15em; }
#horloge { font: 700 54px/1 "JetBrains Mono", monospace; color: #5eead4; }`,
      js: `function formaterHeure(date) {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  const s = String(date.getSeconds()).padStart(2, '0');
  return h + ':' + m + ':' + s;
}

const affichage = document.querySelector('#horloge');

function rafraichir() {
  affichage.textContent = formaterHeure(new Date());
}

rafraichir();
setInterval(rafraichir, 1000);`,
    },
    checks: [
      'sel|#horloge',
      'code|setInterval',
      'code|padStart',
      'text|Il est',
      { type: 'js', expr: 'formaterHeure(new Date(2026, 0, 1, 9, 5, 7))', expected: '09:05:07', label: 'Formatage avec zéros' },
      { type: 'js', expr: 'formaterHeure(new Date(2026, 0, 1, 23, 59, 59))', expected: '23:59:59', label: 'Fin de journée' },
      { type: 'js', expr: 'formaterHeure(new Date(2026, 0, 1, 0, 0, 0))', expected: '00:00:00', label: 'Minuit' },
    ],
  }),

  projet({
    id: 'projet-citations',
    title: 'Générateur de citations',
    tagline: 'Une dose d’inspiration à chaque clic',
    description:
      'Crée un générateur de citations aléatoires avec bouton Nouvelle citation et fonction de formatage testable.',
    trackId: 'javascript',
    moduleId: 'js-dom',
    level: 'Débutant',
    difficulty: 2,
    hours: '1 h',
    icon: 'Quote',
    gradient: 'linear-gradient(135deg,#facc15,#8b5cf6)',
    skills: ['tableaux', 'Math.random', 'DOM', 'formatage'],
    brief: [
      'Un tableau de citations avec texte et auteur.',
      'Un bouton qui pioche une citation au hasard.',
      'Une fonction formaterCitation({ texte, auteur }).',
      'Le rendu affiche le texte entre guillemets et l’auteur.',
    ],
    steps: [
      'Prépare le tableau de citations.',
      'Écris la fonction de formatage.',
      'Affiche une citation aléatoire au clic.',
    ],
    tips: [
      'Math.floor(Math.random() * longueur) donne un index valide.',
      'Évite d’afficher deux fois la même citation de suite.',
      'La fonction pure est plus facile à tester.',
    ],
    starter: {
      html: `<section class="citations">
  <h1>Citation du jour</h1>
  <blockquote id="citation">« Le meilleur moyen d’apprendre, c’est de faire. »</blockquote>
  <p id="auteur">— InitiaDev</p>
  <button id="nouvelle">Nouvelle citation</button>
</section>`,
      css: `.citations { max-width: 520px; margin: 24px auto; padding: 28px; border-radius: 20px; background: #0f172a; color: #fff; }
blockquote { margin: 0 0 12px; font-size: 24px; line-height: 1.4; }
#auteur { color: #5eead4; }
button { padding: 12px 18px; border: 0; border-radius: 10px; background: #5eead4; color: #0f172a; font-weight: 700; cursor: pointer; }`,
      js: `const citations = [
  { texte: 'Le meilleur moyen d’apprendre, c’est de faire.', auteur: 'InitiaDev' },
  { texte: 'La simplicité est la sophistication suprême.', auteur: 'Léonard de Vinci' },
  { texte: 'Un projet terminé vaut mieux que dix projets rêvés.', auteur: 'Anonyme' },
];

function formaterCitation(citation) {
  return '';
}`,
    },
    solution: {
      html: `<section class="citations">
  <h1>Citation du jour</h1>
  <blockquote id="citation">« Le meilleur moyen d’apprendre, c’est de faire. »</blockquote>
  <p id="auteur">— InitiaDev</p>
  <button id="nouvelle">Nouvelle citation</button>
</section>`,
      css: `.citations { max-width: 520px; margin: 24px auto; padding: 28px; border-radius: 20px; background: #0f172a; color: #fff; }
blockquote { margin: 0 0 12px; font-size: 24px; line-height: 1.4; }
#auteur { color: #5eead4; }
button { padding: 12px 18px; border: 0; border-radius: 10px; background: #5eead4; color: #0f172a; font-weight: 700; cursor: pointer; }`,
      js: `const citations = [
  { texte: 'Le meilleur moyen d’apprendre, c’est de faire.', auteur: 'InitiaDev' },
  { texte: 'La simplicité est la sophistication suprême.', auteur: 'Léonard de Vinci' },
  { texte: 'Un projet terminé vaut mieux que dix projets rêvés.', auteur: 'Anonyme' },
];

function formaterCitation(citation) {
  return '« ' + citation.texte + ' » — ' + citation.auteur;
}

const bloc = document.querySelector('#citation');
const auteur = document.querySelector('#auteur');
const bouton = document.querySelector('#nouvelle');

function afficher() {
  const index = Math.floor(Math.random() * citations.length);
  const citation = citations[index];
  bloc.textContent = '« ' + citation.texte + ' »';
  auteur.textContent = '— ' + citation.auteur;
}

bouton.addEventListener('click', afficher);
afficher();`,
    },
    checks: [
      'sel|blockquote',
      'sel|#nouvelle',
      'code|Math.random',
      'code|addEventListener',
      'text|Citation du jour',
      { type: 'js', expr: "formaterCitation({ texte: 'Apprendre', auteur: 'Ada' })", expected: '« Apprendre » — Ada', label: 'Formatage de la citation' },
    ],
  }),
]

export default jsProjects
