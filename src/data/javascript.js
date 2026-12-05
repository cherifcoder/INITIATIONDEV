import { makeModule, lesson, p, h, code, list, tip, warn, demo, ex, q } from './helpers'

const jx = (title, difficulty, instructions, starter, solution, tests, extra = {}) =>
  ex(title, difficulty, instructions, starter, solution, [], {
    language: 'javascript',
    tests,
    ...extra,
  })

const test = (expr, expected, label) => ({ expr, expected, label })

const track = {
  id: 'javascript',
  title: 'JavaScript',
  subtitle: 'La logique et l’interactivité',
  icon: 'Braces',
  color: '#facc15',
  gradient: 'linear-gradient(135deg,#facc15,#f97316)',
  description:
    'Des variables aux APIs asynchrones : programme, manipule le DOM et construis des applications interactives.',
  level: 'Débutant → Expert',
  hours: '12 h',
  modules: [
    makeModule({
      id: 'js-bases',
      title: 'Bases JavaScript',
      level: 'Débutant',
      duration: '4 h',
      icon: 'Variable',
      description:
        'Variables, types, conditions, boucles, fonctions, tableaux et objets : le vocabulaire indispensable.',
      objectives: [
        'Déclarer et manipuler des variables',
        'Écrire des conditions et des boucles',
        'Créer des fonctions réutilisables',
        'Transformer des tableaux et objets',
      ],
      projectId: 'projet-calculatrice',
      lessons: [
        lesson('Variables, types et opérateurs', '24 min', [
          p('JavaScript est un langage dynamique. `const` est la valeur par défaut, `let` quand la valeur doit changer, `var` appartient au passé.'),
          code('javascript', `const prenom = "Ada";
let score = 0;
score += 10;

const estConnecte = true;
const prix = 19.99;
const tags = ["html", "css", "js"];
const profil = { nom: "Ada", niveau: "expert" };

console.log(\`\${prenom} a \${score} points\`);`, 'Types de base'),
          list([
            '`string`, `number`, `boolean`, `null`, `undefined`, `object`, `symbol`, `bigint`.',
            '`===` compare valeur et type : préfère-le à `==`.',
            '`??` renvoie la droite seulement si la gauche est `null` ou `undefined`.',
            '`?.` évite les erreurs sur une propriété potentiellement absente.',
          ]),
          warn('`NaN` est un number. Utilise `Number.isNaN()` pour le tester.'),
        ]),
        lesson('Conditions, boucles et fonctions', '26 min', [
          p('Les conditions prennent des décisions, les boucles répètent, les fonctions encapsulent une logique réutilisable.'),
          code('javascript', `function mention(note) {
  if (note >= 16) return "Excellent";
  if (note >= 12) return "Bien";
  if (note >= 10) return "Passable";
  return "Insuffisant";
}

for (let i = 1; i <= 5; i += 1) {
  console.log(i);
}

const total = [1, 2, 3].reduce((somme, n) => somme + n, 0);`, 'Fonction et boucle'),
          list([
            'Une fonction pure retourne toujours le même résultat pour les mêmes entrées.',
            '`return` arrête immédiatement la fonction.',
            '`for...of` parcourt les valeurs, `for...in` parcourt les clés.',
          ]),
          tip('Donne à tes fonctions un nom qui décrit l’action : `calculerTotal`, `estValide`, `filtrerActifs`.'),
        ]),
        lesson('Tableaux, objets et méthodes', '28 min', [
          p('Les méthodes de tableau transforment les données sans boucle manuelle. `map`, `filter` et `reduce` couvrent la majorité des besoins.'),
          code('javascript', `const prix = [12, 8, 25, 4];

const ttc = prix.map((p) => p * 1.2);
const petits = prix.filter((p) => p < 10);
const total = prix.reduce((somme, p) => somme + p, 0);

const utilisateur = { nom: "Ada", ville: "Londres" };
const { nom, ville } = utilisateur;
const copie = { ...utilisateur, actif: true };`, 'Transformations courantes'),
          list([
            '`map` retourne un nouveau tableau de même longueur.',
            '`filter` retourne un sous-tableau.',
            '`reduce` agrège en une seule valeur.',
            '`find` retourne le premier élément correspondant.',
          ]),
          demo(
            `<h2>Mini calculatrice de panier</h2><ul id="panier"></ul><p id="total"></p>`,
            `body{font-family:Inter,sans-serif;padding:24px;background:#0b1120;color:#e2e8f0}
h2{font-family:Sora,sans-serif}li{padding:6px 0;border-bottom:1px solid #1e293b}
#total{font-weight:700;color:#b6f36a;font-size:20px}`,
            `const articles = [{ nom: "Clavier", prix: 79 }, { nom: "Souris", prix: 39 }, { nom: "Écran", prix: 219 }];
document.querySelector("#panier").innerHTML = articles.map((a) => \`<li>\${a.nom} — \${a.prix} €</li>\`).join("");
const total = articles.reduce((s, a) => s + a.prix, 0);
document.querySelector("#total").textContent = \`Total : \${total} €\`;`,
            'Tableaux en action',
          ),
        ]),
      ],
      exercises: [
        jx('Ma première constante', 1, 'Déclare une constante `prenom` contenant « Ada ».', `// Déclare la constante\n`, `const prenom = "Ada";`, [test('prenom', 'Ada', 'prenom vaut "Ada"')], { hint: 'const nom = valeur;' }),
        jx('Addition', 1, 'Écris une fonction `addition(a, b)` qui retourne la somme.', `function addition(a, b) {\n  // TODO\n}\n`, `function addition(a, b) {\n  return a + b;\n}`, [test('addition(2, 3)', 5, '2 + 3 = 5'), test('addition(-1, 1)', 0, '-1 + 1 = 0'), test('addition(10, 5)', 15, '10 + 5 = 15')], { hint: 'L’opérateur + additionne deux nombres.' }),
        jx('Pair ou impair', 1, 'Écris `estPair(n)` qui retourne `true` si le nombre est pair, sinon `false`.', `function estPair(n) {\n  // TODO\n}\n`, `function estPair(n) {\n  return n % 2 === 0;\n}`, [test('estPair(2)', true, '2 est pair'), test('estPair(3)', false, '3 est impair'), test('estPair(0)', true, '0 est pair')], { hint: 'Le reste de la division par 2 vaut 0 pour un nombre pair.' }),
        jx('Saluer avec un template literal', 1, 'Écris `saluer(prenom)` qui retourne `Bonjour, Ada !`.', `function saluer(prenom) {\n  // TODO\n}\n`, `function saluer(prenom) {\n  return \`Bonjour, \${prenom} !\`;\n}`, [test('saluer("Ada")', 'Bonjour, Ada !', 'Salutation correcte'), test('saluer("Linus")', 'Bonjour, Linus !', 'Fonctionne avec un autre prénom')], { hint: 'Utilise les backticks et ${...}.' }),
        jx('Tableau de fruits', 1, 'Déclare un tableau `fruits` contenant pomme, banane et cerise.', `// Déclare le tableau\n`, `const fruits = ["pomme", "banane", "cerise"];`, [test('fruits.length', 3, 'Trois fruits'), test('fruits[0]', 'pomme', 'Premier fruit'), test('fruits[2]', 'cerise', 'Dernier fruit')], { hint: 'Un tableau s’écrit avec des crochets et des virgules.' }),
        jx('Doubler les nombres', 1, 'Écris `doubler(nombres)` qui retourne un tableau où chaque nombre est multiplié par 2.', `function doubler(nombres) {\n  // TODO\n}\n`, `function doubler(nombres) {\n  return nombres.map((n) => n * 2);\n}`, [test('doubler([1, 2, 3])', [2, 4, 6], 'Chaque valeur est doublée'), test('doubler([])', [], 'Tableau vide')], { hint: 'map retourne un nouveau tableau.' }),
        jx('Filtrer les pairs', 1, 'Écris `garderPairs(nombres)` qui retourne uniquement les nombres pairs.', `function garderPairs(nombres) {\n  // TODO\n}\n`, `function garderPairs(nombres) {\n  return nombres.filter((n) => n % 2 === 0);\n}`, [test('garderPairs([1, 2, 3, 4])', [2, 4], 'Seuls les pairs restent'), test('garderPairs([5, 7])', [], 'Aucun pair')], { hint: 'filter garde les éléments pour lesquels le callback retourne true.' }),
        jx('Somme d’un tableau', 1, 'Écris `somme(nombres)` qui retourne la somme de tous les nombres.', `function somme(nombres) {\n  // TODO\n}\n`, `function somme(nombres) {\n  return nombres.reduce((total, n) => total + n, 0);\n}`, [test('somme([1, 2, 3])', 6, '1 + 2 + 3 = 6'), test('somme([])', 0, 'Somme vide = 0')], { hint: 'reduce prend une valeur initiale, ici 0.' }),
        jx('Compter jusqu’à', 2, 'Écris `compterJusqua(n)` qui retourne `[1, 2, ..., n]`.', `function compterJusqua(n) {\n  // TODO\n}\n`, `function compterJusqua(n) {\n  const resultat = [];\n  for (let i = 1; i <= n; i += 1) {\n    resultat.push(i);\n  }\n  return resultat;\n}`, [test('compterJusqua(5)', [1, 2, 3, 4, 5], 'Compte jusqu’à 5'), test('compterJusqua(1)', [1], 'Compte jusqu’à 1')], { hint: 'Crée un tableau vide puis pousse chaque nombre dans la boucle.' }),
        jx('Mention automatique', 2, 'Écris `mention(note)` : 16+ → « Excellent », 12+ → « Bien », 10+ → « Passable », sinon « Insuffisant ».', `function mention(note) {\n  // TODO\n}\n`, `function mention(note) {\n  if (note >= 16) return "Excellent";\n  if (note >= 12) return "Bien";\n  if (note >= 10) return "Passable";\n  return "Insuffisant";\n}`, [test('mention(18)', 'Excellent', '18 → Excellent'), test('mention(14)', 'Bien', '14 → Bien'), test('mention(10)', 'Passable', '10 → Passable'), test('mention(8)', 'Insuffisant', '8 → Insuffisant')], { hint: 'L’ordre des conditions compte : commence par le cas le plus élevé.' }),
        jx('Jour de la semaine', 2, 'Écris `jourSemaine(n)` avec un `switch` : 1 → Lundi, 2 → Mardi, 3 → Mercredi, sinon « Inconnu ».', `function jourSemaine(n) {\n  // TODO\n}\n`, `function jourSemaine(n) {\n  switch (n) {\n    case 1: return "Lundi";\n    case 2: return "Mardi";\n    case 3: return "Mercredi";\n    default: return "Inconnu";\n  }\n}`, [test('jourSemaine(1)', 'Lundi', '1 → Lundi'), test('jourSemaine(3)', 'Mercredi', '3 → Mercredi'), test('jourSemaine(9)', 'Inconnu', 'Valeur inconnue')], { hint: 'N’oublie pas le return dans chaque case, ou utilise break.' }),
        jx('Objet utilisateur', 2, 'Déclare `utilisateur` avec `nom: "Ada"` et `age: 36`.', `// Déclare l'objet\n`, `const utilisateur = { nom: "Ada", age: 36 };`, [test('utilisateur.nom', 'Ada', 'nom correct'), test('utilisateur.age', 36, 'age correct')], { hint: 'Un objet utilise des paires clé: valeur.' }),
        jx('Destructuring', 2, 'À partir de `utilisateur = {nom:"Ada", age:36}`, extrais `nom` et `age` avec la déstructuration.', `const utilisateur = { nom: "Ada", age: 36 };\n// Déstructure ici\n`, `const utilisateur = { nom: "Ada", age: 36 };\nconst { nom, age } = utilisateur;`, [test('nom', 'Ada', 'nom extrait'), test('age', 36, 'age extrait')], { hint: 'const { nom, age } = objet;' }),
        jx('Inverser une chaîne', 2, 'Écris `inverser(texte)` qui retourne le texte à l’envers.', `function inverser(texte) {\n  // TODO\n}\n`, `function inverser(texte) {\n  return texte.split("").reverse().join("");\n}`, [test('inverser("abc")', 'cba', '"abc" → "cba"'), test('inverser("InitiaDev")', 'veDaitinI', 'Inversion complète')], { hint: 'split → reverse → join.' }),
        jx('Arrondir', 2, 'Écris `arrondir(n)` qui retourne l’entier le plus proche.', `function arrondir(n) {\n  // TODO\n}\n`, `function arrondir(n) {\n  return Math.round(n);\n}`, [test('arrondir(4.7)', 5, '4.7 → 5'), test('arrondir(4.2)', 4, '4.2 → 4')], { hint: 'Math.round arrondit à l’entier le plus proche.' }),
        jx('Sérialiser en JSON', 2, 'Écris `serialiser(objet)` qui retourne la version JSON sous forme de chaîne.', `function serialiser(objet) {\n  // TODO\n}\n`, `function serialiser(objet) {\n  return JSON.stringify(objet);\n}`, [test('serialiser({ a: 1 })', '{"a":1}', 'Objet sérialisé'), test('serialiser([1, 2])', '[1,2]', 'Tableau sérialisé')], { hint: 'JSON.stringify convertit, JSON.parse lit.' }),
        jx('Ternaire', 2, 'Écris `taille(n)` : retourne « grand » si n >= 10, sinon « petit », avec un opérateur ternaire.', `function taille(n) {\n  // TODO\n}\n`, `function taille(n) {\n  return n >= 10 ? "grand" : "petit";\n}`, [test('taille(10)', 'grand', '10 → grand'), test('taille(9)', 'petit', '9 → petit')], { hint: 'condition ? valeurSiVrai : valeurSiFaux' }),
        jx('Division sécurisée', 3, 'Écris `diviser(a, b)` qui lance une erreur si b vaut 0, sinon retourne a / b.', `function diviser(a, b) {\n  // TODO\n}\n`, `function diviser(a, b) {\n  if (b === 0) throw new Error("Division par zéro");\n  return a / b;\n}`, [test('diviser(10, 2)', 5, '10 / 2 = 5'), test('(() => { try { diviser(1, 0); return false; } catch (e) { return true; } })()', true, 'Une erreur est bien lancée')], { hint: 'throw new Error("message") interrompt la fonction.' }),
        jx('Statistiques', 4, 'Écris `statistiques(nombres)` qui retourne `{ min, max, moyenne }`.', `function statistiques(nombres) {\n  // TODO\n}\n`, `function statistiques(nombres) {\n  const min = Math.min(...nombres);\n  const max = Math.max(...nombres);\n  const moyenne = nombres.reduce((s, n) => s + n, 0) / nombres.length;\n  return { min, max, moyenne };\n}`, [test('statistiques([1, 2, 3, 4])', { min: 1, max: 4, moyenne: 2.5 }, 'Statistiques correctes'), test('statistiques([10])', { min: 10, max: 10, moyenne: 10 }, 'Cas à une valeur')], { hint: 'Utilise Math.min, Math.max et reduce.' }),
        jx('Défi : FizzBuzz', 5, 'Écris `fizzbuzz(n)` qui retourne un tableau de 1 à n : multiples de 3 → « Fizz », de 5 → « Buzz », des deux → « FizzBuzz », sinon le nombre.', `function fizzbuzz(n) {\n  // TODO\n}\n`, `function fizzbuzz(n) {\n  const resultat = [];\n  for (let i = 1; i <= n; i += 1) {\n    if (i % 15 === 0) resultat.push("FizzBuzz");\n    else if (i % 3 === 0) resultat.push("Fizz");\n    else if (i % 5 === 0) resultat.push("Buzz");\n    else resultat.push(i);\n  }\n  return resultat;\n}`, [test('fizzbuzz(5)', [1, 2, 'Fizz', 4, 'Buzz'], 'FizzBuzz jusqu’à 5'), test('fizzbuzz(15)[14]', 'FizzBuzz', '15 → FizzBuzz'), test('fizzbuzz(3)[2]', 'Fizz', '3 → Fizz')], { hint: 'Teste d’abord les multiples de 15.' }),
        jx('Défi : aplatir un tableau', 5, 'Écris `aplatir(tableau)` qui transforme `[[1,2],[3],[4,5]]` en `[1,2,3,4,5]` sans utiliser `flat`.', `function aplatir(tableau) {\n  // TODO\n}\n`, `function aplatir(tableau) {\n  return tableau.reduce((acc, sousTableau) => acc.concat(sousTableau), []);\n}`, [test('aplatir([[1, 2], [3], [4, 5]])', [1, 2, 3, 4, 5], 'Tableau aplati'), test('aplatir([])', [], 'Tableau vide')], { hint: 'reduce + concat, ou une boucle imbriquée.' }),
      ],
      quiz: [
        q('Quel mot-clé déclare une constante ?', ['var', 'let', 'const', 'static'], 2, 'const empêche la réaffectation de la variable.'),
        q('Que retourne 7 % 2 ?', ['3', '1', '2', '0'], 1, 'Le modulo retourne le reste de la division.'),
        q('Quelle méthode transforme chaque élément d’un tableau ?', ['filter', 'map', 'reduce', 'find'], 1, 'map retourne un nouveau tableau transformé.'),
        q('Quelle méthode agrège un tableau en une valeur ?', ['map', 'filter', 'reduce', 'forEach'], 2, 'reduce accumule une valeur.'),
        q('Quel opérateur compare valeur et type ?', ['==', '=', '===', '!='], 2, '=== est l’égalité stricte.'),
        q('Quelle syntaxe écrit une chaîne avec interpolation ?', ['"Bonjour " + nom', "'Bonjour ${nom}'", '`Bonjour ${nom}`', 'Bonjour(nom)'], 2, 'Les template literals utilisent des backticks.'),
      ],
    }),
    makeModule({
      id: 'js-dom',
      title: 'DOM & événements',
      level: 'Intermédiaire',
      duration: '4 h',
      icon: 'MousePointerClick',
      description:
        'Sélectionne, modifie et anime la page : événements, formulaires, composants interactifs et stockage local.',
      objectives: [
        'Sélectionner et modifier des éléments',
        'Créer et supprimer des nœuds',
        'Gérer les événements utilisateur',
        'Construire des composants interactifs',
      ],
      projectId: 'projet-todo',
      lessons: [
        lesson('Sélectionner et modifier le DOM', '24 min', [
          p('Le DOM est la représentation en mémoire de la page. `querySelector` retourne le premier élément correspondant, `querySelectorAll` une NodeList.'),
          code('javascript', `const titre = document.querySelector("#titre");
titre.textContent = "Bienvenue !";

const cartes = document.querySelectorAll(".carte");
cartes.forEach((carte) => carte.classList.add("visible"));

const bouton = document.createElement("button");
bouton.textContent = "Cliquer";
bouton.type = "button";
document.querySelector("#actions").append(bouton);`, 'Manipulations essentielles'),
          list([
            '`textContent` pour du texte sûr, `innerHTML` pour du HTML (attention au XSS).',
            '`classList.add`, `remove`, `toggle`, `contains` gèrent les classes.',
            '`append` accepte du texte et des nœuds, `appendChild` uniquement des nœuds.',
          ]),
          warn('Ne construis jamais du HTML avec une entrée utilisateur sans échappement : risque d’injection XSS.'),
        ]),
        lesson('Événements et formulaires', '26 min', [
          p('Un événement relie l’utilisateur au code. `addEventListener` est la méthode moderne ; évite les attributs `onclick` dans le HTML.'),
          code('javascript', `const form = document.querySelector("#contact");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const donnees = new FormData(form);
  console.log(Object.fromEntries(donnees));
});

document.querySelector("#recherche").addEventListener("input", (event) => {
  filtrer(event.target.value);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") fermerModal();
});`, 'Écouteurs et formulaire'),
          list([
            '`event.preventDefault()` bloque le comportement par défaut.',
            '`event.target` est l’élément qui a déclenché l’événement.',
            'La délégation consiste à écouter sur un parent plutôt que sur chaque enfant.',
          ]),
          tip('Nomme tes fonctions d’écoute (`handleSubmit`, `handleInput`) : le code devient lisible et testable.'),
        ]),
        lesson('Composants interactifs et stockage', '28 min', [
          p('Avec un état local et des écouteurs, tu peux créer onglets, modales, compteurs, thèmes ou todo-lists.'),
          code('javascript', `let compteur = 0;
const affichage = document.querySelector("#compteur");

document.querySelector("#plus").addEventListener("click", () => {
  compteur += 1;
  affichage.textContent = compteur;
  localStorage.setItem("compteur", String(compteur));
});

const sauvegarde = localStorage.getItem("compteur");
if (sauvegarde) affichage.textContent = sauvegarde;`, 'Compteur persistant'),
          list([
            '`localStorage` stocke des chaînes : utilise `JSON.stringify` pour les objets.',
            'Le DOM doit être prêt avant la sélection : place le script en fin de body ou utilise `defer`.',
            'Un composant doit pouvoir se réinitialiser proprement.',
          ]),
          demo(
            `<h2>Compteur</h2>
<div class="counter"><button id="moins">−</button><span id="valeur">0</span><button id="plus">+</button></div>`,
            `body{font-family:Inter,sans-serif;padding:24px;background:#0f172a;color:#fff}
.counter{display:flex;align-items:center;gap:16px;margin-top:16px}
button{width:44px;height:44px;border-radius:12px;border:0;background:#b6f36a;font-size:22px;cursor:pointer}
#valeur{font:700 32px Sora,sans-serif;min-width:48px;text-align:center}`,
            `let valeur = 0;
const affichage = document.querySelector("#valeur");
document.querySelector("#plus").addEventListener("click", () => { valeur += 1; affichage.textContent = valeur; });
document.querySelector("#moins").addEventListener("click", () => { valeur -= 1; affichage.textContent = valeur; });`,
            'Compteur interactif',
          ),
        ]),
      ],
      exercises: [
        jx('Changer un titre', 1, 'Sélectionne `#titre` et remplace son texte par « Bienvenue ! ».', `// Modifie le titre\n`, `document.querySelector("#titre").textContent = "Bienvenue !";`, [test('document.querySelector("#titre").textContent', 'Bienvenue !', 'Le titre est modifié')], { previewHTML: '<h1 id="titre">Ancien titre</h1>', hint: 'textContent remplace le contenu texte.' }),
        jx('Compter les éléments', 1, 'Affiche dans `#resultat` le nombre d’éléments `.item` (il y en a trois).', `// Affiche le nombre\n`, `const nombre = document.querySelectorAll(".item").length;\ndocument.querySelector("#resultat").textContent = nombre;`, [test('document.querySelector("#resultat").textContent', '3', 'Le résultat vaut 3')], { previewHTML: '<ul><li class="item">A</li><li class="item">B</li><li class="item">C</li></ul><p id="resultat"></p>', hint: 'querySelectorAll().length compte les éléments.' }),
        jx('Ajouter une classe', 1, 'Ajoute la classe `actif` à `#carte`.', `// Ajoute la classe\n`, `document.querySelector("#carte").classList.add("actif");`, [test('document.querySelector("#carte").classList.contains("actif")', true, 'La classe actif est présente')], { previewHTML: '<div id="carte">Carte</div>', hint: 'classList.add("actif")' }),
        jx('Basculer une classe', 2, 'Au clic sur `#btn`, bascule la classe `open` sur `#box`.', `// Ajoute l'écouteur\n`, `document.querySelector("#btn").addEventListener("click", () => {\n  document.querySelector("#box").classList.toggle("open");\n});`, [test('(() => { const b = document.querySelector("#btn"); b.click(); return document.querySelector("#box").classList.contains("open"); })()', true, 'La classe est ajoutée au clic')], { previewHTML: '<button id="btn">Ouvrir</button><div id="box">Panneau</div>', hint: 'classList.toggle ajoute ou retire la classe.' }),
        jx('Créer un élément', 2, 'Ajoute un `li` avec le texte « Nouveau » dans `#liste`.', `// Ajoute un li\n`, `const li = document.createElement("li");\nli.textContent = "Nouveau";\ndocument.querySelector("#liste").append(li);`, [test('Array.from(document.querySelectorAll("#liste li")).some((li) => li.textContent === "Nouveau")', true, 'Le nouvel élément est présent')], { previewHTML: '<ul id="liste"><li>Existant</li></ul>', hint: 'createElement puis append.' }),
        jx('Supprimer un élément', 2, 'Supprime l’élément `.a-supprimer`.', `// Supprime l'élément\n`, `document.querySelector(".a-supprimer").remove();`, [test('document.querySelector(".a-supprimer") === null', true, 'L’élément est supprimé')], { previewHTML: '<p>Gardé</p><p class="a-supprimer">À supprimer</p>', hint: 'Element.remove() supprime l’élément du DOM.' }),
        jx('Mise à jour en direct', 2, 'Quand on tape dans `#nom`, affiche sa valeur dans `#sortie`.', `// Écoute l'événement input\n`, `const nom = document.querySelector("#nom");\nnom.addEventListener("input", () => {\n  document.querySelector("#sortie").textContent = nom.value;\n});`, [test('(() => { const n = document.querySelector("#nom"); n.value = "Ada"; n.dispatchEvent(new Event("input")); return document.querySelector("#sortie").textContent; })()', 'Ada', 'La sortie suit la saisie')], { previewHTML: '<label for="nom">Nom</label><input id="nom"><p>Sortie : <span id="sortie"></span></p>', hint: 'L’événement input se déclenche à chaque frappe.' }),
        jx('Formulaire sans rechargement', 2, 'Sur `#form`, écoute `submit`, empêche le rechargement et affiche « Envoyé » dans `#statut`.', `// Gère la soumission\n`, `document.querySelector("#form").addEventListener("submit", (event) => {\n  event.preventDefault();\n  document.querySelector("#statut").textContent = "Envoyé";\n});`, [test('(() => { const f = document.querySelector("#form"); f.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })); return document.querySelector("#statut").textContent; })()', 'Envoyé', 'Le message est affiché')], { previewHTML: '<form id="form"><input name="email" type="email"><button>Soumettre</button></form><p id="statut"></p>', hint: 'event.preventDefault() bloque l’envoi réel.' }),
        jx('Compteur de clics', 2, 'À chaque clic sur `#btn`, incrémente `#compteur`.', `let total = 0;\n// Ajoute l'écouteur\n`, `let total = 0;\ndocument.querySelector("#btn").addEventListener("click", () => {\n  total += 1;\n  document.querySelector("#compteur").textContent = total;\n});`, [test('(() => { const b = document.querySelector("#btn"); b.click(); b.click(); return document.querySelector("#compteur").textContent; })()', '2', 'Deux clics → 2')], { previewHTML: '<button id="btn">Cliquer</button><p>Total : <span id="compteur">0</span></p>', hint: 'Incrémente puis mets à jour le texte.' }),
        jx('Mode sombre', 3, 'Au clic sur `#theme`, bascule la classe `dark` sur `body`.', `// Bascule le thème\n`, `document.querySelector("#theme").addEventListener("click", () => {\n  document.body.classList.toggle("dark");\n});`, [test('(() => { document.querySelector("#theme").click(); return document.body.classList.contains("dark"); })()', true, 'Le thème sombre est activé')], { previewHTML: '<button id="theme">Changer de thème</button><p>Contenu</p>', previewCSS: 'body.dark{background:#0f172a;color:#fff}', hint: 'document.body est accessible directement.' }),
        jx('Onglets simples', 3, 'Au clic sur `.tab`, retire `actif` de tous les onglets, ajoute-le au cliqué, puis affiche le panneau correspondant via `data-panel`.', `// Gère les onglets\n`, `document.querySelectorAll(".tab").forEach((tab) => {\n  tab.addEventListener("click", () => {\n    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("actif"));\n    document.querySelectorAll(".panel").forEach((p) => p.hidden = true);\n    tab.classList.add("actif");\n    document.querySelector("#" + tab.dataset.panel).hidden = false;\n  });\n});`, [test('(() => { const tabs = document.querySelectorAll(".tab"); tabs[1].click(); return document.querySelector("#p2").hidden === false && tabs[1].classList.contains("actif"); })()', true, 'Le deuxième onglet est actif')], { previewHTML: '<div class="tabs"><button class="tab actif" data-panel="p1">Un</button><button class="tab" data-panel="p2">Deux</button></div><div id="p1" class="panel">Panneau 1</div><div id="p2" class="panel" hidden>Panneau 2</div>', hint: 'data-panel contient l’id du panneau à afficher.' }),
        jx('Modale accessible', 3, 'Au clic sur `#ouvrir`, passe l’attribut `open` sur `#modale` ; au clic sur `#fermer`, retire-le.', `// Gère la modale\n`, `document.querySelector("#ouvrir").addEventListener("click", () => {\n  document.querySelector("#modale").setAttribute("open", "");\n});\ndocument.querySelector("#fermer").addEventListener("click", () => {\n  document.querySelector("#modale").removeAttribute("open");\n});`, [test('(() => { document.querySelector("#ouvrir").click(); const ouvert = document.querySelector("#modale").hasAttribute("open"); document.querySelector("#fermer").click(); return ouvert && !document.querySelector("#modale").hasAttribute("open"); })()', true, 'La modale s’ouvre puis se ferme')], { previewHTML: '<button id="ouvrir">Ouvrir</button><dialog id="modale"><p>Contenu</p><button id="fermer">Fermer</button></dialog>', hint: 'setAttribute et removeAttribute fonctionnent aussi pour open.' }),
        jx('Valider un email', 3, 'Écris `emailValide(email)` qui retourne true si le format est valide.', `function emailValide(email) {\n  // TODO\n}\n`, `function emailValide(email) {\n  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);\n}`, [test('emailValide("ada@exemple.fr")', true, 'Email valide'), test('emailValide("ada@")', false, 'Email invalide'), test('emailValide("pas un email")', false, 'Espaces refusés')], { hint: 'Une expression régulière simple suffit pour ce test.' }),
        jx('Filtrer une liste', 3, 'Écris `filtrer(items, requete)` qui retourne les éléments dont le texte contient la requête, sans tenir compte de la casse.', `function filtrer(items, requete) {\n  // TODO\n}\n`, `function filtrer(items, requete) {\n  const q = requete.toLowerCase();\n  return items.filter((item) => item.toLowerCase().includes(q));\n}`, [test('filtrer(["HTML", "CSS", "JavaScript"], "css")', ['CSS'], 'Filtre CSS'), test('filtrer(["HTML", "CSS"], "")', ['HTML', 'CSS'], 'Requête vide')], { hint: 'toLowerCase des deux côtés avant includes.' }),
        jx('Fermer avec Échap', 3, 'Quand on appuie sur Échap, masque `#panneau` en ajoutant l’attribut `hidden`.', `// Écoute le clavier\n`, `document.addEventListener("keydown", (event) => {\n  if (event.key === "Escape") {\n    document.querySelector("#panneau").setAttribute("hidden", "");\n  }\n});`, [test('(() => { document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })); return document.querySelector("#panneau").hasAttribute("hidden"); })()', true, 'Le panneau est masqué')], { previewHTML: '<div id="panneau">Panneau</div>', hint: 'event.key vaut "Escape".' }),
        jx('Délégation d’événement', 4, 'Écoute les clics sur `#liste` et incrémente `#total` quand la cible est un `button`.', `let total = 0;\n// Délègue l'événement\n`, `let total = 0;\ndocument.querySelector("#liste").addEventListener("click", (event) => {\n  if (event.target.matches("button")) {\n    total += 1;\n    document.querySelector("#total").textContent = total;\n  }\n});`, [test('(() => { document.querySelectorAll("#liste button")[0].click(); document.querySelectorAll("#liste button")[1].click(); return document.querySelector("#total").textContent; })()', '2', 'Deux boutons cliqués')], { previewHTML: '<div id="liste"><button>Un</button><button>Deux</button></div><p>Total : <span id="total">0</span></p>', hint: 'event.target.matches("button") vérifie la cible.' }),
        jx('Carrousel', 4, 'Au clic sur `#suivant`, passe à l’image suivante (classe `active` sur le bon slide, en boucle).', `// Carrousel\n`, `const slides = document.querySelectorAll(".slide");\nlet index = 0;\ndocument.querySelector("#suivant").addEventListener("click", () => {\n  slides[index].classList.remove("active");\n  index = (index + 1) % slides.length;\n  slides[index].classList.add("active");\n});`, [test('(() => { document.querySelector("#suivant").click(); return document.querySelectorAll(".slide")[1].classList.contains("active"); })()', true, 'Le deuxième slide est actif')], { previewHTML: '<div class="slides"><div class="slide active">1</div><div class="slide">2</div><div class="slide">3</div></div><button id="suivant">Suivant</button>', hint: 'Le modulo permet de revenir au début.' }),
        jx('Todo-list', 4, 'Au clic sur `#ajouter`, crée un `li` avec la valeur de `#tache` dans `#taches`, puis vide le champ.', `// Ajoute une tâche\n`, `document.querySelector("#ajouter").addEventListener("click", () => {\n  const input = document.querySelector("#tache");\n  if (!input.value.trim()) return;\n  const li = document.createElement("li");\n  li.textContent = input.value;\n  document.querySelector("#taches").append(li);\n  input.value = "";\n});`, [test('(() => { const i = document.querySelector("#tache"); i.value = "Apprendre JS"; document.querySelector("#ajouter").click(); return document.querySelectorAll("#taches li").length; })()', 1, 'Une tâche est ajoutée'), test('document.querySelector("#tache").value', '', 'Le champ est vidé')], { previewHTML: '<input id="tache" placeholder="Nouvelle tâche"><button id="ajouter">Ajouter</button><ul id="taches"></ul>', hint: 'Crée le li, ajoute-le, puis vide input.value.' }),
        jx('Horloge', 5, 'Écris `heureActuelle(date)` qui retourne l’heure au format `HH:MM`, avec deux chiffres.', `function heureActuelle(date) {\n  // TODO\n}\n`, `function heureActuelle(date) {\n  const h = String(date.getHours()).padStart(2, "0");\n  const m = String(date.getMinutes()).padStart(2, "0");\n  return \`\${h}:\${m}\`;\n}`, [test('heureActuelle(new Date(2026, 0, 1, 9, 5))', '09:05', '9h05 → 09:05'), test('heureActuelle(new Date(2026, 0, 1, 23, 59))', '23:59', '23h59 → 23:59')], { hint: 'padStart(2, "0") ajoute le zéro manquant.' }),
        jx('Défi : mini dashboard', 5, 'Affiche dans `#total` la somme des `data-prix` des `.produit` et ajoute la classe `cher` aux produits à plus de 100 €.', `// Calcule et classe les produits\n`, `const produits = document.querySelectorAll(".produit");\nlet total = 0;\nproduits.forEach((produit) => {\n  const prix = Number(produit.dataset.prix);\n  total += prix;\n  if (prix > 100) produit.classList.add("cher");\n});\ndocument.querySelector("#total").textContent = total;`, [test('document.querySelector("#total").textContent', '240', 'Total = 240'), test('document.querySelectorAll(".produit.cher").length', 1, 'Un seul produit cher')], { previewHTML: '<ul><li class="produit" data-prix="80">Clavier</li><li class="produit" data-prix="160">Écran</li></ul><p>Total : <span id="total"></span></p>', hint: 'dataset.prix lit data-prix ; Number() convertit en nombre.' }),
      ],
      quiz: [
        q('Quelle méthode sélectionne le premier élément correspondant ?', ['getElementsByClassName', 'querySelector', 'querySelectorAll', 'getElementById'], 1, 'querySelector retourne le premier match ou null.'),
        q('Quelle propriété insère du texte sans interpréter le HTML ?', ['innerHTML', 'innerText', 'textContent', 'append'], 2, 'textContent est sûr et rapide pour du texte.'),
        q('Que fait event.preventDefault() ?', ['Supprime l’élément', 'Bloque le comportement par défaut', 'Arrête la propagation', 'Recharge la page'], 1, 'Il annule l’action native, par exemple l’envoi d’un formulaire.'),
        q('Quelle classe permet d’ajouter ou retirer une classe ?', ['styleList', 'classList', 'className.add', 'toggleClass'], 1, 'classList propose add, remove, toggle et contains.'),
        q('Où placer un script pour que le DOM soit prêt ?', ['Dans le head', 'Avant le body', 'En fin de body ou avec defer', 'Dans un commentaire'], 2, 'Le script doit s’exécuter après le HTML ou être différé.'),
        q('Quelle méthode crée un nouvel élément ?', ['document.newElement', 'document.createElement', 'document.append', 'document.querySelector'], 1, 'createElement construit un nœud détaché.'),
      ],
    }),
    makeModule({
      id: 'js-moderne',
      title: 'JS moderne, async & APIs',
      level: 'Expert',
      duration: '4 h',
      icon: 'Zap',
      description:
        'Arrow functions, modules, promesses, async/await, fetch, classes, closures et bonnes pratiques professionnelles.',
      objectives: [
        'Écrire du JavaScript moderne et lisible',
        'Gérer l’asynchrone sans callback hell',
        'Consommer une API avec fetch',
        'Structurer une application en modules',
      ],
      projectId: 'projet-meteo',
      lessons: [
        lesson('Syntaxe moderne', '24 min', [
          p('Les arrow functions, le spread, le rest, la déstructuration et les modules rendent le code plus concis. Attention à la lisibilité.'),
          code('javascript', `// module.js
export const PI = 3.14159;
export function aire(rayon) {
  return PI * rayon ** 2;
}

// app.js
import { aire } from "./module.js";

const nombres = [3, 1, 2];
const trie = [...nombres].sort((a, b) => a - b);
const [premier, ...reste] = trie;
const total = (...valeurs) => valeurs.reduce((s, v) => s + v, 0);`, 'Modules et opérateurs modernes'),
          list([
            '`...` spread copie, `...` rest collecte.',
            '`sort` mute le tableau : copie-le avec `[...tableau]` si nécessaire.',
            'Les modules imposent `type="module"` dans le navigateur.',
          ]),
          warn('Les arrow functions n’ont pas leur propre `this`. Ne les utilise pas comme méthodes d’objet si tu as besoin de this.'),
        ]),
        lesson('Promesses et async/await', '26 min', [
          p('Une promesse représente une valeur future. `async/await` permet de l’écrire comme du code synchrone, avec try/catch pour les erreurs.'),
          code('javascript', `async function chargerUtilisateur(id) {
  try {
    const reponse = await fetch(\`/api/users/\${id}\`);
    if (!reponse.ok) throw new Error("HTTP " + reponse.status);
    return await reponse.json();
  } catch (erreur) {
    console.error("Échec du chargement", erreur);
    throw erreur;
  }
}

const [a, b] = await Promise.all([
  chargerUtilisateur(1),
  chargerUtilisateur(2),
]);`, 'Fetch avec gestion d’erreur'),
          list([
            '`fetch` ne rejette pas sur une erreur HTTP : vérifie `response.ok`.',
            '`Promise.all` échoue dès qu’une promesse échoue.',
            '`AbortController` permet d’annuler une requête.',
          ]),
          tip('Affiche toujours un état de chargement et un état d’erreur dans l’interface.'),
        ]),
        lesson('Classes, closures et patterns', '28 min', [
          p('Les classes organisent un état et des méthodes. Les closures permettent d’encapsuler des données privées sans classe.'),
          code('javascript', `class Panier {
  #articles = [];
  ajouter(article) { this.#articles.push(article); }
  get total() {
    return this.#articles.reduce((s, a) => s + a.prix, 0);
  }
}

function creerCompteur(depart = 0) {
  let valeur = depart;
  return {
    incrementer: () => ++valeur,
    valeur: () => valeur,
  };
}

const compteur = creerCompteur(10);
compteur.incrementer(); // 11`, 'Classe et closure'),
          list([
            '`#champ` est un champ privé de classe.',
            'Un getter se lit comme une propriété : `panier.total`.',
            'Une closure capture les variables de sa portée de création.',
          ]),
          demo(
            `<h2>Requête simulée</h2><button id="charger">Charger les données</button><pre id="resultat">En attente…</pre>`,
            `body{font-family:Inter,sans-serif;padding:24px;background:#0b1120;color:#e2e8f0}
button{background:#b6f36a;border:0;padding:10px 16px;border-radius:10px;font-weight:700;cursor:pointer}
pre{background:#111827;padding:16px;border-radius:12px;overflow:auto;color:#5eead4}`,
            `const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function charger() {
  document.querySelector("#resultat").textContent = "Chargement…";
  await attendre(700);
  const donnees = { utilisateur: "Ada", niveau: "expert", modules: 15 };
  document.querySelector("#resultat").textContent = JSON.stringify(donnees, null, 2);
}
document.querySelector("#charger").addEventListener("click", charger);`,
            'Async en action',
          ),
        ]),
      ],
      exercises: [
        jx('Arrow function', 2, 'Écris une arrow function `carre(n)` qui retourne n au carré.', `const carre = (n) => {\n  // TODO\n};\n`, `const carre = (n) => n * n;`, [test('carre(4)', 16, '4² = 16'), test('carre(9)', 81, '9² = 81')], { hint: 'Une arrow function peut retourner implicitement sans accolades.' }),
        jx('Déstructurer les paramètres', 2, 'Écris `presenter({ nom, ville })` qui retourne « Ada vit à Londres ».', `function presenter(utilisateur) {\n  // TODO\n}\n`, `function presenter({ nom, ville }) {\n  return \`\${nom} vit à \${ville}\`;\n}`, [test('presenter({ nom: "Ada", ville: "Londres" })', 'Ada vit à Londres', 'Présentation correcte')], { hint: 'Déstructure directement dans la liste des paramètres.' }),
        jx('Fusionner avec spread', 2, 'Écris `fusionner(a, b)` qui retourne un nouveau tableau contenant les deux.', `function fusionner(a, b) {\n  // TODO\n}\n`, `function fusionner(a, b) {\n  return [...a, ...b];\n}`, [test('fusionner([1, 2], [3, 4])', [1, 2, 3, 4], 'Tableaux fusionnés'), test('fusionner([], [1])', [1], 'Tableau vide géré')], { hint: 'Le spread s’écrit ...tableau.' }),
        jx('Somme avec rest', 2, 'Écris `sommeTout(...nombres)` qui additionne un nombre variable d’arguments.', `function sommeTout() {\n  // TODO\n}\n`, `function sommeTout(...nombres) {\n  return nombres.reduce((s, n) => s + n, 0);\n}`, [test('sommeTout(1, 2, 3)', 6, '1+2+3=6'), test('sommeTout()', 0, 'Aucun argument = 0')], { hint: 'Le rest parameter collecte les arguments dans un tableau.' }),
        jx('Promesse résolue', 2, 'Écris `attendre()` qui retourne une promesse résolue avec « ok ».', `function attendre() {\n  // TODO\n}\n`, `function attendre() {\n  return Promise.resolve("ok");\n}`, [test('attendre()', 'ok', 'La promesse résout "ok"')], { hint: 'Promise.resolve crée une promesse déjà résolue.' }),
        jx('Async/await', 3, 'Écris `charger()` async qui attend `Promise.resolve("données")` et retourne le résultat.', `async function charger() {\n  // TODO\n}\n`, `async function charger() {\n  const resultat = await Promise.resolve("données");\n  return resultat;\n}`, [test('charger()', 'données', 'La valeur est retournée')], { hint: 'Une fonction async retourne toujours une promesse.' }),
        jx('Promise.all', 3, 'Écris `chargerTout()` qui attend deux promesses et retourne `[1, 2]`.', `async function chargerTout() {\n  // TODO\n}\n`, `async function chargerTout() {\n  const [a, b] = await Promise.all([Promise.resolve(1), Promise.resolve(2)]);\n  return [a, b];\n}`, [test('chargerTout()', [1, 2], 'Les deux promesses sont résolues')], { hint: 'Promise.all retourne un tableau de résultats.' }),
        jx('Try/catch asynchrone', 3, 'Écris `chargerSecurise(promesse)` async qui retourne la valeur, ou « erreur » si la promesse échoue.', `async function chargerSecurise(promesse) {\n  // TODO\n}\n`, `async function chargerSecurise(promesse) {\n  try {\n    return await promesse;\n  } catch {\n    return "erreur";\n  }\n}`, [test('chargerSecurise(Promise.resolve("ok"))', 'ok', 'Succès retourné'), test('chargerSecurise(Promise.reject(new Error("boom")))', 'erreur', 'Erreur gérée')], { hint: 'try { return await promesse } catch { ... }' }),
        jx('Chaînage optionnel', 3, 'Écris `villeDe(utilisateur)` qui retourne `utilisateur.adresse?.ville` ou « inconnue ».', `function villeDe(utilisateur) {\n  // TODO\n}\n`, `function villeDe(utilisateur) {\n  return utilisateur.adresse?.ville ?? "inconnue";\n}`, [test('villeDe({ adresse: { ville: "Paris" } })', 'Paris', 'Ville trouvée'), test('villeDe({})', 'inconnue', 'Valeur par défaut')], { hint: 'Le chaînage optionnel évite l’erreur si adresse est absent.' }),
        jx('Nullish coalescing', 3, 'Écris `valeurParDefaut(valeur)` qui retourne « défaut » si valeur est null ou undefined, sinon la valeur.', `function valeurParDefaut(valeur) {\n  // TODO\n}\n`, `function valeurParDefaut(valeur) {\n  return valeur ?? "défaut";\n}`, [test('valeurParDefaut(null)', 'défaut', 'null → défaut'), test('valeurParDefaut(0)', 0, '0 est conservé'), test('valeurParDefaut("ok")', 'ok', 'Valeur conservée')], { hint: '?? ne remplace que null et undefined, contrairement à ||.' }),
        jx('Classe Compteur', 4, 'Crée une classe `Compteur` avec `incrementer()` et une propriété `valeur`.', `class Compteur {\n  // TODO\n}\n`, `class Compteur {\n  constructor() {\n    this.valeur = 0;\n  }\n  incrementer() {\n    this.valeur += 1;\n    return this.valeur;\n  }\n}`, [test('(() => { const c = new Compteur(); c.incrementer(); c.incrementer(); return c.valeur; })()', 2, 'Deux incréments'), test('new Compteur().valeur', 0, 'Valeur initiale 0')], { hint: 'Le constructeur initialise l’état.' }),
        jx('Closure compteur', 4, 'Écris `creerCompteur(depart)` qui retourne un objet `{ incrementer, lire }`.', `function creerCompteur(depart = 0) {\n  // TODO\n}\n`, `function creerCompteur(depart = 0) {\n  let valeur = depart;\n  return {\n    incrementer: () => { valeur += 1; return valeur; },\n    lire: () => valeur,\n  };\n}`, [test('(() => { const c = creerCompteur(5); c.incrementer(); return c.lire(); })()', 6, '5 + 1 = 6'), test('(() => { const a = creerCompteur(); const b = creerCompteur(); a.incrementer(); return b.lire(); })()', 0, 'Les compteurs sont indépendants')], { hint: 'La variable valeur est capturée par les fonctions retournées.' }),
        jx('Fonction d’ordre supérieur', 4, 'Écris `appliquer(valeurs, fn)` qui retourne le résultat de fn sur chaque valeur.', `function appliquer(valeurs, fn) {\n  // TODO\n}\n`, `function appliquer(valeurs, fn) {\n  return valeurs.map(fn);\n}`, [test('appliquer([1, 2], (n) => n * 3)', [3, 6], 'Multiplication appliquée'), test('appliquer(["a"], (s) => s.toUpperCase())', ['A'], 'Majuscule appliquée')], { hint: 'map accepte une fonction en argument.' }),
        jx('Regex email', 4, 'Écris `emailValideStrict(email)` qui exige un texte, un arobase, un domaine et une extension.', `function emailValideStrict(email) {\n  // TODO\n}\n`, `function emailValideStrict(email) {\n  return /^[^\\s@]+@[^\\s@]+\\.[a-z]{2,}$/i.test(email);\n}`, [test('emailValideStrict("ada@initiadev.fr")', true, 'Email valide'), test('emailValideStrict("ada@initiadev")', false, 'Extension manquante'), test('emailValideStrict("ada @x.fr")', false, 'Espace refusé')], { hint: 'Utilise une regex avec test().' }),
        jx('Mapper un objet', 4, 'Écris `noms(utilisateurs)` qui retourne la liste des noms.', `function noms(utilisateurs) {\n  // TODO\n}\n`, `function noms(utilisateurs) {\n  return utilisateurs.map((u) => u.nom);\n}`, [test('noms([{ nom: "Ada" }, { nom: "Linus" }])', ['Ada', 'Linus'], 'Noms extraits'), test('noms([])', [], 'Liste vide')], { hint: 'map extrait une propriété.' }),
        jx('Grouper par', 4, 'Écris `grouperPar(items, cle)` qui groupe les objets par la valeur de la clé.', `function grouperPar(items, cle) {\n  // TODO\n}\n`, `function grouperPar(items, cle) {\n  return items.reduce((acc, item) => {\n    const groupe = item[cle];\n    (acc[groupe] ||= []).push(item);\n    return acc;\n  }, {});\n}`, [test('grouperPar([{ t: "a" }, { t: "b" }, { t: "a" }], "t")', { a: [{ t: 'a' }, { t: 'a' }], b: [{ t: 'b' }] }, 'Groupement correct')], { hint: 'Utilise reduce et un objet accumulateur.' }),
        jx('Afficher une API', 5, 'Écris `afficherUtilisateur(data)` qui met le nom dans `#nom` et la ville dans `#ville`.', `function afficherUtilisateur(data) {\n  // TODO\n}\n`, `function afficherUtilisateur(data) {\n  document.querySelector("#nom").textContent = data.name;\n  document.querySelector("#ville").textContent = data.address.city;\n}`, [test('(() => { afficherUtilisateur({ name: "Ada", address: { city: "Londres" } }); return document.querySelector("#nom").textContent + " / " + document.querySelector("#ville").textContent; })()', 'Ada / Londres', 'Les données sont affichées')], { previewHTML: '<div class="carte"><h2 id="nom"></h2><p id="ville"></p></div>', hint: 'Accède aux propriétés imbriquées data.address.city.' }),
        jx('Debounce', 5, 'Écris `debounce(fn, delai)` qui retarde l’appel et annule le précédent.', `function debounce(fn, delai) {\n  // TODO\n}\n`, `function debounce(fn, delai) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delai);\n  };\n}`, [test('(() => { let n = 0; const f = debounce(() => { n += 1; }, 30); f(); f(); f(); return new Promise((r) => setTimeout(() => r(n), 80)); })()', 1, 'Un seul appel après la rafale')], { hint: 'clearTimeout annule le timer précédent.' }),
        jx('Fetch simulé', 5, 'Écris `chargerProduits()` async qui simule une API et retourne `[{id:1,nom:"Clavier"}]`.', `async function chargerProduits() {\n  // TODO\n}\n`, `async function chargerProduits() {\n  await new Promise((resolve) => setTimeout(resolve, 50));\n  return [{ id: 1, nom: "Clavier" }];\n}`, [test('chargerProduits()', [{ id: 1, nom: 'Clavier' }], 'Les produits sont retournés')], { hint: 'Une fonction async peut attendre un timer puis retourner des données.' }),
        jx('IntersectionObserver', 5, 'Écris `observerElements(elements, callback)` qui observe chaque élément et appelle callback quand il devient visible.', `function observerElements(elements, callback) {\n  // TODO\n}\n`, `function observerElements(elements, callback) {\n  const observer = new IntersectionObserver((entries) => {\n    entries.forEach((entry) => {\n      if (entry.isIntersecting) callback(entry.target);\n    });\n  });\n  elements.forEach((el) => observer.observe(el));\n  return observer;\n}`, [test('typeof observerElements', 'function', 'La fonction existe'), test('(() => { const o = observerElements([document.querySelector("#cible")], () => {}); const ok = o instanceof IntersectionObserver; o.disconnect(); return ok; })()', true, 'Un IntersectionObserver est créé')], { previewHTML: '<div id="cible">Cible</div>', hint: 'new IntersectionObserver(callback) puis observe(element).' }),
        jx('Défi : pipeline de données', 5, 'Écris `topVilles(utilisateurs, limite)` qui garde les actifs, compte les villes, trie par fréquence décroissante et limite le résultat.', `function topVilles(utilisateurs, limite = 2) {\n  // TODO\n}\n`, `function topVilles(utilisateurs, limite = 2) {\n  const compteur = utilisateurs\n    .filter((u) => u.actif)\n    .reduce((acc, u) => {\n      acc[u.ville] = (acc[u.ville] || 0) + 1;\n      return acc;\n    }, {});\n  return Object.entries(compteur)\n    .sort((a, b) => b[1] - a[1])\n    .slice(0, limite)\n    .map(([ville, total]) => ({ ville, total }));\n}`, [test('topVilles([{ville:"Paris",actif:true},{ville:"Lyon",actif:true},{ville:"Paris",actif:true},{ville:"Nice",actif:false}])', [{ ville: 'Paris', total: 2 }, { ville: 'Lyon', total: 1 }], 'Classement correct')], { hint: 'filter → reduce → Object.entries → sort → slice → map.' }),
      ],
      quiz: [
        q('Que retourne toujours une fonction async ?', ['undefined', 'Une promesse', 'Une valeur brute', 'Un callback'], 1, 'async enveloppe le retour dans une promesse.'),
        q('Que faut-il vérifier après fetch ?', ['response.json', 'response.ok', 'response.statusText', 'response.body'], 1, 'fetch ne rejette pas sur une erreur HTTP : vérifie ok.'),
        q('Quelle méthode attend plusieurs promesses ?', ['Promise.race', 'Promise.all', 'Promise.resolve', 'Promise.reject'], 1, 'Promise.all attend toutes les promesses.'),
        q('Que fait l’opérateur ?? ?', ['Compare les types', 'Retourne la droite si la gauche est null/undefined', 'Crée une promesse', 'Fusionne des objets'], 1, 'Le nullish coalescing ne remplace que null et undefined.'),
        q('Comment créer un champ privé de classe ?', ['private x', '#x', '_x', 'this.x'], 1, 'La syntaxe #x est standard pour les champs privés.'),
        q('Quel est l’avantage d’une closure ?', ['Elle accélère le réseau', 'Elle encapsule un état privé', 'Elle remplace les modules', 'Elle supprime le DOM'], 1, 'La closure capture une variable inaccessible de l’extérieur.'),
      ],
    }),
  ],
}

export default track
