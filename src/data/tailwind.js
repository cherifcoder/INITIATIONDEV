import { makeModule, lesson, p, h, code, list, tip, warn, demo, ex, q } from './helpers'

const tx = (title, difficulty, instructions, starter, solution, checks, extra = {}) =>
  ex(title, difficulty, instructions, starter, solution, checks, {
    framework: 'tailwind',
    ...extra,
  })

const track = {
  id: 'tailwind',
  title: 'Tailwind CSS',
  subtitle: 'Composer des interfaces sur mesure',
  icon: 'Wind',
  color: '#5ea7c2',
  gradient: 'linear-gradient(135deg,#7bc4c4,#6a9ecf)',
  description:
    'Pense en utilitaires, construis des composants responsive et crée un design system cohérent avec Tailwind CSS.',
  level: 'Débutant → Expert',
  hours: '9 h',
  modules: [
    makeModule({
      id: 'tw-utilitaires',
      title: 'Utilitaires essentiels',
      level: 'Débutant',
      duration: '3 h',
      icon: 'Blocks',
      description:
        'Espacements, couleurs, typographie, flex, grid, bordures, ombres et états : le vocabulaire Tailwind.',
      objectives: [
        'Lire et composer des classes utilitaires',
        'Construire des composants sans CSS custom',
        'Gérer les états hover et focus',
        'Passer du CSS classique à Tailwind',
      ],
      projectId: 'projet-portfolio-tailwind',
      lessons: [
        lesson('La philosophie utility-first', '22 min', [
          p('Tailwind fournit des classes atomiques. Au lieu d’inventer des noms, tu composes directement dans le HTML. La cohérence vient des tokens du design system.'),
          code('html', `<div class="max-w-sm rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
  <span class="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">
    Nouveau
  </span>
  <h2 class="mt-4 text-2xl font-bold tracking-tight text-slate-900">
    Cours Tailwind
  </h2>
  <p class="mt-2 text-sm leading-6 text-slate-600">
    Compose des interfaces directement dans le HTML.
  </p>
  <button class="mt-5 rounded-xl bg-teal-700 px-4 py-2 font-semibold text-white hover:bg-teal-800">
    Commencer
  </button>
</div>`, 'Carte Tailwind'),
          list([
            'Les classes suivent une échelle : `p-1`, `p-2`, `p-4`, `p-6`, `p-8`.',
            'La couleur se combine : `text-slate-600`, `bg-teal-700`, `ring-slate-200`.',
            'Les états sont des variantes : `hover:`, `focus:`, `active:`, `disabled:`.',
            'Les breakpoints aussi : `md:`, `lg:`, `xl:`.',
          ]),
          tip('Installe l’extension Tailwind CSS IntelliSense dans VS Code pour l’autocomplétion et les aperçus de couleur.'),
        ]),
        lesson('Layout avec Flex et Grid', '24 min', [
          p('Tailwind expose Flexbox et Grid via des classes. Les préfixes responsive permettent d’adapter la disposition sans écrire de media query.'),
          code('html', `<section class="mx-auto max-w-6xl px-4 py-12">
  <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
    <article class="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 class="font-semibold text-slate-900">HTML</h3>
      <p class="mt-2 text-sm text-slate-600">La structure.</p>
    </article>
  </div>
</section>`, 'Grille responsive'),
          list([
            '`flex`, `flex-col`, `items-center`, `justify-between`, `gap-4`.',
            '`grid`, `grid-cols-*`, `col-span-*`, `gap-*`.',
            '`sm:`, `md:`, `lg:` activent une règle à partir du breakpoint.',
            '`max-w-*` + `mx-auto` centrent un conteneur.',
          ]),
          warn('Trop de classes sur un élément nuit à la lisibilité : extrais un composant React ou utilise `@apply` pour les motifs répétés.'),
        ]),
        lesson('Typographie, couleurs et états', '22 min', [
          p('Tailwind propose une échelle typographique et une palette de couleurs cohérentes. Les variantes d’état remplacent les pseudo-classes CSS.'),
          code('html', `<button class="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-teal-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-300 disabled:cursor-not-allowed disabled:opacity-50">
  Télécharger
  <span class="transition group-hover:translate-x-1">→</span>
</button>`, 'Bouton avec états'),
          list([
            '`text-xs` à `text-9xl` pour la taille, `font-medium` à `font-black` pour la graisse.',
            '`leading-*` pour la hauteur de ligne, `tracking-*` pour l’interlettrage.',
            '`focus-visible:ring-*` offre un focus accessible.',
            '`group-hover:` agit sur un enfant quand le parent est survolé.',
          ]),
          demo(
            `<div class="mx-auto max-w-sm rounded-2xl bg-slate-900 p-6 text-white shadow-xl">
  <p class="text-xs font-semibold uppercase tracking-widest text-teal-300">Tailwind</p>
  <h2 class="mt-2 text-2xl font-bold">Compose plus vite.</h2>
  <p class="mt-2 text-sm text-slate-300">Un design system intégré, sans quitter le HTML.</p>
  <button class="mt-4 rounded-xl bg-teal-400 px-4 py-2 font-bold text-slate-950 transition hover:bg-teal-300">Essayer</button>
</div>`,
            '',
            '',
            'Composant Tailwind',
          ),
        ]),
      ],
      exercises: [
        tx('Couleur et taille de texte', 1, 'Donne au titre les classes `text-3xl`, `font-bold` et `text-teal-700`.', `<h1>Titre</h1>`, `<h1 class="text-3xl font-bold text-teal-700">Titre</h1>`, ['class|text-3xl', 'class|font-bold', 'class|text-teal-700'], { hint: 'Les classes se séparent par des espaces dans l’attribut class.' }),
        tx('Carte colorée', 1, 'Sur la div, ajoute `bg-teal-700`, `text-white`, `p-6` et `rounded-2xl`.', `<div>Contenu</div>`, `<div class="bg-teal-700 text-white p-6 rounded-2xl">Contenu</div>`, ['class|bg-teal-700', 'class|text-white', 'class|p-6', 'class|rounded-2xl'], { hint: 'bg = background, p = padding, rounded = border-radius.' }),
        tx('Centrer avec Flex', 1, 'Centre horizontalement et verticalement le contenu de la div avec Flexbox et une hauteur `h-64`.', `<div>\n  <span>Centré</span>\n</div>`, `<div class="flex h-64 items-center justify-center bg-slate-100">\n  <span>Centré</span>\n</div>`, ['class|flex', 'class|h-64', 'class|items-center', 'class|justify-center'], { hint: 'items-center = axe vertical, justify-center = axe horizontal.' }),
        tx('Espacement entre éléments', 1, 'Affiche trois spans dans une div flex avec `gap-4`.', `<div class="flex">\n  <span>A</span><span>B</span><span>C</span>\n</div>`, `<div class="flex gap-4">\n  <span>A</span><span>B</span><span>C</span>\n</div>`, ['class|flex', 'class|gap-4'], { hint: 'gap remplace les marges entre enfants.' }),
        tx('Grille de trois colonnes', 1, 'Crée une grille de trois colonnes avec un gap de 6.', `<div>\n  <div>1</div><div>2</div><div>3</div>\n</div>`, `<div class="grid grid-cols-3 gap-6">\n  <div>1</div><div>2</div><div>3</div>\n</div>`, ['class|grid', 'class|grid-cols-3', 'class|gap-6'], { hint: 'grid-cols-3 crée trois fractions égales.' }),
        tx('Largeur et centrage', 1, 'Crée un conteneur `max-w-4xl`, centré avec `mx-auto` et un padding horizontal `px-4`.', `<div>\n  Contenu\n</div>`, `<div class="max-w-4xl mx-auto px-4">\n  Contenu\n</div>`, ['class|max-w-4xl', 'class|mx-auto', 'class|px-4'], { hint: 'mx-auto centre un bloc de largeur maximale.' }),
        tx('Bordure et ombre', 1, 'Ajoute une bordure `border`, une couleur `border-slate-200`, un arrondi `rounded-xl` et une ombre `shadow-lg`.', `<div class="p-6">Carte</div>`, `<div class="p-6 border border-slate-200 rounded-xl shadow-lg">Carte</div>`, ['class|border', 'class|border-slate-200', 'class|rounded-xl', 'class|shadow-lg'], { hint: 'border seul applique 1px avec la couleur par défaut.' }),
        tx('État hover', 1, 'Crée un bouton avec fond `bg-slate-900`, texte blanc, et `hover:bg-teal-700`.', `<button>Survol</button>`, `<button class="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-teal-700">Survol</button>`, ['class|bg-slate-900', 'class|text-white', 'class|hover:bg-teal-700'], { hint: 'La variante hover: s’écrit directement dans la classe.' }),
        tx('Affichage responsive', 2, 'L’élément doit être masqué par défaut puis affiché à partir de md avec `hidden md:block`.', `<div>Contenu desktop</div>`, `<div class="hidden md:block p-4 bg-teal-100">Contenu desktop</div>`, ['class|hidden', 'class|md:block', 'class|p-4'], { hint: 'md:block annule hidden à partir de 768px.' }),
        tx('Mode sombre', 2, 'Ajoute des classes dark : fond sombre et texte clair quand le thème sombre est actif.', `<div class="bg-white text-slate-900 p-6">Contenu</div>`, `<div class="bg-white text-slate-900 p-6 dark:bg-slate-900 dark:text-white">Contenu</div>`, ['class|dark:bg-slate-900', 'class|dark:text-white'], { hint: 'La variante dark: nécessite la stratégie darkMode: "class" ou "media".' }),
        tx('Bouton primaire', 2, 'Crée un bouton avec `inline-flex`, `items-center`, `rounded-xl`, fond teal, texte blanc, padding et transition.', `<button>Enregistrer</button>`, `<button class="inline-flex items-center rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white transition hover:bg-teal-800">Enregistrer</button>`, ['class|inline-flex', 'class|items-center', 'class|rounded-xl', 'class|bg-teal-700', 'class|px-5', 'class|py-3', 'class|transition'], { hint: 'inline-flex garde le bouton à la taille de son contenu.' }),
        tx('Badge', 2, 'Crée un badge avec `rounded-full`, `bg-amber-100`, `text-amber-800`, `px-3`, `py-1`, `text-xs` et `font-semibold`.', `<span>Nouveau</span>`, `<span class="rounded-full bg-amber-100 text-amber-800 px-3 py-1 text-xs font-semibold">Nouveau</span>`, ['class|rounded-full', 'class|bg-amber-100', 'class|text-amber-800', 'class|text-xs', 'class|font-semibold'], { hint: 'rounded-full crée une pilule.' }),
        tx('Alerte', 2, 'Crée une alerte avec fond rouge clair, bordure, texte rouge foncé, padding et arrondi.', `<div role="alert">Erreur</div>`, `<div role="alert" class="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800">Erreur</div>`, ['class|border-red-200', 'class|bg-red-50', 'class|text-red-800', 'class|p-4', 'class|rounded-xl', 'attrval|div|role|alert'], { hint: 'Les palettes 50 à 950 gardent une cohérence de contraste.' }),
        tx('Carte produit', 2, 'Crée une carte avec image en haut, body padding, titre `font-bold`, prix `text-teal-700` et bouton.', `<article>\n  <img src="https://picsum.photos/seed/tw/600/360" alt="Produit">\n  <h2>Clavier</h2>\n  <p>79 €</p>\n  <button>Acheter</button>\n</article>`, `<article class="max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">\n  <img src="https://picsum.photos/seed/tw/600/360" alt="Produit" class="h-48 w-full object-cover">\n  <div class="p-5">\n    <h2 class="text-lg font-bold text-slate-900">Clavier</h2>\n    <p class="mt-1 font-semibold text-teal-700">79 €</p>\n    <button class="mt-4 w-full rounded-xl bg-teal-700 px-4 py-2 font-semibold text-white hover:bg-teal-800">Acheter</button>\n  </div>\n</article>`, ['class|max-w-sm', 'class|rounded-2xl', 'class|overflow-hidden', 'class|object-cover', 'class|p-5', 'class|text-lg', 'class|font-bold', 'class|text-teal-700', 'class|w-full'], { hint: 'overflow-hidden empêche l’image de dépasser des coins arrondis.' }),
        tx('Navbar Tailwind', 3, 'Crée une navbar avec flex, espacement, padding, fond blanc, ombre et liens.', `<nav>\n  <span>InitiaDev</span>\n  <div><a href="#">Cours</a><a href="#">Projets</a></div>\n</nav>`, `<nav class="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 shadow-sm">\n  <span class="text-lg font-bold tracking-tight text-slate-900">InitiaDev</span>\n  <div class="flex gap-5 text-sm font-medium text-slate-600">\n    <a href="#" class="hover:text-teal-700">Cours</a>\n    <a href="#" class="hover:text-teal-700">Projets</a>\n  </div>\n</nav>`, ['class|flex', 'class|items-center', 'class|justify-between', 'class|px-6', 'class|py-4', 'class|shadow-sm', 'class|gap-5'], { hint: 'justify-between pousse la marque et les liens aux extrémités.' }),
        tx('Formulaire Tailwind', 3, 'Crée un label et un input avec bordure, arrondi, padding et focus ring.', `<label for="email">E-mail</label>\n<input id="email" type="email">`, `<label for="email" class="block text-sm font-medium text-slate-700">E-mail</label>\n<input id="email" type="email" class="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-200">`, ['class|block', 'class|text-sm', 'class|font-medium', 'class|w-full', 'class|border-slate-300', 'class|focus:ring-2', 'attrval|input|type|email'], { hint: 'outline-none + ring crée un focus personnalisé.' }),
        tx('Liste de fonctionnalités', 3, 'Crée une liste de trois avantages avec puces check vertes.', `<ul>\n  <li>Cours</li><li>Exercices</li><li>Projets</li>\n</ul>`, `<ul class="space-y-3 text-slate-700">\n  <li class="flex items-center gap-2"><span class="text-teal-600">✓</span> Cours</li>\n  <li class="flex items-center gap-2"><span class="text-teal-600">✓</span> Exercices</li>\n  <li class="flex items-center gap-2"><span class="text-teal-600">✓</span> Projets</li>\n</ul>`, ['class|space-y-3', 'count|.flex|3', 'class|gap-2', 'class|text-teal-600', 'text|Exercices'], { hint: 'space-y-* ajoute un espacement vertical entre les enfants.' }),
        tx('Ratio vidéo', 3, 'Crée un conteneur avec `aspect-video`, `overflow-hidden`, `rounded-2xl` et une iframe `h-full w-full`.', `<div>\n  <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Vidéo"></iframe>\n</div>`, `<div class="aspect-video overflow-hidden rounded-2xl bg-slate-900">\n  <iframe class="h-full w-full" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Vidéo"></iframe>\n</div>`, ['class|aspect-video', 'class|overflow-hidden', 'class|rounded-2xl', 'class|h-full', 'class|w-full', 'attr|iframe|title'], { hint: 'aspect-video applique un ratio 16/9.' }),
        tx('Hero Tailwind', 4, 'Crée un hero avec fond dégradé, texte blanc, padding, titre `text-5xl`, paragraphe et bouton.', `<section>\n\n</section>`, `<section class="bg-gradient-to-br from-slate-950 via-teal-950 to-slate-900 px-6 py-24 text-center text-white">\n  <h1 class="mx-auto max-w-3xl text-5xl font-extrabold tracking-tight">Deviens développeur</h1>\n  <p class="mx-auto mt-4 max-w-xl text-lg text-teal-100">Cours, exercices et projets pour progresser.</p>\n  <a href="#" class="mt-8 inline-block rounded-xl bg-teal-400 px-6 py-3 font-bold text-slate-950 hover:bg-teal-300">Commencer</a>\n</section>`, ['class|bg-gradient-to-br', 'class|from-slate-950', 'class|text-5xl', 'class|font-extrabold', 'class|max-w-3xl', 'class|bg-teal-400', 'text|Deviens développeur'], { hint: 'Les dégradés Tailwind se composent avec from-, via- et to-.' }),
        tx('Carte de profil', 4, 'Crée une carte profil avec avatar rond, nom, rôle, trois badges et bouton pleine largeur.', `<div>\n\n</div>`, `<div class="mx-auto max-w-sm rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-xl">\n  <img src="https://i.pravatar.cc/120?img=32" alt="Avatar de Ada" class="mx-auto h-24 w-24 rounded-full object-cover">\n  <h2 class="mt-4 text-xl font-bold text-slate-900">Ada Lovelace</h2>\n  <p class="text-sm text-slate-500">Développeuse front-end</p>\n  <div class="mt-4 flex justify-center gap-2">\n    <span class="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">HTML</span>\n    <span class="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">CSS</span>\n    <span class="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">JS</span>\n  </div>\n  <button class="mt-6 w-full rounded-xl bg-slate-900 px-4 py-2.5 font-semibold text-white hover:bg-slate-800">Suivre</button>\n</div>`, ['class|rounded-3xl', 'class|text-center', 'class|h-24', 'class|w-24', 'class|rounded-full', 'count|.rounded-full|4', 'class|w-full', 'text|Ada Lovelace'], { hint: 'h-24 w-24 + rounded-full + object-cover pour l’avatar.' }),
        tx('Défi : section pricing', 5, 'Crée trois cartes pricing responsive, la carte centrale mise en avant avec `ring-2 ring-teal-500` et `scale-105`.', `<div class="grid">\n\n</div>`, `<div class="grid grid-cols-1 gap-6 md:grid-cols-3">\n  <article class="rounded-2xl border border-slate-200 bg-white p-6"><h2 class="font-bold">Starter</h2><p class="mt-2 text-3xl font-extrabold">0 €</p><a class="mt-6 block rounded-xl border border-slate-300 px-4 py-2 text-center font-semibold" href="#">Choisir</a></article>\n  <article class="scale-105 rounded-2xl bg-slate-900 p-6 text-white ring-2 ring-teal-500"><h2 class="font-bold">Pro</h2><p class="mt-2 text-3xl font-extrabold text-teal-300">29 €</p><a class="mt-6 block rounded-xl bg-teal-400 px-4 py-2 text-center font-bold text-slate-950" href="#">Choisir</a></article>\n  <article class="rounded-2xl border border-slate-200 bg-white p-6"><h2 class="font-bold">Team</h2><p class="mt-2 text-3xl font-extrabold">79 €</p><a class="mt-6 block rounded-xl border border-slate-300 px-4 py-2 text-center font-semibold" href="#">Choisir</a></article>\n</div>`, ['class|md:grid-cols-3', 'count|.rounded-2xl|3', 'class|ring-2', 'class|ring-teal-500', 'class|scale-105', 'class|text-teal-300', 'text|Pro'], { hint: 'scale-105 agrandit légèrement la carte mise en avant.' }),
      ],
      quiz: [
        q('Que signifie utility-first ?', ['Écrire tout en JavaScript', 'Composer avec des classes atomiques', 'Utiliser uniquement des id', 'Écrire un CSS par composant'], 1, 'Tailwind fournit des classes atomiques composables.'),
        q('Quelle classe centre horizontalement un bloc de largeur max ?', ['mx-auto', 'my-auto', 'text-center', 'items-center'], 0, 'mx-auto répartit les marges horizontales.'),
        q('Comment écrire un style au survol ?', ['on:hover', 'hover:bg-teal-700', ':hover-bg', 'hover-bg-teal'], 1, 'La variante hover: préfixe la classe.'),
        q('Quelle classe crée une grille de trois colonnes ?', ['flex-3', 'grid-cols-3', 'columns-3', 'col-3'], 1, 'grid-cols-3 définit trois fractions.'),
        q('Quelle variante s’applique à partir de 768px ?', ['sm:', 'md:', 'lg:', 'xl:'], 1, 'md correspond à 768px par défaut.'),
        q('Quelle classe crée une pilule ?', ['rounded', 'rounded-full', 'rounded-xl', 'circle'], 1, 'rounded-full utilise un rayon de 9999px.'),
      ],
    }),
    makeModule({
      id: 'tw-responsive',
      title: 'Responsive & composants',
      level: 'Intermédiaire',
      duration: '3 h',
      icon: 'MonitorSmartphone',
      description:
        'Construis des composants complets : navbar, sidebar, hero, modale, tableau, dark mode et formulaires avec Tailwind.',
      objectives: [
        'Concevoir mobile-first avec les breakpoints',
        'Créer des composants réutilisables',
        'Gérer les états et l’interaction en CSS',
        'Assurer un rendu accessible',
      ],
      projectId: 'projet-blog-tailwind',
      lessons: [
        lesson('Responsive et conteneurs', '24 min', [
          p('Tailwind est mobile-first : une classe sans préfixe s’applique partout, une classe `md:` s’ajoute à partir du breakpoint.'),
          code('html', `<div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
  <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
    <div class="rounded-2xl bg-white p-6 shadow-sm">Carte</div>
  </div>
</div>`, 'Conteneur et grille responsive'),
          list([
            'Breakpoints par défaut : sm 640, md 768, lg 1024, xl 1280, 2xl 1536.',
            '`w-full max-w-7xl mx-auto` standardise la largeur de page.',
            '`px-4 sm:px-6 lg:px-8` adapte les marges latérales.',
          ]),
          tip('Conçois d’abord pour 360px, puis ajoute les variantes.'),
        ]),
        lesson('Composants et états', '24 min', [
          p('Les composants Tailwind combinent structure, style et états. Les classes `group`, `peer`, `aria-*` et `data-*` permettent des interactions sans JavaScript.'),
          code('html', `<div class="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl">
  <div class="flex items-center justify-between">
    <h2 class="font-bold text-slate-900">Projet</h2>
    <span class="rounded-full bg-teal-100 px-2.5 py-1 text-xs font-semibold text-teal-800">JS</span>
  </div>
  <p class="mt-2 text-sm text-slate-600">Survole la carte.</p>
  <a class="mt-4 inline-flex items-center gap-2 font-semibold text-teal-700" href="#">
    Voir <span class="transition group-hover:translate-x-1">→</span>
  </a>
</div>`, 'Carte interactive'),
          list([
            '`group` sur le parent, `group-hover:` sur les enfants.',
            '`peer` fonctionne avec `peer-checked:` ou `peer-focus:`.',
            '`aria-expanded:` et `data-[state=open]:` réagissent aux attributs.',
            '`transition` active les transitions sur les propriétés animables.',
          ]),
          warn('Ne cache pas un contenu essentiel derrière un hover uniquement : le tactile et le clavier doivent y accéder.'),
        ]),
        lesson('Dark mode et accessibilité', '22 min', [
          p('La stratégie `class` permet de basculer le thème. Combine `dark:` avec des contrastes vérifiés et des focus visibles.'),
          code('html', `<html class="dark">
<body class="bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
  <button class="rounded-xl bg-teal-700 px-4 py-2 font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-300">
    Action
  </button>
</body>
</html>`, 'Thème sombre et focus'),
          list([
            'Déclare `darkMode: "class"` dans la configuration.',
            'Utilise `focus-visible:` plutôt que `focus:` pour la navigation clavier.',
            'Ajoute `aria-label` aux boutons icônes.',
            'Vérifie les contrastes dans les deux thèmes.',
          ]),
          demo(
            `<div class="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-900 dark:ring-1 dark:ring-slate-800">
  <p class="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-300">Accessibilité</p>
  <h2 class="mt-2 text-2xl font-bold text-slate-900 dark:text-white">Un focus visible</h2>
  <button class="mt-4 rounded-xl bg-teal-700 px-4 py-2 font-semibold text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-300">Tabuler ici</button>
</div>`,
            '',
            'document.documentElement.classList.add("dark");',
            'Dark mode Tailwind',
          ),
        ]),
      ],
      exercises: [
        tx('Conteneur de page', 2, 'Crée un conteneur avec `mx-auto`, `max-w-6xl`, `px-4` et `py-10`.', `<main>\n\n</main>`, `<main class="mx-auto max-w-6xl px-4 py-10">Contenu</main>`, ['class|mx-auto', 'class|max-w-6xl', 'class|px-4', 'class|py-10'], { hint: 'Le conteneur standard combine largeur max, centrage et padding.' }),
        tx('Grille responsive 2 → 4', 2, 'Une grille avec 1 colonne sur mobile, 2 sur sm et 4 sur lg.', `<div>\n  <div>1</div><div>2</div><div>3</div><div>4</div>\n</div>`, `<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">\n  <div>1</div><div>2</div><div>3</div><div>4</div>\n</div>`, ['class|grid-cols-1', 'class|sm:grid-cols-2', 'class|lg:grid-cols-4', 'class|gap-6'], { hint: 'Les variantes s’ajoutent, elles ne remplacent pas la classe de base.' }),
        tx('Flex colonne vers ligne', 2, 'Sur un conteneur, empile en colonne sur mobile puis aligne en ligne à partir de md.', `<div>\n  <div>A</div><div>B</div>\n</div>`, `<div class="flex flex-col gap-4 md:flex-row md:items-center">\n  <div>A</div><div>B</div>\n</div>`, ['class|flex', 'class|flex-col', 'class|md:flex-row', 'class|md:items-center', 'class|gap-4'], { hint: 'flex-col puis md:flex-row est le pattern classique.' }),
        tx('Header sticky', 2, 'Crée un header `sticky top-0 z-50` avec fond blanc, bordure basse et backdrop blur.', `<header>\n  Navigation\n</header>`, `<header class="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">\n  Navigation\n</header>`, ['class|sticky', 'class|top-0', 'class|z-50', 'class|bg-white/80', 'class|backdrop-blur', 'class|border-b'], { hint: 'bg-white/80 crée un fond semi-transparent.' }),
        tx('Layout sidebar', 2, 'Crée un layout grille avec une sidebar de 240px et un contenu fluide à partir de lg.', `<div>\n  <aside>Menu</aside>\n  <main>Contenu</main>\n</div>`, `<div class="grid min-h-screen grid-cols-1 lg:grid-cols-[240px_1fr]">\n  <aside class="bg-slate-900 p-6 text-white">Menu</aside>\n  <main class="bg-slate-50 p-6">Contenu</main>\n</div>`, ['class|grid', 'class|min-h-screen', 'class|lg:grid-cols-[240px_1fr]', 'class|bg-slate-900', 'class|bg-slate-50'], { hint: 'La valeur arbitraire [240px_1fr] définit les colonnes.' }),
        tx('Hero dégradé', 3, 'Crée un hero avec dégradé de `slate-950` à `teal-900`, texte blanc, padding vertical 24 et titre 5xl.', `<section>\n\n</section>`, `<section class="bg-gradient-to-br from-slate-950 to-teal-900 px-6 py-24 text-center text-white">\n  <h1 class="text-5xl font-extrabold">Apprends en construisant</h1>\n</section>`, ['class|bg-gradient-to-br', 'class|from-slate-950', 'class|to-teal-900', 'class|py-24', 'class|text-5xl', 'text|Apprends'], { hint: 'Un dégradé Tailwind combine bg-gradient-to-* + from-* + to-*.' }),
        tx('Pricing 3 cartes', 3, 'Crée trois cartes dans une grille responsive md:grid-cols-3 avec bordure, padding et bouton.', `<div class="grid">\n\n</div>`, `<div class="grid gap-6 md:grid-cols-3">\n  <article class="rounded-2xl border border-slate-200 p-6"><h2 class="font-bold">Starter</h2><button class="mt-4 w-full rounded-lg bg-slate-900 py-2 text-white">Choisir</button></article>\n  <article class="rounded-2xl border border-slate-200 p-6"><h2 class="font-bold">Pro</h2><button class="mt-4 w-full rounded-lg bg-teal-700 py-2 text-white">Choisir</button></article>\n  <article class="rounded-2xl border border-slate-200 p-6"><h2 class="font-bold">Team</h2><button class="mt-4 w-full rounded-lg bg-slate-900 py-2 text-white">Choisir</button></article>\n</div>`, ['class|md:grid-cols-3', 'count|.rounded-2xl|3', 'class|border-slate-200', 'count|.w-full|3', 'text|Starter'], { hint: 'Chaque carte est un article autonome.' }),
        tx('Témoignages', 3, 'Crée deux cartes témoignage en grille md:grid-cols-2 avec citation, avatar et nom.', `<div>\n\n</div>`, `<div class="grid gap-6 md:grid-cols-2">\n  <figure class="rounded-2xl bg-white p-6 shadow-sm"><blockquote class="text-slate-600">« Une plateforme claire. »</blockquote><figcaption class="mt-4 flex items-center gap-3"><img class="h-10 w-10 rounded-full" src="https://i.pravatar.cc/80?img=5" alt=""><span class="font-semibold">Ada</span></figcaption></figure>\n  <figure class="rounded-2xl bg-white p-6 shadow-sm"><blockquote class="text-slate-600">« Les projets sont top. »</blockquote><figcaption class="mt-4 flex items-center gap-3"><img class="h-10 w-10 rounded-full" src="https://i.pravatar.cc/80?img=8" alt=""><span class="font-semibold">Linus</span></figcaption></figure>\n</div>`, ['class|md:grid-cols-2', 'sel|figure', 'sel|blockquote', 'sel|figcaption', 'class|rounded-full', 'text|Ada'], { hint: 'figure, blockquote et figcaption ont du sens sémantiquement.' }),
        tx('Galerie responsive', 3, 'Crée une galerie de quatre images en grille 2 colonnes puis 4 sur lg, avec `aspect-square` et `object-cover`.', `<div>\n\n</div>`, `<div class="grid grid-cols-2 gap-4 lg:grid-cols-4">\n  <img class="aspect-square rounded-xl object-cover" src="https://picsum.photos/seed/g1/400" alt="Photo 1">\n  <img class="aspect-square rounded-xl object-cover" src="https://picsum.photos/seed/g2/400" alt="Photo 2">\n  <img class="aspect-square rounded-xl object-cover" src="https://picsum.photos/seed/g3/400" alt="Photo 3">\n  <img class="aspect-square rounded-xl object-cover" src="https://picsum.photos/seed/g4/400" alt="Photo 4">\n</div>`, ['class|grid-cols-2', 'class|lg:grid-cols-4', 'count|.aspect-square|4', 'count|.object-cover|4', 'count|img[alt]|4'], { hint: 'aspect-square garantit des vignettes carrées.' }),
        tx('Modale Tailwind', 3, 'Crée une modale visible avec overlay et panneau centré.', `<div>\n\n</div>`, `<div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">\n  <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">\n    <h2 class="text-lg font-bold">Confirmer</h2>\n    <p class="mt-2 text-sm text-slate-600">Cette action est définitive.</p>\n    <div class="mt-5 flex justify-end gap-3"><button class="rounded-lg px-4 py-2">Annuler</button><button class="rounded-lg bg-red-600 px-4 py-2 text-white">Supprimer</button></div>\n  </div>\n</div>`, ['class|fixed', 'class|inset-0', 'class|z-50', 'class|bg-slate-950/60', 'class|max-w-md', 'class|shadow-2xl'], { hint: 'fixed inset-0 couvre tout l’écran.' }),
        tx('Dropdown', 3, 'Crée un menu déroulant avec un bouton et une liste `absolute` positionnée.', `<div class="relative">\n  <button>Actions</button>\n</div>`, `<div class="relative inline-block">\n  <button class="rounded-lg bg-slate-900 px-4 py-2 text-white">Actions</button>\n  <ul class="absolute right-0 mt-2 w-40 rounded-xl border border-slate-200 bg-white py-1 shadow-lg">\n    <li><a class="block px-4 py-2 text-sm hover:bg-slate-50" href="#">Modifier</a></li>\n    <li><a class="block px-4 py-2 text-sm text-red-600 hover:bg-red-50" href="#">Supprimer</a></li>\n  </ul>\n</div>`, ['class|relative', 'class|absolute', 'class|right-0', 'class|mt-2', 'class|shadow-lg', 'class|hover:bg-slate-50'], { hint: 'Le parent relative ancre le menu absolute.' }),
        tx('Onglets CSS', 3, 'Crée deux boutons avec `peer` et un panneau qui change de couleur via `peer-checked:`.', `<div>\n  <input type="radio" name="tab" id="t1" class="peer/t1">\n  <label for="t1">Un</label>\n  <input type="radio" name="tab" id="t2" class="peer/t2">\n  <label for="t2">Deux</label>\n</div>`, `<div class="space-y-4">\n  <div class="flex gap-2">\n    <input type="radio" name="tab" id="t1" class="peer/t1 sr-only" checked>\n    <label for="t1" class="rounded-lg bg-slate-100 px-4 py-2 peer-checked/t1:bg-teal-700 peer-checked/t1:text-white">Un</label>\n    <input type="radio" name="tab" id="t2" class="peer/t2 sr-only">\n    <label for="t2" class="rounded-lg bg-slate-100 px-4 py-2 peer-checked/t2:bg-teal-700 peer-checked/t2:text-white">Deux</label>\n  </div>\n</div>`, ['class|peer/t1', 'class|peer-checked/t1:bg-teal-700', 'class|sr-only', 'class|peer-checked/t2:text-white'], { hint: 'Les named peers permettent plusieurs groupes indépendants.' }),
        tx('Accordéon details', 3, 'Crée deux blocs `details` avec `summary` stylisé et contenu.', `<div>\n\n</div>`, `<div class="divide-y divide-slate-200 rounded-2xl border border-slate-200">\n  <details class="group p-4"><summary class="cursor-pointer font-semibold">Question 1</summary><p class="mt-2 text-sm text-slate-600">Réponse 1</p></details>\n  <details class="group p-4"><summary class="cursor-pointer font-semibold">Question 2</summary><p class="mt-2 text-sm text-slate-600">Réponse 2</p></details>\n</div>`, ['count|details|2', 'count|summary|2', 'class|divide-y', 'class|rounded-2xl', 'class|cursor-pointer'], { hint: 'details/summary fonctionne sans JavaScript.' }),
        tx('Toast', 4, 'Crée un toast en haut à droite avec icône, message et bouton de fermeture.', `<div>\n\n</div>`, `<div class="fixed right-4 top-4 flex w-80 items-start gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4 shadow-lg">\n  <span class="text-teal-700">✓</span>\n  <div class="flex-1"><p class="font-semibold text-teal-900">Succès</p><p class="text-sm text-teal-800">Projet sauvegardé.</p></div>\n  <button class="text-teal-700" aria-label="Fermer">×</button>\n</div>`, ['class|fixed', 'class|right-4', 'class|top-4', 'class|w-80', 'class|border-teal-200', 'attr|button|aria-label', 'text|Projet sauvegardé'], { hint: 'fixed right-4 top-4 place le toast en haut à droite.' }),
        tx('Tableau responsive', 4, 'Crée un tableau dans un conteneur `overflow-x-auto` avec en-tête et deux lignes.', `<div>\n\n</div>`, `<div class="overflow-x-auto rounded-2xl border border-slate-200">\n  <table class="min-w-full divide-y divide-slate-200 text-left text-sm">\n    <thead class="bg-slate-50"><tr><th class="px-4 py-3">Projet</th><th class="px-4 py-3">Statut</th></tr></thead>\n    <tbody class="divide-y divide-slate-100"><tr><td class="px-4 py-3">Portfolio</td><td class="px-4 py-3 text-teal-700">Terminé</td></tr><tr><td class="px-4 py-3">Dashboard</td><td class="px-4 py-3 text-amber-700">En cours</td></tr></tbody>\n  </table>\n</div>`, ['class|overflow-x-auto', 'class|min-w-full', 'class|divide-y', 'count|tr|3', 'class|text-teal-700', 'text|Portfolio'], { hint: 'overflow-x-auto évite de casser la page sur mobile.' }),
        tx('Formulaire avec erreur', 4, 'Crée un input email avec état erreur via `peer` : bordure rouge et message affiché quand le champ est invalide.', `<div>\n  <input type="email" id="email">\n  <p>E-mail invalide</p>\n</div>`, `<div class="max-w-sm">\n  <label for="email" class="block text-sm font-medium text-slate-700">E-mail</label>\n  <input id="email" type="email" class="peer mt-1 w-full rounded-xl border border-slate-300 px-4 py-2 invalid:border-red-500 invalid:text-red-700 focus:outline-none focus:ring-2 focus:ring-teal-200">\n  <p class="mt-1 hidden text-sm text-red-600 peer-invalid:block">E-mail invalide</p>\n</div>`, ['class|peer', 'class|invalid:border-red-500', 'class|peer-invalid:block', 'class|hidden', 'attrval|input|type|email'], { hint: 'peer-invalid:block dépend de l’état :invalid du champ peer.' }),
        tx('Dark mode complet', 4, 'Crée une carte avec fond blanc/texte sombre et les variantes dark: pour fond, texte et bordure.', `<div class="rounded-2xl p-6">\n  <h2>Carte</h2><p>Contenu</p>\n</div>`, `<div class="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">\n  <h2 class="font-bold">Carte</h2><p class="text-slate-600 dark:text-slate-300">Contenu</p>\n</div>`, ['class|bg-white', 'class|dark:bg-slate-900', 'class|dark:text-slate-100', 'class|dark:border-slate-800', 'class|text-slate-600', 'class|dark:text-slate-300'], { hint: 'Déclare darkMode: "class" et ajoute la classe dark au html.' }),
        tx('Carte hover avancée', 4, 'Crée une carte qui se soulève au survol : `transition`, `hover:-translate-y-1`, `hover:shadow-xl`.', `<article class="rounded-2xl bg-white p-6">Carte</article>`, `<article class="rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">Carte</article>`, ['class|transition', 'class|duration-300', 'class|hover:-translate-y-1', 'class|hover:shadow-xl'], { hint: 'Les classes hover: se combinent avec transition.' }),
        tx('Groupe interactif', 4, 'Utilise `group` sur une carte et `group-hover:` sur une flèche pour la déplacer.', `<a href="#" class="block">\n  <span>Voir</span><span>→</span>\n</a>`, `<a href="#" class="group block rounded-xl border border-slate-200 p-4 hover:border-teal-500">\n  <span class="font-semibold">Voir le projet</span>\n  <span class="inline-block transition group-hover:translate-x-1">→</span>\n</a>`, ['class|group', 'class|group-hover:translate-x-1', 'class|hover:border-teal-500', 'class|transition'], { hint: 'group-hover cible les enfants quand le parent .group est survolé.' }),
        tx('Menu mobile', 5, 'Crée une navbar avec logo, liens cachés sur mobile et un bouton menu visible uniquement sur mobile.', `<nav>\n\n</nav>`, `<nav class="flex items-center justify-between border-b border-slate-200 p-4">\n  <span class="font-bold">InitiaDev</span>\n  <div class="hidden items-center gap-4 md:flex"><a href="#">Cours</a><a href="#">Projets</a></div>\n  <button class="rounded-lg border border-slate-300 p-2 md:hidden" aria-label="Ouvrir le menu">☰</button>\n</nav>`, ['class|justify-between', 'class|hidden', 'class|md:flex', 'class|md:hidden', 'attr|button|aria-label', 'text|InitiaDev'], { hint: 'hidden md:flex pour les liens, md:hidden pour le bouton.' }),
        tx('Défi : dashboard Tailwind', 5, 'Crée un dashboard : sidebar cachée sur mobile, header, quatre stats et un tableau responsive.', `<div>\n\n</div>`, `<div class="min-h-screen bg-slate-100">\n  <div class="flex">\n    <aside class="hidden w-60 bg-slate-950 p-6 text-white lg:block"><h1 class="text-lg font-bold">Admin</h1><nav class="mt-6 space-y-2 text-sm"><a class="block rounded-lg bg-slate-800 px-3 py-2" href="#">Dashboard</a><a class="block px-3 py-2 text-slate-400" href="#">Projets</a></nav></aside>\n    <main class="flex-1 p-4 md:p-8">\n      <header class="mb-6 flex items-center justify-between"><h2 class="text-2xl font-bold">Dashboard</h2><button class="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white">Nouveau</button></header>\n      <div class="grid grid-cols-2 gap-4 lg:grid-cols-4"><div class="rounded-2xl bg-white p-4 shadow-sm"><p class="text-sm text-slate-500">Projets</p><p class="text-2xl font-bold">30</p></div><div class="rounded-2xl bg-white p-4 shadow-sm"><p class="text-sm text-slate-500">Exercices</p><p class="text-2xl font-bold">300</p></div><div class="rounded-2xl bg-white p-4 shadow-sm"><p class="text-sm text-slate-500">Quiz</p><p class="text-2xl font-bold">90</p></div><div class="rounded-2xl bg-white p-4 shadow-sm"><p class="text-sm text-slate-500">Badges</p><p class="text-2xl font-bold">8</p></div></div>\n      <div class="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm"><table class="min-w-full text-left text-sm"><thead class="bg-slate-50"><tr><th class="px-4 py-3">Projet</th><th class="px-4 py-3">Statut</th></tr></thead><tbody><tr><td class="px-4 py-3">Portfolio</td><td class="px-4 py-3 text-teal-700">Terminé</td></tr></tbody></table></div>\n    </main>\n  </div>\n</div>`, ['class|hidden', 'class|lg:block', 'class|grid-cols-2', 'class|lg:grid-cols-4', 'class|overflow-x-auto', 'class|min-w-full', 'class|text-2xl', 'text|Dashboard'], { hint: 'Combine sidebar responsive, grille de stats et tableau scrollable.' }),
      ],
      quiz: [
        q('Quel breakpoint correspond à 1024px ?', ['sm', 'md', 'lg', 'xl'], 2, 'lg = 1024px par défaut.'),
        q('Quelle classe cache un élément uniquement sur mobile ?', ['hidden', 'md:hidden', 'block md:hidden', 'hidden md:block'], 1, 'md:hidden le cache à partir de md, pas avant.'),
        q('Que fait group-hover ?', ['Survole le groupe', 'Applique un style à l’enfant quand le parent .group est survolé', 'Cache le groupe', 'Crée un groupe de boutons'], 1, 'C’est une interaction parent → enfant.'),
        q('Quelle classe crée un fond semi-transparent ?', ['bg-white/80', 'bg-white-80', 'opacity-bg', 'bg-transparent-80'], 0, 'La syntaxe /80 applique une opacité de 80%.'),
        q('Quelle stratégie active dark: avec une classe ?', ['darkMode: "media"', 'darkMode: "class"', 'darkMode: true', 'darkMode: "auto"'], 1, 'La stratégie class utilise la classe dark.'),
        q('Comment centrer un conteneur de largeur max ?', ['mx-auto', 'my-auto', 'text-center', 'place-self'], 0, 'mx-auto répartit les marges restantes.'),
      ],
    }),
    makeModule({
      id: 'tw-avance',
      title: 'Configuration & design system',
      level: 'Expert',
      duration: '3 h',
      icon: 'Settings2',
      description:
        'Configure Tailwind, crée des tokens, des plugins, des composants @apply et des layouts de production.',
      objectives: [
        'Configurer tailwind.config.js',
        'Étendre le thème et les variantes',
        'Créer des composants avec @layer et @apply',
        'Optimiser pour la production',
      ],
      projectId: 'projet-landing-tailwind',
      lessons: [
        lesson('tailwind.config.js', '24 min', [
          p('La configuration centralise le contenu scanné, les tokens du thème et les plugins. En v3, `content` est indispensable pour générer les classes utilisées.'),
          code('javascript', `/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ecfeff",
          500: "#06b6d4",
          700: "#0e7490",
          950: "#083344",
        },
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(94, 234, 212, 0.35)",
      },
    },
  },
  plugins: [],
};`, 'Configuration typique'),
          list([
            '`content` liste tous les fichiers où Tailwind doit chercher des classes.',
            '`theme.extend` ajoute des tokens sans écraser les valeurs par défaut.',
            '`darkMode: "class"` permet un basculement manuel.',
            'Les plugins ajoutent des composants et utilitaires.',
          ]),
          warn('Une classe construite dynamiquement (`bg-${couleur}-500`) n’est pas détectée : utilise une map complète ou une safelist.'),
        ]),
        lesson('@apply, @layer et composants', '22 min', [
          p('Pour les motifs très répétés, extrais des composants avec `@layer components` et `@apply`. Garde l’utilisation d’@apply raisonnable.'),
          code('css', `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  .btn-primary {
    @apply inline-flex items-center justify-center rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white transition hover:bg-teal-800 focus-visible:ring-4 focus-visible:ring-teal-300;
  }
  .card {
    @apply rounded-2xl border border-slate-200 bg-white p-6 shadow-sm;
  }
}`, 'Composants avec @apply'),
          list([
            '`@layer base` pour les styles globaux, `components` pour les composants, `utilities` pour les utilitaires.',
            '`@apply` ne peut utiliser que des classes générées.',
            'Préfère un composant React réutilisable pour les structures complexes.',
          ]),
          tip('Sur un projet Tailwind, les composants React et les classes utilitaires se complètent mieux que @apply partout.'),
        ]),
        lesson('Production et performance', '22 min', [
          p('Tailwind génère uniquement le CSS utilisé. En production, active la minification et vérifie que le contenu est correctement scanné.'),
          code('javascript', `// package.json
{
  "scripts": {
    "build": "vite build"
  }
}

// postcss.config.js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};`, 'Build de production'),
          list([
            'En v4, l’intégration passe souvent par `@tailwindcss/vite` et `@import "tailwindcss"`.',
            'Ne construis jamais de noms de classes par concaténation dynamique.',
            'Utilise `safelist` avec parcimonie si une classe est réellement dynamique.',
            'Mesure le CSS final et supprime les plugins inutilisés.',
          ]),
          demo(
            `<div class="mx-auto grid max-w-4xl gap-6 rounded-3xl bg-slate-950 p-8 text-white md:grid-cols-[1.2fr_0.8fr] md:items-center">
  <div><p class="text-xs font-bold uppercase tracking-[0.2em] text-teal-300">Design system</p><h2 class="mt-3 font-display text-4xl font-extrabold">Des tokens, pas des surprises.</h2><p class="mt-3 text-slate-300">Couleurs, espacements et typographie viennent de la configuration.</p></div>
  <div class="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15"><p class="font-mono text-sm text-teal-200">brand.500</p><p class="font-mono text-sm text-slate-300">font-display</p><p class="font-mono text-sm text-slate-300">shadow-glow</p></div>
</div>`,
            '',
            '',
            'Design system Tailwind',
          ),
        ]),
      ],
      exercises: [
        tx('Config content', 3, 'Écris une configuration Tailwind avec `content` incluant index.html et src/**/*.{js,jsx}.', `// tailwind.config.js\n`, `export default {\n  content: ["./index.html", "./src/**/*.{js,jsx}"],\n  theme: { extend: {} },\n  plugins: [],\n};`, ['code|content:', 'code|./index.html', 'code|./src/**/*.{js,jsx}'], { hint: 'Sans content, Tailwind ne sait pas quelles classes générer.' }),
        tx('Couleur de marque', 3, 'Ajoute une couleur `brand` avec 500 = #06b6d4 et 700 = #0e7490 dans `theme.extend.colors`.', `export default {\n  theme: {\n    extend: {\n      colors: {\n        // brand\n      }\n    }\n  }\n};`, `export default {\n  theme: {\n    extend: {\n      colors: {\n        brand: {\n          500: "#06b6d4",\n          700: "#0e7490",\n        }\n      }\n    }\n  }\n};`, ['code|brand:', 'code|500: "#06b6d4"', 'code|700: "#0e7490"'], { hint: 'Les couleurs personnalisées deviennent bg-brand-500, text-brand-700, etc.' }),
        tx('Police display', 3, 'Ajoute `display: ["Sora", "sans-serif"]` dans `theme.extend.fontFamily`.', `export default {\n  theme: {\n    extend: {\n      // fontFamily\n    }\n  }\n};`, `export default {\n  theme: {\n    extend: {\n      fontFamily: {\n        display: ["Sora", "sans-serif"],\n      }\n    }\n  }\n};`, ['code|fontFamily', 'code|display: ["Sora", "sans-serif"]'], { hint: 'La classe font-display sera générée.' }),
        tx('Ombre personnalisée', 3, 'Ajoute une ombre `glow` avec la valeur `0 0 40px rgba(94, 234, 212, 0.35)`.', `export default {\n  theme: {\n    extend: {\n      // boxShadow\n    }\n  }\n};`, `export default {\n  theme: {\n    extend: {\n      boxShadow: {\n        glow: "0 0 40px rgba(94, 234, 212, 0.35)",\n      }\n    }\n  }\n};`, ['code|boxShadow', 'code|glow:', 'code|rgba(94, 234, 212, 0.35)'], { hint: 'La classe shadow-glow sera disponible.' }),
        tx('Dark mode class', 3, 'Configure `darkMode: "class"` et un tableau content.', `export default {\n  // configuration\n};`, `export default {\n  darkMode: "class",\n  content: ["./index.html", "./src/**/*.{js,jsx}"],\n};`, ['code|darkMode: "class"', 'code|content:'], { hint: 'La classe dark sera posée sur html.' }),
        tx('Plugin forms', 3, 'Ajoute le plugin `@tailwindcss/forms` dans la configuration.', `export default {\n  plugins: [],\n};`, `import forms from "@tailwindcss/forms";\n\nexport default {\n  plugins: [forms],\n};`, ['code|@tailwindcss/forms', 'code|plugins: [forms]'], { hint: 'Installe le plugin puis importe-le.' }),
        tx('Composant @apply', 4, 'Crée `.btn-primary` avec `@apply` : inline-flex, rounded-xl, bg-teal-700, px-5, py-3, font-semibold, text-white.', `<style type="text/tailwindcss">\n  /* composant */\n</style>\n<button class="btn-primary">Envoyer</button>`, `<style type="text/tailwindcss">\n  @layer components {\n    .btn-primary {\n      @apply inline-flex rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white;\n    }\n  }\n</style>\n<button class="btn-primary">Envoyer</button>`, ['code|@layer components', 'code|@apply inline-flex', 'code|rounded-xl', 'code|bg-teal-700', 'class|btn-primary'], { hint: 'Le style doit être de type text/tailwindcss pour le CDN.' }),
        tx('Carte @apply', 4, 'Crée `.card` avec @apply : rounded-2xl, border, border-slate-200, bg-white, p-6, shadow-sm.', `<style type="text/tailwindcss">\n\n</style>\n<div class="card">Contenu</div>`, `<style type="text/tailwindcss">\n  @layer components {\n    .card {\n      @apply rounded-2xl border border-slate-200 bg-white p-6 shadow-sm;\n    }\n  }\n</style>\n<div class="card">Contenu</div>`, ['code|.card', 'code|@apply rounded-2xl', 'code|border-slate-200', 'class|card'], { hint: 'Un composant extrait évite de répéter 6 classes.' }),
        tx('Valeurs arbitraires', 4, 'Utilise des valeurs arbitraires : largeur 320px, couleur de fond #0f766e et rayon 20px.', `<div>Boîte</div>`, `<div class="w-[320px] bg-[#0f766e] rounded-[20px] p-6 text-white">Boîte</div>`, ['class|w-[320px]', 'class|bg-[#0f766e]', 'class|rounded-[20px]'], { hint: 'Les crochets permettent une valeur hors échelle.' }),
        tx('Variante personnalisée', 4, 'Ajoute une variante `hocus:` qui s’applique au hover et au focus via `addVariant`.', `// tailwind.config.js\n`, `import plugin from "tailwindcss/plugin";\n\nexport default {\n  plugins: [\n    plugin(({ addVariant }) => {\n      addVariant("hocus", ["&:hover", "&:focus"]);\n    }),\n  ],\n};`, ['code|addVariant', 'code|"hocus"', 'code|&:hover', 'code|&:focus'], { hint: 'addVariant crée tes propres préfixes.' }),
        tx('Container query', 4, 'Sur un conteneur, ajoute `@container` ; sur un enfant, `@md:flex`.', `<div class="rounded-2xl border p-4">\n  <div>\n    <p>A</p><p>B</p>\n  </div>\n</div>`, `<div class="@container rounded-2xl border p-4">\n  <div class="flex flex-col gap-2 @md:flex-row @md:items-center">\n    <p>A</p><p>B</p>\n  </div>\n</div>`, ['class|@container', 'class|@md:flex-row', 'class|@md:items-center', 'class|flex-col'], { hint: 'Les container queries réagissent à la largeur du conteneur.' }),
        tx('Plugin typography', 4, 'Utilise la classe `prose` sur un article et `prose-invert` sur un fond sombre.', `<article class="bg-slate-900 p-6 text-white">\n  <h2>Titre</h2><p>Un paragraphe.</p>\n</article>`, `<article class="prose prose-invert max-w-none p-6">\n  <h2>Titre</h2><p>Un paragraphe.</p>\n</article>`, ['class|prose', 'class|prose-invert', 'class|max-w-none'], { hint: 'prose stylise automatiquement le contenu riche.' }),
        tx('Aspect et dégradé', 4, 'Crée une bannière `aspect-[21/9]` avec un dégradé `from-teal-400` vers `to-indigo-600`.', `<div>\n\n</div>`, `<div class="aspect-[21/9] rounded-3xl bg-gradient-to-r from-teal-400 to-indigo-600"></div>`, ['class|aspect-[21/9]', 'class|bg-gradient-to-r', 'class|from-teal-400', 'class|to-indigo-600'], { hint: 'Les ratios arbitraires sont acceptés entre crochets.' }),
        tx('Filtres', 4, 'Applique `grayscale`, `blur-sm`, `contrast-125` à une image, avec `hover:grayscale-0`.', `<img src="https://picsum.photos/seed/f/600/400" alt="Image">`, `<img src="https://picsum.photos/seed/f/600/400" alt="Image" class="grayscale blur-sm contrast-125 transition hover:grayscale-0">`, ['class|grayscale', 'class|blur-sm', 'class|contrast-125', 'class|hover:grayscale-0', 'attr|img|alt'], { hint: 'Les filtres se combinent sur un même élément.' }),
        tx('Peer invalide', 4, 'Crée un champ avec `peer` et un message `peer-invalid:block`.', `<div>\n  <input type="email">\n  <p>Erreur</p>\n</div>`, `<div>\n  <input type="email" class="peer rounded-lg border border-slate-300 p-2">\n  <p class="hidden text-red-600 peer-invalid:block">E-mail invalide</p>\n</div>`, ['class|peer', 'class|peer-invalid:block', 'class|hidden', 'class|text-red-600'], { hint: 'Le message doit être un frère du champ peer.' }),
        tx('Aria variants', 4, 'Crée un bouton avec `aria-expanded="false"` et `aria-expanded:bg-slate-800`.', `<button>Menu</button>`, `<button aria-expanded="false" class="rounded-lg bg-slate-900 px-4 py-2 text-white aria-expanded:bg-slate-700">Menu</button>`, ['attrval|button|aria-expanded|false', 'class|aria-expanded:bg-slate-700'], { hint: 'Les variantes aria-* réagissent aux attributs.' }),
        tx('Data attribute variant', 4, 'Crée un élément avec `data-state="open"` et `data-[state=open]:bg-teal-700`.', `<div>Contenu</div>`, `<div data-state="open" class="rounded-xl bg-slate-900 p-4 text-white data-[state=open]:bg-teal-700">Contenu</div>`, ['attrval|div|data-state|open', 'class|data-[state=open]:bg-teal-700'], { hint: 'La syntaxe data-[clé=valeur]: cible un état.' }),
        tx('Design tokens', 5, 'Crée une config avec `colors.brand`, `fontFamily.display`, `boxShadow.glow` et `borderRadius.3xl`.', `export default {\n  theme: {\n    extend: {\n\n    }\n  }\n};`, `export default {\n  theme: {\n    extend: {\n      colors: { brand: { 500: "#06b6d4", 700: "#0e7490" } },\n      fontFamily: { display: ["Sora", "sans-serif"] },\n      boxShadow: { glow: "0 0 40px rgba(94,234,212,.35)" },\n      borderRadius: { "3xl": "1.5rem" }\n    }\n  }\n};`, ['code|colors:', 'code|fontFamily:', 'code|boxShadow:', 'code|borderRadius:', 'code|"3xl"'], { hint: 'Les tokens centralisent l’identité visuelle.' }),
        tx('Dashboard config', 5, 'Construis un dashboard avec `@container`, grille 2/4 stats et sidebar `lg:grid-cols-[240px_1fr]`.', `<div>\n\n</div>`, `<div class="grid min-h-screen grid-cols-1 lg:grid-cols-[240px_1fr]">\n  <aside class="hidden bg-slate-950 p-6 text-white lg:block">Admin</aside>\n  <main class="@container bg-slate-100 p-4 md:p-8">\n    <div class="grid grid-cols-2 gap-4 @md:grid-cols-4">\n      <div class="rounded-2xl bg-white p-4">30</div><div class="rounded-2xl bg-white p-4">300</div><div class="rounded-2xl bg-white p-4">90</div><div class="rounded-2xl bg-white p-4">8</div>\n    </div>\n  </main>\n</div>`, ['class|lg:grid-cols-[240px_1fr]', 'class|@container', 'class|@md:grid-cols-4', 'class|hidden', 'class|lg:block'], { hint: 'Combine grille responsive, container query et sidebar.' }),
        tx('Landing complète', 5, 'Assemble une landing : navbar, hero dégradé, trois features, pricing et footer sombre.', `<div>\n\n</div>`, `<div class="bg-slate-50">\n  <nav class="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4"><span class="font-bold">InitiaDev</span><a class="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white" href="#">Commencer</a></nav>\n  <section class="bg-gradient-to-br from-slate-950 to-teal-900 px-6 py-24 text-center text-white"><h1 class="text-5xl font-extrabold">Passe au niveau supérieur</h1><p class="mx-auto mt-4 max-w-xl text-teal-100">5 parcours, 313 exercices, 30 projets.</p></section>\n  <section class="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-3"><article class="rounded-2xl bg-white p-6 shadow-sm"><h2 class="font-bold">Cours</h2><p class="text-slate-600">Pas à pas.</p></article><article class="rounded-2xl bg-white p-6 shadow-sm"><h2 class="font-bold">Exercices</h2><p class="text-slate-600">Corrigés.</p></article><article class="rounded-2xl bg-white p-6 shadow-sm"><h2 class="font-bold">Projets</h2><p class="text-slate-600">Concrets.</p></article></section>\n  <footer class="bg-slate-950 py-6 text-center text-slate-400">© 2026 InitiaDev</footer>\n</div>`, ['class|bg-gradient-to-br', 'class|md:grid-cols-3', 'count|.rounded-2xl|3', 'class|bg-slate-950', 'text|Passe au niveau supérieur', 'text|© 2026'], { hint: 'Réutilise les patterns vus dans tout le parcours.' }),
        tx('Défi : design system complet', 5, 'Crée un mini design system : tokens (brand, display, glow), bouton @apply, carte @apply et une section demo.', `<style type="text/tailwindcss">\n\n</style>\n<div>\n\n</div>`, `<style type="text/tailwindcss">\n  @layer components {\n    .btn-brand { @apply inline-flex rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white shadow-lg hover:bg-teal-800; }\n    .card-brand { @apply rounded-3xl border border-slate-200 bg-white p-6 shadow-sm; }\n  }\n</style>\n<div class="mx-auto max-w-3xl bg-slate-50 p-8">\n  <div class="card-brand"><h2 class="text-2xl font-bold">Design system</h2><p class="mt-2 text-slate-600">Des composants cohérents et réutilisables.</p><button class="btn-brand mt-4">Action</button></div>\n</div>`, ['code|@layer components', 'code|.btn-brand', 'code|.card-brand', 'code|@apply', 'class|btn-brand', 'class|card-brand', 'code|rounded-3xl'], { hint: 'Un design system = tokens + composants + documentation.' }),
      ],
      quiz: [
        q('À quoi sert content dans tailwind.config ?', ['À charger le CSS', 'À scanner les fichiers où chercher les classes', 'À créer le HTML', 'À minifier les images'], 1, 'Tailwind analyse ces fichiers pour générer le CSS utilisé.'),
        q('Quelle directive ajoute des tokens sans écraser le thème ?', ['theme', 'theme.extend', 'extend.theme', 'plugins'], 1, 'theme.extend fusionne avec les valeurs par défaut.'),
        q('Que fait @apply ?', ['Importe un plugin', 'Applique des utilitaires dans une règle CSS', 'Compile le HTML', 'Crée un media query'], 1, '@apply insère les styles des utilitaires ciblés.'),
        q('Pourquoi éviter bg-${couleur}-500 ?', ['C’est invalide en CSS', 'Tailwind ne détecte pas la classe dynamique', 'Ça ralentit le HTML', 'La couleur est toujours noire'], 1, 'Le scanner a besoin de classes complètes et statiques.'),
        q('Quelle syntaxe cible un état data-open ?', ['data-open:', 'data-[state=open]:', 'open:', '[data=open]:'], 1, 'La variante data-[...] lit l’attribut.'),
        q('Quel outil compile Tailwind dans Vite ?', ['@tailwindcss/vite', 'tailwind-html', 'vite-tailwind-css', 'postcss-html'], 0, 'Le plugin officiel @tailwindcss/vite simplifie l’intégration.'),
      ],
    }),
  ],
}

export default track
