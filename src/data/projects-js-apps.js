import { projet } from './project-helpers'

const jsApps = [
  projet({
    id: 'projet-calculatrice-graphique',
    title: 'Calculatrice graphique',
    tagline: 'Trace une courbe sur un canvas',
    description:
      'Dessine la parabole f(x) = x² − 2x + 1 dans un canvas, avec axes, grille et courbe colorée.',
    trackId: 'javascript',
    moduleId: 'js-dom',
    level: 'Expert',
    difficulty: 5,
    hours: '2 h 30',
    icon: 'LineChart',
    gradient: 'linear-gradient(135deg,#facc15,#8b5cf6)',
    skills: ['canvas', 'contexte 2D', 'boucles', 'mathématiques'],
    brief: [
      'Un canvas de 600 × 360 avec un attribut width.',
      'Une fonction calculerY(x) qui renvoie x² − 2x + 1.',
      'Des axes horizontal et vertical.',
      'Une courbe tracée point par point.',
    ],
    steps: [
      'Récupère le contexte 2D du canvas.',
      'Écris calculerY et la conversion écran.',
      'Boucle sur les abscisses pour tracer la courbe.',
    ],
    tips: [
      'En canvas, l’axe Y descend : inverse la valeur.',
      'beginPath puis moveTo/lineTo pour une polyligne.',
      'Une grille légère aide à lire le graphique.',
    ],
    starter: {
      html: `<section class="graphe">
  <h1>Graphique de f(x) = x² − 2x + 1</h1>
  <canvas id="graphe" width="600" height="360"></canvas>
</section>`,
      css: `.graphe { max-width: 660px; margin: 24px auto; padding: 20px; border-radius: 20px; background: #0f172a; color: #fff; }
canvas { display: block; width: 100%; height: auto; border-radius: 12px; background: #111c33; }`,
      js: `const canvas = document.querySelector('#graphe');
const ctx = canvas.getContext('2d');

function calculerY(x) {
  return 0;
}`,
    },
    solution: {
      html: `<section class="graphe">
  <h1>Graphique de f(x) = x² − 2x + 1</h1>
  <canvas id="graphe" width="600" height="360"></canvas>
</section>`,
      css: `.graphe { max-width: 660px; margin: 24px auto; padding: 20px; border-radius: 20px; background: #0f172a; color: #fff; }
canvas { display: block; width: 100%; height: auto; border-radius: 12px; background: #111c33; }`,
      js: `const canvas = document.querySelector('#graphe');
const ctx = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;
const echelle = 18;
const origineX = W / 2;
const origineY = H / 2;

function calculerY(x) {
  return x * x - 2 * x + 1;
}

function toScreenX(x) { return origineX + x * echelle; }
function toScreenY(y) { return origineY - y * echelle; }

ctx.strokeStyle = '#1e293b';
ctx.lineWidth = 1;
for (let x = 0; x <= W; x += 30) {
  ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
}
for (let y = 0; y <= H; y += 30) {
  ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
}

ctx.strokeStyle = '#64748b';
ctx.beginPath();
ctx.moveTo(0, origineY); ctx.lineTo(W, origineY);
ctx.moveTo(origineX, 0); ctx.lineTo(origineX, H);
ctx.stroke();

ctx.strokeStyle = '#facc15';
ctx.lineWidth = 3;
ctx.beginPath();
for (let x = -12; x <= 12; x += 0.1) {
  const sx = toScreenX(x);
  const sy = toScreenY(calculerY(x));
  if (x === -12) ctx.moveTo(sx, sy);
  else ctx.lineTo(sx, sy);
}
ctx.stroke();`,
    },
    checks: [
      'sel|canvas',
      'attr|canvas|width',
      'code|getContext',
      'code|lineTo',
      'text|Graphique',
      { type: 'js', expr: 'calculerY(3)', expected: 4, label: 'f(3) = 4' },
      { type: 'js', expr: 'calculerY(0)', expected: 1, label: 'f(0) = 1' },
      { type: 'js', expr: 'calculerY(2)', expected: 1, label: 'f(2) = 1' },
    ],
  }),

  projet({
    id: 'projet-morpion',
    title: 'Morpion',
    tagline: 'Le jeu classique à deux joueurs',
    description:
      'Implémente un morpion complet : grille de 9 cases, alternance X/O, détection de victoire et message de statut.',
    trackId: 'javascript',
    moduleId: 'js-dom',
    level: 'Intermédiaire',
    difficulty: 3,
    hours: '2 h',
    icon: 'Grid3x3',
    gradient: 'linear-gradient(135deg,#facc15,#22c55e)',
    skills: ['matrices', 'jeu', 'DOM', 'algorithmes'],
    brief: [
      'Une grille de 9 cases générée en JavaScript.',
      'Alternance automatique entre X et O.',
      'Détection des lignes, colonnes et diagonales.',
      'Message de victoire ou de match nul.',
    ],
    steps: [
      'Écris verifierGagnant avec les 8 combinaisons.',
      'Gère le clic sur une case vide.',
      'Affiche le statut et bloque la partie terminée.',
    ],
    tips: [
      'Les 8 combinaisons gagnantes couvrent 3 lignes, 3 colonnes et 2 diagonales.',
      'Une case déjà jouée ne doit pas changer.',
      'Le match nul arrive quand 9 cases sont remplies sans gagnant.',
    ],
    starter: {
      html: `<section class="morpion">
  <h1>Morpion</h1>
  <p id="statut">Au tour de X</p>
  <div class="grille" id="grille"></div>
</section>`,
      css: `.morpion { max-width: 360px; margin: 24px auto; text-align: center; }
.grille { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 16px; }
.case { aspect-ratio: 1; display: grid; place-items: center; border: 0; border-radius: 12px; background: #e2e8f0; font-size: 40px; font-weight: 800; cursor: pointer; }
.case:hover { background: #cbd5e1; }`,
      js: `let grille = ['', '', '', '', '', '', '', '', ''];
let joueur = 'X';

function verifierGagnant(cases) {
  return null;
}

const affichage = document.querySelector('#grille');
const statut = document.querySelector('#statut');`,
    },
    solution: {
      html: `<section class="morpion">
  <h1>Morpion</h1>
  <p id="statut">Au tour de X</p>
  <div class="grille" id="grille"></div>
</section>`,
      css: `.morpion { max-width: 360px; margin: 24px auto; text-align: center; }
.grille { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 16px; }
.case { aspect-ratio: 1; display: grid; place-items: center; border: 0; border-radius: 12px; background: #e2e8f0; font-size: 40px; font-weight: 800; cursor: pointer; }
.case:hover { background: #cbd5e1; }`,
      js: `let grille = ['', '', '', '', '', '', '', '', ''];
let joueur = 'X';
let termine = false;

function verifierGagnant(cases) {
  const lignes = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  for (let i = 0; i < lignes.length; i++) {
    const a = lignes[i][0];
    const b = lignes[i][1];
    const c = lignes[i][2];
    if (cases[a] && cases[a] === cases[b] && cases[a] === cases[c]) return cases[a];
  }
  return null;
}

const affichage = document.querySelector('#grille');
const statut = document.querySelector('#statut');

function rendre() {
  affichage.innerHTML = '';
  grille.forEach(function (valeur, index) {
    const bouton = document.createElement('button');
    bouton.className = 'case';
    bouton.textContent = valeur;
    bouton.addEventListener('click', function () {
      if (termine || grille[index]) return;
      grille[index] = joueur;
      const gagnant = verifierGagnant(grille);
      if (gagnant) {
        termine = true;
        statut.textContent = gagnant + ' gagne !';
      } else if (grille.every(function (c) { return c; })) {
        termine = true;
        statut.textContent = 'Match nul';
      } else {
        joueur = joueur === 'X' ? 'O' : 'X';
        statut.textContent = 'Au tour de ' + joueur;
      }
      rendre();
    });
    affichage.append(bouton);
  });
}

rendre();`,
    },
    checks: [
      'count|.case|9',
      'sel|#statut',
      'code|forEach',
      'text|Au tour de X',
      { type: 'js', expr: "verifierGagnant(['X','X','X','','','','','',''])", expected: 'X', label: 'Victoire en ligne' },
      { type: 'js', expr: "verifierGagnant(['O','','','O','','','O','',''])", expected: 'O', label: 'Victoire en colonne' },
      { type: 'js', expr: "verifierGagnant(['X','O','X','X','O','O','O','X','X'])", expected: null, label: 'Match nul' },
      { type: 'js', expr: "verifierGagnant(['','','','','','','','',''])", expected: null, label: 'Partie vide' },
    ],
  }),

  projet({
    id: 'projet-memoire',
    title: 'Jeu de mémoire',
    tagline: 'Retourne les cartes et retrouve les paires',
    description:
      'Crée un jeu de mémoire de 16 cartes avec retournement, détection de paires, compteur d’essais et victoire.',
    trackId: 'javascript',
    moduleId: 'js-dom',
    level: 'Avancé',
    difficulty: 4,
    hours: '2 h 30',
    icon: 'Copy',
    gradient: 'linear-gradient(135deg,#facc15,#ec4899)',
    skills: ['mélange', 'état de jeu', 'setTimeout', 'DOM'],
    brief: [
      '16 cartes (8 paires) générées et mélangées.',
      'Retournement de deux cartes maximum.',
      'Les paires restent visibles, les autres se cachent.',
      'Un compteur d’essais et un message de victoire.',
      'La fonction estPaire(a, b) est testable.',
    ],
    steps: [
      'Génère les 8 paires puis mélange.',
      'Écris estPaire et la logique de sélection.',
      'Utilise setTimeout pour laisser voir les cartes.',
    ],
    tips: [
      'Deux cartes identiques ne sont une paire que si leurs id diffèrent.',
      'Bloque les clics pendant l’animation.',
      'Un tableau de cartes retournées simplifie l’état.',
    ],
    starter: {
      html: `<section class="memoire">
  <h1>Jeu de mémoire</h1>
  <p id="essais">Essais : 0</p>
  <div class="grille" id="grille"></div>
</section>`,
      css: `.memoire { max-width: 420px; margin: 24px auto; text-align: center; }
.grille { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 16px; }
.carte { aspect-ratio: 1; border: 0; border-radius: 10px; background: #0f766e; color: transparent; font-size: 28px; cursor: pointer; }
.carte.visible { background: #f8fafc; color: #0f172a; }`,
      js: `const icones = ['🍎', '🍌', '🍇', '🍓', '🥝', '🍍', '🥥', '🍒'];

function estPaire(carteA, carteB) {
  return false;
}

const grille = document.querySelector('#grille');
const essaisEl = document.querySelector('#essais');`,
    },
    solution: {
      html: `<section class="memoire">
  <h1>Jeu de mémoire</h1>
  <p id="essais">Essais : 0</p>
  <div class="grille" id="grille"></div>
</section>`,
      css: `.memoire { max-width: 420px; margin: 24px auto; text-align: center; }
.grille { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 16px; }
.carte { aspect-ratio: 1; border: 0; border-radius: 10px; background: #0f766e; color: transparent; font-size: 28px; cursor: pointer; }
.carte.visible { background: #f8fafc; color: #0f172a; }`,
      js: `const icones = ['🍎', '🍌', '🍇', '🍓', '🥝', '🍍', '🥥', '🍒'];

function estPaire(carteA, carteB) {
  return carteA.icone === carteB.icone && carteA.id !== carteB.id;
}

function melanger(liste) {
  const copie = liste.slice();
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copie[i];
    copie[i] = copie[j];
    copie[j] = temp;
  }
  return copie;
}

const cartes = melanger(icones.concat(icones).map(function (icone, index) {
  return { id: index, icone: icone };
}));

const grille = document.querySelector('#grille');
const essaisEl = document.querySelector('#essais');
let selection = [];
let essais = 0;
let bloque = false;
let trouvees = 0;

function rendre() {
  grille.innerHTML = '';
  cartes.forEach(function (carte) {
    const bouton = document.createElement('button');
    bouton.className = 'carte' + (carte.visible ? ' visible' : '');
    bouton.textContent = carte.icone;
    bouton.addEventListener('click', function () {
      if (bloque || carte.visible) return;
      carte.visible = true;
      selection.push(carte);
      rendre();
      if (selection.length === 2) {
        essais += 1;
        essaisEl.textContent = 'Essais : ' + essais;
        bloque = true;
        const paire = estPaire(selection[0], selection[1]);
        setTimeout(function () {
          if (paire) {
            trouvees += 1;
            if (trouvees === icones.length) essaisEl.textContent = 'Gagné en ' + essais + ' essais !';
          } else {
            selection[0].visible = false;
            selection[1].visible = false;
          }
          selection = [];
          bloque = false;
          rendre();
        }, 700);
      }
    });
    grille.append(bouton);
  });
}

rendre();`,
    },
    checks: [
      'count|.carte|16',
      'sel|#essais',
      'code|setTimeout',
      'text|Jeu de mémoire',
      { type: 'js', expr: "estPaire({ id: 1, icone: 'A' }, { id: 2, icone: 'A' })", expected: true, label: 'Deux cartes identiques' },
      { type: 'js', expr: "estPaire({ id: 1, icone: 'A' }, { id: 1, icone: 'A' })", expected: false, label: 'Même carte refusée' },
      { type: 'js', expr: "estPaire({ id: 1, icone: 'A' }, { id: 2, icone: 'B' })", expected: false, label: 'Icônes différentes' },
    ],
  }),

  projet({
    id: 'projet-galerie-filtrable',
    title: 'Galerie filtrable',
    tagline: 'Filtre un portfolio par catégorie',
    description:
      'Construis une galerie de six projets avec boutons de filtre Tout, Design, Code et Photo, et une fonction de filtrage testable.',
    trackId: 'javascript',
    moduleId: 'js-dom',
    level: 'Intermédiaire',
    difficulty: 3,
    hours: '1 h 30',
    icon: 'Filter',
    gradient: 'linear-gradient(135deg,#facc15,#22d3ee)',
    skills: ['filter', 'dataset', 'DOM', 'état actif'],
    brief: [
      'Six cartes avec data-cat.',
      'Quatre boutons de filtre.',
      'La catégorie Tout affiche tout.',
      'Le bouton actif est visuellement distinct.',
      'La fonction filtrer(items, categorie) est testable.',
    ],
    steps: [
      'Ajoute les cartes et leurs catégories.',
      'Écris la fonction filtrer.',
      'Masque les cartes non correspondantes au clic.',
    ],
    tips: [
      'dataset.cat lit l’attribut data-cat.',
      'filter renvoie un nouveau tableau.',
      'Une classe .actif suffit pour le bouton courant.',
    ],
    starter: {
      html: `<section class="galerie">
  <h1>Mes projets</h1>
  <div class="filtres">
    <button data-filtre="tout" class="actif">Tout</button>
    <button data-filtre="design">Design</button>
    <button data-filtre="code">Code</button>
    <button data-filtre="photo">Photo</button>
  </div>
  <div class="grille">
    <article class="item" data-cat="design">Carte produit</article>
    <article class="item" data-cat="code">Dashboard</article>
    <article class="item" data-cat="photo">Série urbaine</article>
    <article class="item" data-cat="design">Landing page</article>
    <article class="item" data-cat="code">Calculatrice</article>
    <article class="item" data-cat="photo">Portraits</article>
  </div>
</section>`,
      css: `.galerie { max-width: 720px; margin: 24px auto; padding: 24px; }
.filtres { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
.filtres button { padding: 8px 14px; border: 1px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.filtres button.actif { background: #0f766e; color: #fff; border-color: #0f766e; }
.grille { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.item { padding: 24px; border-radius: 14px; background: #f1f5f9; text-align: center; font-weight: 700; }`,
      js: `function filtrer(items, categorie) {
  return items;
}`,
    },
    solution: {
      html: `<section class="galerie">
  <h1>Mes projets</h1>
  <div class="filtres">
    <button data-filtre="tout" class="actif">Tout</button>
    <button data-filtre="design">Design</button>
    <button data-filtre="code">Code</button>
    <button data-filtre="photo">Photo</button>
  </div>
  <div class="grille">
    <article class="item" data-cat="design">Carte produit</article>
    <article class="item" data-cat="code">Dashboard</article>
    <article class="item" data-cat="photo">Série urbaine</article>
    <article class="item" data-cat="design">Landing page</article>
    <article class="item" data-cat="code">Calculatrice</article>
    <article class="item" data-cat="photo">Portraits</article>
  </div>
</section>`,
      css: `.galerie { max-width: 720px; margin: 24px auto; padding: 24px; }
.filtres { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
.filtres button { padding: 8px 14px; border: 1px solid #cbd5e1; border-radius: 999px; background: #fff; cursor: pointer; }
.filtres button.actif { background: #0f766e; color: #fff; border-color: #0f766e; }
.grille { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.item { padding: 24px; border-radius: 14px; background: #f1f5f9; text-align: center; font-weight: 700; }`,
      js: `function filtrer(items, categorie) {
  if (categorie === 'tout') return items.slice();
  return items.filter(function (item) { return item.categorie === categorie; });
}

const cartes = Array.from(document.querySelectorAll('.item')).map(function (el) {
  return { el: el, categorie: el.dataset.cat };
});

const boutons = document.querySelectorAll('[data-filtre]');

boutons.forEach(function (bouton) {
  bouton.addEventListener('click', function () {
    boutons.forEach(function (b) { b.classList.remove('actif'); });
    bouton.classList.add('actif');
    const categorie = bouton.dataset.filtre;
    const visibles = filtrer(cartes, categorie);
    cartes.forEach(function (carte) {
      carte.el.style.display = visibles.indexOf(carte) === -1 ? 'none' : '';
    });
  });
});`,
    },
    checks: [
      'count|.item|6',
      'count|button|4',
      'sel|.item',
      'code|filter',
      'text|Mes projets',
      { type: 'js', expr: "filtrer([{ categorie: 'design' }, { categorie: 'code' }], 'code')", expected: [{ categorie: 'code' }], label: 'Filtre Code' },
      { type: 'js', expr: "filtrer([{ categorie: 'design' }, { categorie: 'code' }], 'tout')", expected: [{ categorie: 'design' }, { categorie: 'code' }], label: 'Tout conserve les éléments' },
    ],
  }),

  projet({
    id: 'projet-editeur-notes',
    title: 'Éditeur de notes',
    tagline: 'Écris, recherche et supprime tes notes',
    description:
      'Développe un mini éditeur de notes avec ajout, suppression, recherche instantanée et compteur.',
    trackId: 'javascript',
    moduleId: 'js-moderne',
    level: 'Avancé',
    difficulty: 4,
    hours: '2 h',
    icon: 'NotebookPen',
    gradient: 'linear-gradient(135deg,#facc15,#14b8a6)',
    skills: ['objets', 'search', 'DOM', 'événements input'],
    brief: [
      'Un champ titre, un textarea et un bouton Ajouter.',
      'Une liste de notes avec suppression.',
      'Une recherche qui filtre en direct.',
      'Une fonction rechercherNotes(notes, terme) testable.',
    ],
    steps: [
      'Construis le formulaire et la liste.',
      'Écris la fonction de recherche.',
      'Rebranche l’affichage à chaque ajout, suppression ou saisie.',
    ],
    tips: [
      'L’événement input réagit à chaque frappe.',
      'toLowerCase rend la recherche insensible à la casse.',
      'Un id incrémental simplifie la suppression.',
    ],
    starter: {
      html: `<section class="notes">
  <h1>Mes notes</h1>
  <form id="form">
    <input id="titre" placeholder="Titre de la note">
    <textarea id="contenu" placeholder="Contenu…"></textarea>
    <button type="submit">Ajouter</button>
  </form>
  <input id="recherche" placeholder="Rechercher…">
  <ul id="notes"></ul>
</section>`,
      css: `.notes { max-width: 560px; margin: 24px auto; padding: 24px; border-radius: 20px; background: #f8fafc; }
form { display: grid; gap: 8px; }
input, textarea { padding: 10px; border: 1px solid #cbd5e1; border-radius: 10px; font: inherit; }
textarea { min-height: 90px; resize: vertical; }
button { padding: 10px 14px; border: 0; border-radius: 10px; background: #0f766e; color: #fff; font-weight: 700; }
#recherche { width: 100%; margin: 16px 0; }
ul { list-style: none; padding: 0; display: grid; gap: 8px; }
li { padding: 12px; border-radius: 10px; background: #fff; }
li h2 { margin: 0 0 4px; font-size: 16px; }
li p { margin: 0 0 8px; color: #64748b; }
li button { background: #fee2e2; color: #b91c1c; padding: 6px 10px; }`,
      js: `const notes = [{ id: 1, titre: 'Bienvenue', contenu: 'Ma première note.' }];

function rechercherNotes(liste, terme) {
  return liste;
}`,
    },
    solution: {
      html: `<section class="notes">
  <h1>Mes notes</h1>
  <form id="form">
    <input id="titre" placeholder="Titre de la note">
    <textarea id="contenu" placeholder="Contenu…"></textarea>
    <button type="submit">Ajouter</button>
  </form>
  <input id="recherche" placeholder="Rechercher…">
  <ul id="notes"></ul>
</section>`,
      css: `.notes { max-width: 560px; margin: 24px auto; padding: 24px; border-radius: 20px; background: #f8fafc; }
form { display: grid; gap: 8px; }
input, textarea { padding: 10px; border: 1px solid #cbd5e1; border-radius: 10px; font: inherit; }
textarea { min-height: 90px; resize: vertical; }
button { padding: 10px 14px; border: 0; border-radius: 10px; background: #0f766e; color: #fff; font-weight: 700; }
#recherche { width: 100%; margin: 16px 0; }
ul { list-style: none; padding: 0; display: grid; gap: 8px; }
li { padding: 12px; border-radius: 10px; background: #fff; }
li h2 { margin: 0 0 4px; font-size: 16px; }
li p { margin: 0 0 8px; color: #64748b; }
li button { background: #fee2e2; color: #b91c1c; padding: 6px 10px; }`,
      js: `let notes = [{ id: 1, titre: 'Bienvenue', contenu: 'Ma première note.' }];
let prochainId = 2;

function rechercherNotes(liste, terme) {
  const recherche = terme.trim().toLowerCase();
  if (!recherche) return liste.slice();
  return liste.filter(function (note) {
    return note.titre.toLowerCase().includes(recherche) || note.contenu.toLowerCase().includes(recherche);
  });
}

const form = document.querySelector('#form');
const champTitre = document.querySelector('#titre');
const champContenu = document.querySelector('#contenu');
const champRecherche = document.querySelector('#recherche');
const liste = document.querySelector('#notes');

function rendre() {
  liste.innerHTML = '';
  rechercherNotes(notes, champRecherche.value).forEach(function (note) {
    const li = document.createElement('li');
    const titre = document.createElement('h2');
    titre.textContent = note.titre;
    const contenu = document.createElement('p');
    contenu.textContent = note.contenu;
    const suppr = document.createElement('button');
    suppr.textContent = 'Supprimer';
    suppr.addEventListener('click', function () {
      notes = notes.filter(function (n) { return n.id !== note.id; });
      rendre();
    });
    li.append(titre, contenu, suppr);
    liste.append(li);
  });
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  if (!champTitre.value.trim()) return;
  notes.unshift({ id: prochainId++, titre: champTitre.value.trim(), contenu: champContenu.value.trim() });
  champTitre.value = '';
  champContenu.value = '';
  rendre();
});

champRecherche.addEventListener('input', rendre);
rendre();`,
    },
    checks: [
      'sel|textarea',
      'sel|#notes',
      'sel|#recherche',
      'code|addEventListener',
      'text|Mes notes',
      { type: 'js', expr: "rechercherNotes([{ titre: 'HTML', contenu: 'balises' }, { titre: 'CSS', contenu: 'styles' }], 'css')", expected: [{ titre: 'CSS', contenu: 'styles' }], label: 'Recherche insensible à la casse' },
      { type: 'js', expr: "rechercherNotes([{ titre: 'HTML', contenu: 'balises' }, { titre: 'CSS', contenu: 'styles' }], '')", expected: [{ titre: 'HTML', contenu: 'balises' }, { titre: 'CSS', contenu: 'styles' }], label: 'Recherche vide = tout' },
    ],
  }),

  projet({
    id: 'projet-chatbot',
    title: 'Chatbot local',
    tagline: 'Un assistant à règles, sans API',
    description:
      'Crée un chatbot local qui répond à des mots-clés (bonjour, prix, html, aide) et affiche la conversation.',
    trackId: 'javascript',
    moduleId: 'js-moderne',
    level: 'Avancé',
    difficulty: 4,
    hours: '2 h',
    icon: 'Bot',
    gradient: 'linear-gradient(135deg,#facc15,#818cf8)',
    skills: ['chaînes', 'règles', 'DOM', 'conversation'],
    brief: [
      'Une zone de messages et un champ de saisie.',
      'Une fonction repondre(message) à règles.',
      'Réponses dédiées pour bonjour, prix, html et aide.',
      'Une réponse par défaut pour les messages inconnus.',
      'La conversation affiche les messages utilisateur et bot.',
    ],
    steps: [
      'Écris la fonction repondre avec des conditions.',
      'Construis l’interface de chat.',
      'Ajoute chaque message à la conversation.',
    ],
    tips: [
      'Normalise le message avec toLowerCase et trim.',
      'Un tableau de messages rend l’affichage simple.',
      'Prévois toujours une réponse par défaut.',
    ],
    starter: {
      html: `<section class="chat">
  <h1>InitiaBot</h1>
  <div id="messages"></div>
  <form id="chat">
    <input id="message" placeholder="Écris un message…" autocomplete="off">
    <button type="submit">Envoyer</button>
  </form>
</section>`,
      css: `.chat { max-width: 460px; margin: 24px auto; border-radius: 20px; overflow: hidden; background: #f8fafc; }
h1 { margin: 0; padding: 16px; background: #0f172a; color: #5eead4; font-size: 20px; }
#messages { display: grid; gap: 8px; padding: 16px; min-height: 220px; align-content: start; }
.bulle { max-width: 80%; padding: 10px 14px; border-radius: 14px; }
.bot { background: #e2e8f0; justify-self: start; }
.moi { background: #0f766e; color: #fff; justify-self: end; }
form { display: flex; gap: 8px; padding: 16px; background: #fff; }
input { flex: 1; padding: 10px; border: 1px solid #cbd5e1; border-radius: 10px; }
button { padding: 10px 14px; border: 0; border-radius: 10px; background: #0f766e; color: #fff; font-weight: 700; }`,
      js: `function repondre(message) {
  return 'Je n\\'ai pas compris.';
}

const messages = document.querySelector('#messages');
const form = document.querySelector('#chat');
const champ = document.querySelector('#message');`,
    },
    solution: {
      html: `<section class="chat">
  <h1>InitiaBot</h1>
  <div id="messages"></div>
  <form id="chat">
    <input id="message" placeholder="Écris un message…" autocomplete="off">
    <button type="submit">Envoyer</button>
  </form>
</section>`,
      css: `.chat { max-width: 460px; margin: 24px auto; border-radius: 20px; overflow: hidden; background: #f8fafc; }
h1 { margin: 0; padding: 16px; background: #0f172a; color: #5eead4; font-size: 20px; }
#messages { display: grid; gap: 8px; padding: 16px; min-height: 220px; align-content: start; }
.bulle { max-width: 80%; padding: 10px 14px; border-radius: 14px; }
.bot { background: #e2e8f0; justify-self: start; }
.moi { background: #0f766e; color: #fff; justify-self: end; }
form { display: flex; gap: 8px; padding: 16px; background: #fff; }
input { flex: 1; padding: 10px; border: 1px solid #cbd5e1; border-radius: 10px; }
button { padding: 10px 14px; border: 0; border-radius: 10px; background: #0f766e; color: #fff; font-weight: 700; }`,
      js: `function repondre(message) {
  const texte = message.trim().toLowerCase();
  if (texte.includes('bonjour') || texte.includes('salut')) return "Bonjour ! Comment puis-je t'aider ?";
  if (texte.includes('prix')) return "L'accès est gratuit, pour toujours.";
  if (texte.includes('html')) return 'HTML structure le contenu de la page.';
  if (texte.includes('aide')) return 'Essaie « bonjour », « prix » ou « html ».';
  return "Je n'ai pas compris. Essaie « bonjour », « prix » ou « html ».";
}

const messages = document.querySelector('#messages');
const form = document.querySelector('#chat');
const champ = document.querySelector('#message');

function ajouter(texte, role) {
  const bulle = document.createElement('div');
  bulle.className = 'bulle ' + role;
  bulle.textContent = texte;
  messages.append(bulle);
  messages.scrollTop = messages.scrollHeight;
}

ajouter("Bonjour ! Je suis InitiaBot. Pose-moi une question.", 'bot');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  if (!champ.value.trim()) return;
  ajouter(champ.value, 'moi');
  ajouter(repondre(champ.value), 'bot');
  champ.value = '';
});`,
    },
    checks: [
      'sel|#messages',
      'sel|#message',
      'code|addEventListener',
      'text|InitiaBot',
      { type: 'js', expr: "repondre('bonjour')", expected: "Bonjour ! Comment puis-je t'aider ?", label: 'Salutation' },
      { type: 'js', expr: "repondre('PRIX')", expected: "L'accès est gratuit, pour toujours.", label: 'Question prix' },
      { type: 'js', expr: "repondre('html')", expected: 'HTML structure le contenu de la page.', label: 'Question HTML' },
      { type: 'js', expr: "repondre('bonjour') === repondre('salut')", expected: true, label: 'Deux salutations couvertes' },
    ],
  }),
]

export default jsApps
