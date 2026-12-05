import { makeModule, lesson, p, h, code, list, tip, warn, demo, ex, q } from './helpers'

const cx = (title, difficulty, instructions, starter, solution, checks, previewHTML, extra = {}) =>
  ex(title, difficulty, instructions, starter, solution, checks, {
    language: 'css',
    previewHTML,
    ...extra,
  })

const P = {
  titre: '<h1 class="titre">InitiaDev</h1>',
  badge: '<div class="demo"><span class="badge">Nouveau</span></div>',
  centre: '<p class="centre">Un texte parfaitement centré.</p>',
  carte: '<article class="carte"><h2>Une carte</h2><p>Un contenu court pour tester mes styles.</p></article>',
  conteneur: '<div class="conteneur"><div class="boite">Largeur fixe</div></div>',
  puces: '<div><span class="puce">A</span><span class="puce">B</span><span class="puce">C</span></div>',
  menu: '<ul class="menu"><li>Accueil</li><li>Cours</li><li>Projets</li></ul>',
  lien: '<p>Découvre <a class="lien" href="#">la documentation</a> maintenant.</p>',
  degrade: '<div class="degrade">Dégradé</div>',
  theme: '<div class="theme"><button class="btn">Bouton accentué</button></div>',
  opacite: '<div class="image">Image atténuée</div>',
  texte: '<p class="texte important">Ce texte doit rester rouge malgré la classe .texte.</p>',
  texteSimple: '<p class="texte">Un texte à styliser avec soin.</p>',
  mini: '<article class="mini"><img src="https://picsum.photos/seed/csscard/400/220" alt="Paysage"><div class="corps"><h3>Escapade en montagne</h3><p>Trois jours au grand air.</p><a href="#">Découvrir</a></div></article>',
  row: '<div class="row"><div class="item">1</div><div class="item">2</div><div class="item">3</div></div>',
  bar: '<header class="bar"><span class="brand">InitiaDev</span><nav class="nav"><a href="#">Cours</a><a href="#">Projets</a></nav></header>',
  center: '<div class="center"><div class="child">Centré</div></div>',
  wrap: '<div class="wrap"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span></div>',
  layout: '<div class="layout"><aside class="side">Sidebar</aside><main class="main">Contenu principal</main></div>',
  grid: '<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>',
  areas: '<div class="page"><header class="head">Header</header><aside class="side">Sidebar</aside><main class="main">Main</main><footer class="foot">Footer</footer></div>',
  pos: '<div class="parent"><span class="badge">-30 %</span><p>Une carte avec un badge positionné.</p></div>',
  sticky: '<div class="scroll"><header class="sticky">En-tête collant</header><p>Ligne 1</p><p>Ligne 2</p><p>Ligne 3</p><p>Ligne 4</p><p>Ligne 5</p></div>',
  responsive: '<h1 class="responsive">Titre responsive</h1>',
  fluid: '<h1 class="fluid">Un titre fluide</h1>',
  ratio: '<div class="ratio"><div class="ratio-inner">16 / 9</div></div>',
  cover: '<div class="frame"><img class="cover" src="https://picsum.photos/seed/cover/800/300" alt="Paysage"></div>',
  container: '<div class="container"><div class="content"><h2>Zone centrée</h2><p>Une largeur maximale confortable.</p></div></div>',
  cards: '<div class="cards"><article>1</article><article>2</article><article>3</article><article>4</article></div>',
  navbar: '<nav class="navbar"><a class="brand" href="#">InitiaDev</a><div class="links"><a href="#">Cours</a><a href="#">Projets</a><a href="#">Contact</a></div></nav>',
  sidebar: '<div class="app"><aside class="sidebar"><p>Menu</p><p>Cours</p><p>Projets</p></aside><main class="content"><h2>Tableau de bord</h2><p>Contenu principal.</p></main></div>',
  holy: '<div class="page"><header class="head">Header</header><nav class="nav">Nav</nav><main class="main">Main</main><aside class="side">Aside</aside><footer class="foot">Footer</footer></div>',
  dashboard: '<div class="dashboard"><header class="top">Header</header><aside class="side">Menu</aside><main class="main">Graphiques</main><footer class="foot">Footer</footer></div>',
  trans: '<button class="btn">Survole-moi</button>',
  move: '<div class="box">Je monte au survol</div>',
  scale: '<div class="card">Je grossis au survol</div>',
  fade: '<div class="fade">Apparition</div>',
  loader: '<div class="loader" aria-label="Chargement"></div>',
  gradientText: '<h1 class="gradient-text">InitiaDev</h1>',
  glass: '<div class="glass"><h2>Apple Glass</h2><p>Un effet de verre moderne.</p></div>',
  filtered: '<img class="filtered" src="https://picsum.photos/seed/filter/400/260" alt="Image filtrée">',
  clipped: '<div class="clipped"></div>',
  themed: '<div class="theme"><button class="btn">Bouton</button><p class="text">Texte du thème</p></div>',
  dark: '<div class="app" data-theme="dark"><p class="text">Texte en mode sombre</p></div>',
  feature: '<div class="feature"><p>Fonctionnalité optionnelle</p></div>',
  layered: '<div class="layer"><p class="note">Texte en couche</p></div>',
  nested: '<article class="carte"><h2>Titre imbriqué</h2><p>Un paragraphe.</p></article>',
  isWhere: '<div class="list"><h2>Titre</h2><p>Paragraphe</p><a href="#">Lien</a></div>',
  has: '<article class="carte"><img src="https://picsum.photos/seed/has/400/180" alt=""><h3>Avec image</h3></article>',
  focus: '<form class="form"><label for="f">Nom</label><input id="f" type="text"></form>',
  motion: '<div class="animated">Mouvement</div>',
  scroll: '<div class="scrollbox"><a href="#bas">Aller en bas</a><div id="bas">Bas de page</div></div>',
  hoverCard: '<article class="card"><h2>Projet</h2><p>Survol pour l’effet.</p></article>',
  price: '<article class="plan"><h2>Pro</h2><p class="price">29 €</p><ul><li>Projets illimités</li><li>Suivi personnalisé</li></ul><a class="cta" href="#">Choisir</a></article>',
}

const track = {
  id: 'css',
  title: 'CSS',
  subtitle: 'Le design et la mise en page',
  icon: 'Palette',
  color: '#5eead4',
  gradient: 'linear-gradient(135deg,#2dd4bf,#3b82f6)',
  description:
    'Maîtrise la cascade, le box model, Flexbox, Grid, le responsive et les animations pour concevoir des interfaces mémorables.',
  level: 'Débutant → Expert',
  hours: '10 h',
  modules: [
    makeModule({
      id: 'css-bases',
      title: 'Bases CSS',
      level: 'Débutant',
      duration: '3 h',
      icon: 'Paintbrush',
      description:
        'Sélecteurs, couleurs, box model, typographie, pseudos-classes et variables : les fondations du design web.',
      objectives: [
        'Cibler les bons éléments avec les sélecteurs',
        'Comprendre le box model et les espacements',
        'Styliser du texte et des composants simples',
        'Utiliser les variables CSS',
      ],
      projectId: 'projet-carte-produit',
      lessons: [
        lesson('Sélecteurs, cascade et spécificité', '22 min', [
          p('Le CSS s’applique en cascade. Quand plusieurs règles visent un élément, la plus spécifique gagne, puis la dernière déclarée à spécificité égale.'),
          code('css', `/* Élément */ h1 { color: #0f172a; }
/* Classe */ .titre { color: #2563eb; }
/* Deux classes */ .titre.important { color: #dc2626; }
/* Identifiant */ #hero { background: #f8fafc; }

.btn:hover { background: #b6f36a; }
.carte p:first-child { font-weight: 700; }`, 'Sélecteurs essentiels'),
          list([
            'La classe est réutilisable, l’id doit rester unique.',
            'Évite `!important` : préfère une structure de sélecteurs plus claire.',
            'Les pseudo-classes comme `:hover`, `:focus` et `:first-child` réagissent à l’état.',
          ]),
          warn('La spécificité n’est pas une compétition : garde tes sélecteurs courts et prévisibles.'),
        ]),
        lesson('Box model et couleurs', '24 min', [
          p('Chaque élément est une boîte : contenu, padding, bordure et marge. `box-sizing: border-box` inclut padding et bordure dans la largeur déclarée.'),
          code('css', `*, *::before, *::after { box-sizing: border-box; }

.card {
  width: 320px;
  padding: 24px;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  background: linear-gradient(135deg, #ffffff, #f8fafc);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
}`, 'Une carte bien construite'),
          list([
            '`width` + `height` définissent la taille du contenu.',
            '`margin` espace vers l’extérieur, `padding` vers l’intérieur.',
            'Les couleurs peuvent être en hexadécimal, rgb, hsl ou via des variables.',
          ]),
          tip('Pour centrer horizontalement un bloc de largeur fixe : `margin-inline: auto;`.'),
          demo(
            `<div class="card"><h2>Carte CSS</h2><p>Padding, bordure, ombre et rayon.</p></div>`,
            `.card { max-width: 320px; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px; box-shadow: 0 12px 30px rgba(15,23,42,.12); background: linear-gradient(135deg,#fff,#f8fafc); }
.card h2 { margin: 0 0 8px; color: #0f172a; }
.card p { margin: 0; color: #475569; }`,
            '',
            'Box model en direct',
          ),
        ]),
        lesson('Typographie et variables', '20 min', [
          p('La typographie porte une grande partie de la lisibilité. Travaille la hiérarchie, la longueur de ligne et le contraste.'),
          code('css', `:root {
  --accent: #0f766e;
  --text: #0f172a;
  --muted: #64748b;
}

body {
  font-family: Inter, system-ui, sans-serif;
  color: var(--text);
  line-height: 1.6;
}

h1 { font-size: clamp(2rem, 5vw, 4rem); letter-spacing: -0.03em; }
p { max-width: 65ch; color: var(--muted); }`, 'Typographie fluide'),
          list([
            'Une ligne de texte confortable fait 45 à 75 caractères (`ch`).',
            '`line-height` entre 1.4 et 1.7 pour le corps de texte.',
            'Les variables centralisent les couleurs et permettent un thème sombre.',
          ]),
          tip('Contraste minimum recommandé : 4.5:1 pour le texte courant.'),
        ]),
      ],
      exercises: [
        cx('Colorer un titre', 1, 'Donne au titre `.titre` la couleur `#dc2626`.', `.titre {\n  /* à compléter */\n}`, `.titre {\n  color: #dc2626;\n}`, ['css|.titre|color|#dc2626', 'code|color'], P.titre, { hint: 'La propriété s’appelle color (et non text-color).' }),
        cx('Un badge teal', 1, 'Sur `.badge`, ajoute un fond `#0f766e`, un texte blanc, un padding de 6px 12px et des coins arrondis de 999px.', `.badge {\n\n}`, `.badge {\n  background-color: #0f766e;\n  color: #ffffff;\n  padding: 6px 12px;\n  border-radius: 999px;\n}`, ['css|.badge|background-color|#0f766e', 'css|.badge|color|#ffffff', 'css|.badge|padding-top|6px', 'css|.badge|padding-left|12px', 'css|.badge|border-radius|999px'], P.badge, { hint: 'Le padding accepte deux valeurs : vertical puis horizontal.' }),
        cx('Titre puissant', 1, 'Mets le titre `.titre` en 32px et en graisse 800.', `.titre {\n\n}`, `.titre {\n  font-size: 32px;\n  font-weight: 800;\n}`, ['css|.titre|font-size|32px', 'css|.titre|font-weight|800'], P.titre, { hint: 'font-size et font-weight sont deux propriétés distinctes.' }),
        cx('Centrer un paragraphe', 1, 'Centre le texte de `.centre`.', `.centre {\n\n}`, `.centre {\n  text-align: center;\n}`, ['css|.centre|text-align|center'], P.centre, { hint: 'text-align centre le texte à l’intérieur du bloc.' }),
        cx('Une carte avec bordure', 1, 'Sur `.carte` : bordure de 2px solide `#334155`, rayon de 16px et padding de 24px.', `.carte {\n\n}`, `.carte {\n  border: 2px solid #334155;\n  border-radius: 16px;\n  padding: 24px;\n}`, ['css|.carte|border-top-width|2px', 'css|.carte|border-top-style|solid', 'css|.carte|border-top-color|#334155', 'css|.carte|border-radius|16px', 'css|.carte|padding-top|24px'], P.carte, { hint: 'La propriété raccourcie border accepte largeur, style et couleur.' }),
        cx('Bloc centré', 1, 'Donne à `.conteneur` une largeur de 300px et centre-le horizontalement avec `margin: 0 auto`.', `.conteneur {\n\n}`, `.conteneur {\n  width: 300px;\n  margin: 0 auto;\n}`, ['css|.conteneur|width|300px', 'code|margin: 0 auto'], P.conteneur, { hint: 'Un bloc a besoin d’une largeur définie pour être centré avec auto.' }),
        cx('Box sizing', 1, 'Applique `box-sizing: border-box` à `.boite`, une largeur de 200px et un padding de 20px.', `.boite {\n\n}`, `.boite {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 20px;\n}`, ['css|.boite|box-sizing|border-box', 'css|.boite|width|200px', 'code|padding: 20px'], P.conteneur, { hint: 'border-box inclut le padding dans la largeur totale.' }),
        cx('Puces en ligne', 1, 'Affiche les `.puce` en `inline-block` avec un padding de 8px 12px.', `.puce {\n\n}`, `.puce {\n  display: inline-block;\n  padding: 8px 12px;\n}`, ['css|.puce|display|inline-block', 'css|.puce|padding-top|8px', 'css|.puce|padding-left|12px'], P.puces, { hint: 'inline-block accepte les paddings verticaux, contrairement à inline.' }),
        cx('Effet au survol', 2, 'Donne au bouton `.btn` un fond sombre, puis un fond `#b6f36a` au survol avec une transition de 0.2s.', `.btn {\n\n}\n\n.btn:hover {\n\n}`, `.btn {\n  background: #0f172a;\n  color: white;\n  transition: background 0.2s ease;\n}\n\n.btn:hover {\n  background: #b6f36a;\n  color: #0f172a;\n}`, ['css|.btn|background-color|#0f172a', 'code|:hover', 'code|transition', 'code|#b6f36a'], P.trans, { hint: 'La transition se déclare sur l’état de base, pas dans :hover.' }),
        cx('Menu horizontal', 2, 'Transforme la liste `.menu` : supprime les puces, le padding, affiche-la en flex avec un espace de 16px.', `.menu {\n\n}`, `.menu {\n  list-style: none;\n  padding: 0;\n  display: flex;\n  gap: 16px;\n}`, ['css|.menu|list-style-type|none', 'css|.menu|padding-left|0px', 'css|.menu|display|flex', 'css|.menu|gap|16px'], P.menu, { hint: 'list-style: none enlève les puces ; gap gère l’espace entre les enfants flex.' }),
        cx('Styliser un lien', 2, 'Donne au lien `.lien` la couleur `#7c3aed`, supprime le soulignement, et remets-le au survol.', `.lien {\n\n}\n\n.lien:hover {\n\n}`, `.lien {\n  color: #7c3aed;\n  text-decoration: none;\n}\n\n.lien:hover {\n  text-decoration: underline;\n}`, ['css|.lien|color|#7c3aed', 'css|.lien|text-decoration-line|none', 'code|:hover', 'code|underline'], P.lien, { hint: 'text-decoration: none retire le soulignement.' }),
        cx('Ombre douce', 2, 'Ajoute à `.carte` une ombre `0 10px 30px rgba(15, 23, 42, 0.15)`.', `.carte {\n\n}`, `.carte {\n  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.15);\n}`, ['code|box-shadow', 'code|rgba(15, 23, 42, 0.15)'], P.carte, { hint: 'box-shadow : décalage X, décalage Y, flou, couleur.' }),
        cx('Dégradé', 2, 'Applique à `.degrade` un dégradé linéaire à 135deg de `#fb923c` vers `#f43f5e`.', `.degrade {\n\n}`, `.degrade {\n  background-image: linear-gradient(135deg, #fb923c, #f43f5e);\n}`, ['csscontains|.degrade|background-image|linear-gradient', 'code|135deg', 'code|#fb923c', 'code|#f43f5e'], P.degrade, { hint: 'background-image accepte linear-gradient().' }),
        cx('Variable d’accent', 2, 'Déclare `--accent: #22c55e` sur `:root`, puis utilise-la comme fond du `.btn`.', `:root {\n\n}\n\n.btn {\n\n}`, `:root {\n  --accent: #22c55e;\n}\n\n.btn {\n  background-color: var(--accent);\n  color: #052e16;\n}`, ['code|--accent: #22c55e', 'code|var(--accent)', 'css|.btn|background-color|#22c55e'], P.theme, { hint: 'Une variable se lit avec var(--nom).' }),
        cx('Image atténuée', 2, 'Applique une opacité de 0.55 à `.image`.', `.image {\n\n}`, `.image {\n  opacity: 0.55;\n}`, ['css|.image|opacity|0.55'], P.opacite, { hint: 'opacity accepte une valeur entre 0 et 1.' }),
        cx('Texte en capitales', 2, 'Mets le texte de `.texte` en majuscules avec un espacement de 2px entre les lettres.', `.texte {\n\n}`, `.texte {\n  text-transform: uppercase;\n  letter-spacing: 2px;\n}`, ['css|.texte|text-transform|uppercase', 'css|.texte|letter-spacing|2px'], P.texteSimple, { hint: 'text-transform: uppercase transforme uniquement l’affichage.' }),
        cx('Confort de lecture', 3, 'Sur `.texte`, règle une hauteur de ligne de 1.8 et une largeur maximale de 60ch.', `.texte {\n\n}`, `.texte {\n  line-height: 1.8;\n  max-width: 60ch;\n}`, ['code|line-height: 1.8', 'code|max-width: 60ch'], P.texteSimple, { hint: 'ch correspond à la largeur du caractère 0.' }),
        cx('Conteneur de page', 3, 'Crée `.page` avec une largeur maximale de 640px, un padding de 24px et un centrage horizontal.', `.page {\n\n}`, `.page {\n  max-width: 640px;\n  padding: 24px;\n  margin: 0 auto;\n}`, ['css|.page|max-width|640px', 'css|.page|padding-top|24px', 'code|margin: 0 auto'], '<div class="page"><h1>Ma page</h1><p>Un contenu centré et confortable.</p></div>', { hint: 'max-width limite sans figer la largeur sur mobile.' }),
        cx('Spécificité maîtrisée', 3, 'Le paragraphe a les classes `texte` et `important`. Fais en sorte que `.important` impose la couleur `#dc2626` sans `!important`.', `.texte {\n  color: #64748b;\n}\n\n.important {\n\n}`, `.texte {\n  color: #64748b;\n}\n\n.important {\n  color: #dc2626;\n}`, ['css|.texte|color|#dc2626', 'code|.important', 'notcode|!important'], P.texte, { hint: 'Deux classes de même spécificité : la dernière règle gagne.' }),
        cx('Mini carte complète', 4, 'Style `.mini` : fond blanc, rayon 18px, ombre douce, image 100% en haut, padding 20px dans `.corps`, titre en 20px et lien sans soulignement.', `.mini {\n\n}\n\n.mini img {\n\n}\n\n.corps {\n\n}\n\n.corps h3 {\n\n}\n\n.corps a {\n\n}`, `.mini {\n  max-width: 400px;\n  background: #ffffff;\n  border-radius: 18px;\n  overflow: hidden;\n  box-shadow: 0 14px 40px rgba(15, 23, 42, 0.14);\n}\n\n.mini img {\n  width: 100%;\n  display: block;\n}\n\n.corps {\n  padding: 20px;\n}\n\n.corps h3 {\n  font-size: 20px;\n  margin: 0 0 8px;\n}\n\n.corps a {\n  text-decoration: none;\n  color: #0f766e;\n  font-weight: 700;\n}`, ['css|.mini|background-color|#ffffff', 'css|.mini|border-radius|18px', 'code|box-shadow', 'code|width: 100%', 'css|.corps|padding-top|20px', 'css|.corps h3|font-size|20px', 'css|.corps a|text-decoration-line|none'], P.mini, { hint: 'overflow: hidden évite que l’image dépasse des coins arrondis.' }),
      ],
      quiz: [
        q('Quelle propriété change la couleur du texte ?', ['background', 'color', 'font-color', 'text-style'], 1, 'color contrôle la couleur du texte.'),
        q('Que fait box-sizing: border-box ?', ['Ajoute une bordure', 'Inclut padding et bordure dans width', 'Supprime les marges', 'Centre le bloc'], 1, 'La largeur déclarée inclut padding et bordure.'),
        q('Quel sélecteur cible un élément au survol ?', [':active', ':focus', ':hover', ':visited'], 2, 'hover correspond au survol de la souris.'),
        q('Comment déclarer une variable CSS ?', ['$accent: red', '--accent: red', 'var accent = red', '@accent red'], 1, 'Les variables commencent par -- et s’utilisent avec var().'),
        q('Quelle unité est relative à la largeur du caractère 0 ?', ['em', 'rem', 'ch', 'vw'], 2, 'ch est basée sur la largeur du glyphe 0.'),
        q('Quelle propriété centre le texte ?', ['align-items', 'justify-content', 'text-align', 'vertical-align'], 2, 'text-align: center centre le texte dans son bloc.'),
      ],
    }),
    makeModule({
      id: 'css-layout',
      title: 'Layout & responsive',
      level: 'Intermédiaire',
      duration: '3 h 30',
      icon: 'LayoutGrid',
      description:
        'Construis des interfaces solides avec Flexbox, Grid, le positionnement et une approche mobile-first.',
      objectives: [
        'Maîtriser les axes Flexbox',
        'Créer des grilles complexes avec CSS Grid',
        'Gérer le positionnement et le z-index',
        'Adapter une interface à tous les écrans',
      ],
      projectId: 'projet-dashboard-css',
      lessons: [
        lesson('Flexbox en profondeur', '26 min', [
          p('Flexbox aligne des éléments sur un axe principal et un axe secondaire. `justify-content` agit sur l’axe principal, `align-items` sur l’axe secondaire.'),
          code('css', `.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.layout {
  display: flex;
  gap: 24px;
}

.layout main { flex: 1; min-width: 0; }
.layout aside { flex: 0 0 240px; }`, 'Navbar et layout flexibles'),
          list([
            '`flex: 1` = `flex-grow: 1; flex-shrink: 1; flex-basis: 0%`.',
            '`flex-wrap: wrap` permet le passage à la ligne.',
            '`min-width: 0` évite les débordements de texte dans un enfant flex.',
          ]),
          tip('Utilise `gap` plutôt que des marges entre les enfants : le code est plus simple et plus fiable.'),
        ]),
        lesson('CSS Grid et zones nommées', '26 min', [
          p('Grid est idéal pour les layouts à deux dimensions. Les zones nommées rendent la structure lisible.'),
          code('css', `.page {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  min-height: 100vh;
  gap: 16px;
}

.head { grid-area: header; }
.side { grid-area: sidebar; }
.main { grid-area: main; }
.foot { grid-area: footer; }`, 'Layout avec grid-template-areas'),
          list([
            '`repeat(3, 1fr)` crée trois colonnes égales.',
            '`minmax(220px, 1fr)` combine minimum et maximum.',
            '`auto-fit` + `minmax` crée une grille responsive sans media query.',
          ]),
          warn('Grid et Flexbox se complètent : Grid pour la page, Flex pour les composants.'),
        ]),
        lesson('Responsive mobile-first', '24 min', [
          p('Commence par le mobile, puis ajoute de la complexité avec des media queries `min-width`. Cette approche évite de surcharger les petits écrans.'),
          code('css', `.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 640px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(4, 1fr); }
}

h1 { font-size: clamp(2rem, 5vw, 4rem); }`, 'Grille mobile-first'),
          list([
            'Choisis des points de rupture selon le contenu, pas selon les appareils.',
            '`clamp(min, idéal, max)` crée une typographie fluide.',
            '`aspect-ratio` réserve les bonnes proportions avant le chargement.',
          ]),
          tip('Teste toujours au clavier et avec une largeur de 320px.'),
        ]),
      ],
      exercises: [
        cx('Ligne flex', 2, 'Affiche `.row` en flex avec un espace de 12px.', `.row {\n\n}`, `.row {\n  display: flex;\n  gap: 12px;\n}`, ['css|.row|display|flex', 'css|.row|gap|12px'], P.row, { hint: 'display: flex active Flexbox sur le conteneur.' }),
        cx('Barre espacée', 2, 'Dans `.bar`, place le logo à gauche et la navigation à droite avec `justify-content: space-between`.', `.bar {\n\n}`, `.bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}`, ['css|.bar|display|flex', 'css|.bar|justify-content|space-between'], P.bar, { hint: 'space-between pousse les enfants aux extrémités.' }),
        cx('Centrage vertical', 2, 'Centre `.child` horizontalement et verticalement dans `.center` avec Flexbox et une hauteur de 240px.', `.center {\n\n}`, `.center {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 240px;\n}`, ['css|.center|display|flex', 'css|.center|align-items|center', 'css|.center|justify-content|center', 'css|.center|height|240px'], P.center, { hint: 'Les deux axes doivent être centrés.' }),
        cx('Retour à la ligne', 2, 'Autorise `.wrap` à passer à la ligne et fixe un espace de 10px.', `.wrap {\n\n}`, `.wrap {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}`, ['css|.wrap|display|flex', 'css|.wrap|flex-wrap|wrap', 'css|.wrap|gap|10px'], P.wrap, { hint: 'Sans flex-wrap, les enfants se compressent au lieu de passer à la ligne.' }),
        cx('Contenu extensible', 3, 'Fais en sorte que `.main` prenne tout l’espace restant et que `.side` garde 240px.', `.layout {\n  display: flex;\n  gap: 16px;\n}\n\n.side {\n\n}\n\n.main {\n\n}`, `.layout {\n  display: flex;\n  gap: 16px;\n}\n\n.side {\n  flex: 0 0 240px;\n}\n\n.main {\n  flex: 1;\n  min-width: 0;\n}`, ['css|.side|flex-basis|240px', 'css|.main|flex-grow|1', 'code|min-width: 0'], P.layout, { hint: 'flex: 0 0 240px signifie pas de croissance, pas de rétrécissement, base 240px.' }),
        cx('Grille de trois colonnes', 2, 'Affiche `.grid` en grille de trois colonnes égales avec `repeat(3, 1fr)`.', `.grid {\n\n}`, `.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}`, ['css|.grid|display|grid', 'code|grid-template-columns: repeat(3, 1fr)'], P.grid, { hint: '1fr signifie une fraction de l’espace disponible.' }),
        cx('Espacement de grille', 2, 'Ajoute un gap de 16px à `.grid`.', `.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n}`, `.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px;\n}`, ['css|.grid|gap|16px', 'css|.grid|display|grid'], P.grid, { hint: 'gap s’applique aux lignes et aux colonnes.' }),
        cx('Zones nommées', 3, 'Construis `.page` en grille : header sur toute la largeur, sidebar de 240px, main à droite, footer sur toute la largeur. Utilise `grid-template-areas`.', `.page {\n\n}`, `.page {\n  display: grid;\n  grid-template-columns: 240px 1fr;\n  grid-template-areas:\n    "head head"\n    "side main"\n    "foot foot";\n  gap: 16px;\n}\n\n.head { grid-area: head; }\n.side { grid-area: side; }\n.main { grid-area: main; }\n.foot { grid-area: foot; }`, ['css|.page|display|grid', 'code|grid-template-areas', 'code|"head head"', 'code|grid-area: head', 'code|grid-area: main'], P.areas, { hint: 'Chaque nom de zone doit être utilisé avec grid-area.' }),
        cx('Badge positionné', 3, 'Place `.parent` en position relative et `.badge` en absolute à 8px du haut et de la droite.', `.parent {\n\n}\n\n.badge {\n\n}`, `.parent {\n  position: relative;\n}\n\n.badge {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n}`, ['css|.parent|position|relative', 'css|.badge|position|absolute', 'css|.badge|top|8px', 'css|.badge|right|8px'], P.pos, { hint: 'Un enfant absolute se positionne par rapport au parent relative le plus proche.' }),
        cx('En-tête collant', 3, 'Rends `.sticky` collant en haut de son conteneur scrollable.', `.sticky {\n\n}`, `.sticky {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  background: #ffffff;\n}`, ['css|.sticky|position|sticky', 'css|.sticky|top|0px', 'code|z-index: 10'], P.sticky, { hint: 'position: sticky nécessite un seuil top, bottom, left ou right.' }),
        cx('Media query', 3, 'Par défaut `.responsive` est en 24px ; à partir de 768px, passe-le à 40px. Utilise mobile-first.', `.responsive {\n  font-size: 24px;\n}\n\n/* media query */`, `.responsive {\n  font-size: 24px;\n}\n\n@media (min-width: 768px) {\n  .responsive {\n    font-size: 40px;\n  }\n}`, ['code|@media (min-width: 768px)', 'code|font-size: 40px', 'css|.responsive|font-size|40px'], P.responsive, { hint: 'La règle de base est mobile, la media query améliore les grands écrans.' }),
        cx('Typographie fluide', 3, 'Utilise `clamp(2rem, 5vw, 4rem)` pour la taille de `.fluid`.', `.fluid {\n\n}`, `.fluid {\n  font-size: clamp(2rem, 5vw, 4rem);\n}`, ['code|clamp(2rem, 5vw, 4rem)'], P.fluid, { hint: 'À une largeur de preview donnée, la valeur calculée peut être proche du minimum.' }),
        cx('Ratio 16/9', 3, 'Donne à `.ratio` un ratio de 16/9 et un fond sombre.', `.ratio {\n\n}`, `.ratio {\n  aspect-ratio: 16 / 9;\n  background: #0f172a;\n  color: white;\n  display: grid;\n  place-items: center;\n}`, ['code|aspect-ratio: 16 / 9', 'css|.ratio|background-color|#0f172a', 'css|.ratio|display|grid'], P.ratio, { hint: 'aspect-ratio remplace le hack du padding-top.' }),
        cx('Image recadrée', 3, 'Dans `.frame`, l’image `.cover` doit remplir 100% de la largeur et 220px de hauteur, avec `object-fit: cover`.', `.frame {\n\n}\n\n.cover {\n\n}`, `.frame {\n  height: 220px;\n  overflow: hidden;\n}\n\n.cover {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}`, ['css|.frame|height|220px', 'code|width: 100%', 'css|.cover|height|220px', 'css|.cover|object-fit|cover'], P.cover, { hint: 'object-fit contrôle le remplissage de l’image dans son cadre.' }),
        cx('Conteneur responsive', 4, 'Crée `.container` avec une largeur maximale de 960px, un padding horizontal de 16px et un centrage automatique.', `.container {\n\n}`, `.container {\n  max-width: 960px;\n  padding-inline: 16px;\n  margin-inline: auto;\n}`, ['css|.container|max-width|960px', 'css|.container|padding-left|16px', 'code|margin-inline: auto'], P.container, { hint: 'padding-inline et margin-inline sont des raccourcis logiques.' }),
        cx('Grille auto-responsive', 4, 'Crée `.cards` en grille avec `repeat(auto-fit, minmax(220px, 1fr))` et un gap de 16px.', `.cards {\n\n}`, `.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}`, ['css|.cards|display|grid', 'code|repeat(auto-fit, minmax(220px, 1fr))', 'css|.cards|gap|16px'], P.cards, { hint: 'auto-fit crée autant de colonnes que possible.' }),
        cx('Navbar responsive', 4, 'Construis `.navbar` en flex, espace entre les groupes, alignement centré, padding 16px 24px, fond blanc et une ombre légère.', `.navbar {\n\n}`, `.navbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 24px;\n  background: #ffffff;\n  box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08);\n}`, ['css|.navbar|display|flex', 'css|.navbar|align-items|center', 'css|.navbar|justify-content|space-between', 'css|.navbar|padding-top|16px', 'css|.navbar|padding-left|24px', 'code|box-shadow'], P.navbar, { hint: 'Pense aux petits écrans : la navbar devra peut-être se replier.' }),
        cx('Sidebar et contenu', 4, 'Crée `.app` en grille avec une colonne de 240px et une colonne fluide. Ajoute un gap de 20px.', `.app {\n\n}`, `.app {\n  display: grid;\n  grid-template-columns: 240px 1fr;\n  gap: 20px;\n}`, ['css|.app|display|grid', 'code|grid-template-columns: 240px 1fr', 'css|.app|gap|20px'], P.sidebar, { hint: '1fr occupe tout l’espace restant.' }),
        cx('Requête de conteneur', 4, 'Prépare `.container` en conteneur (`container-type: inline-size`) puis change la couleur du `.content` à partir de 480px avec `@container`.', `.container {\n\n}\n\n/* @container */`, `.container {\n  container-type: inline-size;\n}\n\n.content {\n  color: #334155;\n}\n\n@container (min-width: 480px) {\n  .content {\n    color: #0f766e;\n  }\n}`, ['code|container-type: inline-size', 'code|@container (min-width: 480px)', 'code|color: #0f766e'], P.container, { hint: 'Les container queries adaptent un composant à son conteneur, pas à l’écran.' }),
        cx('Holy grail layout', 5, 'Construis un layout complet : header et footer pleine largeur, nav à gauche, aside à droite, main au centre. Utilise `grid-template-areas`.', `.page {\n\n}`, `.page {\n  display: grid;\n  grid-template-columns: 180px 1fr 200px;\n  grid-template-areas:\n    "head head head"\n    "nav main side"\n    "foot foot foot";\n  gap: 12px;\n  min-height: 420px;\n}\n.head { grid-area: head; }\n.nav { grid-area: nav; }\n.main { grid-area: main; }\n.side { grid-area: side; }\n.foot { grid-area: foot; }`, ['css|.page|display|grid', 'code|grid-template-areas', 'code|"nav main side"', 'code|grid-template-columns: 180px 1fr 200px', 'code|grid-area: nav'], P.holy, { hint: 'Le holy grail = header, footer, deux sidebars et un contenu central.' }),
        cx('Dashboard complet', 5, 'Crée `.dashboard` : header et footer pleine largeur, sidebar de 220px, main fluide. Ajoute gap 16px et min-height 500px.', `.dashboard {\n\n}`, `.dashboard {\n  display: grid;\n  grid-template-columns: 220px 1fr;\n  grid-template-areas:\n    "top top"\n    "side main"\n    "foot foot";\n  gap: 16px;\n  min-height: 500px;\n}\n.top { grid-area: top; }\n.side { grid-area: side; }\n.main { grid-area: main; }\n.foot { grid-area: foot; }`, ['css|.dashboard|display|grid', 'code|"side main"', 'css|.dashboard|gap|16px', 'css|.dashboard|min-height|500px', 'code|grid-area: top'], P.dashboard, { hint: 'Nomme chaque zone puis associe-la à un élément.' }),
        cx('Pricing responsive', 5, 'Crée `.pricing` en grille auto-fit minmax(240px, 1fr), gap 20px, et `.plan` avec padding 24px, bordure et rayon 16px.', `.pricing {\n\n}\n\n.plan {\n\n}`, `.pricing {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 20px;\n}\n\n.plan {\n  padding: 24px;\n  border: 1px solid #e2e8f0;\n  border-radius: 16px;\n  background: #ffffff;\n}`, ['css|.pricing|display|grid', 'code|repeat(auto-fit, minmax(240px, 1fr))', 'css|.pricing|gap|20px', 'css|.plan|padding-top|24px', 'css|.plan|border-radius|16px'], '<div class="pricing"><article class="plan"><h2>Starter</h2><p>Gratuit</p></article><article class="plan"><h2>Pro</h2><p>29 €</p></article><article class="plan"><h2>Team</h2><p>79 €</p></article></div>', { hint: 'Les cartes se réorganisent automatiquement selon la largeur.' }),
      ],
      quiz: [
        q('Quelle propriété aligne sur l’axe principal en Flexbox ?', ['align-items', 'justify-content', 'place-items', 'grid-auto-flow'], 1, 'justify-content agit sur l’axe principal.'),
        q('Que fait flex: 1 ?', ['Fixe la largeur à 1px', 'Autorise la croissance et le rétrécissement', 'Centre l’élément', 'Crée une colonne'], 1, 'flex: 1 donne une base 0 et permet de remplir l’espace.'),
        q('Quelle valeur crée des colonnes égales en Grid ?', ['repeat(3, 1fr)', 'repeat(3, auto)', '3fr', 'columns: 3'], 0, '1fr représente une fraction égale de l’espace.'),
        q('Quel positionnement reste visible au scroll dans son conteneur ?', ['absolute', 'fixed', 'sticky', 'relative'], 2, 'sticky se comporte comme relative puis fixed selon le seuil.'),
        q('Quelle approche responsive est recommandée ?', ['Desktop-first', 'Mobile-first', 'Tablet-first', 'Print-first'], 1, 'On part du mobile puis on enrichit avec min-width.'),
        q('Que fait object-fit: cover ?', ['Étire l’image', 'Recadre pour remplir sans déformer', 'Ajoute une bordure', 'Floute l’image'], 1, 'L’image remplit le cadre en conservant ses proportions.'),
      ],
    }),
    makeModule({
      id: 'css-avance',
      title: 'Animations & CSS avancé',
      level: 'Expert',
      duration: '3 h 30',
      icon: 'Sparkles',
      description:
        'Transitions, keyframes, effets visuels, thèmes, :has(), container queries et architecture CSS professionnelle.',
      objectives: [
        'Créer des animations performantes',
        'Maîtriser les effets visuels modernes',
        'Organiser un thème avec des variables',
        'Utiliser les sélecteurs avancés à bon escient',
      ],
      projectId: 'projet-landing-page',
      lessons: [
        lesson('Transitions et keyframes', '24 min', [
          p('Une transition interpole entre deux états. Une animation à keyframes peut enchaîner plusieurs étapes et se répéter.'),
          code('css', `.btn {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.18);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
.fade { animation: fadeIn 0.6s ease both; }`, 'Micro-interaction et apparition'),
          list([
            'Anime de préférence `transform` et `opacity` : le navigateur les optimise.',
            '`will-change` est un dernier recours, pas une décoration.',
            'Respecte `prefers-reduced-motion` pour l’accessibilité.',
          ]),
          warn('Évite d’animer width, height, top ou left sur de longues durées : cela déclenche des recalculs de layout.'),
        ]),
        lesson('Effets visuels modernes', '22 min', [
          p('Dégradés, backdrop-filter, clip-path, mix-blend-mode et filtres permettent des interfaces riches sans image.'),
          code('css', `.glass {
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.24);
  backdrop-filter: blur(14px);
  border-radius: 20px;
}

.text-gradient {
  background: linear-gradient(90deg, #b6f36a, #5eead4, #818cf8);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}`, 'Verre et texte dégradé'),
          tip('Prévois toujours un contraste de secours si backdrop-filter n’est pas supporté.'),
        ]),
        lesson('Architecture CSS avancée', '24 min', [
          p('Les couches `@layer`, les custom properties et les sélecteurs modernes permettent de garder un CSS prévisible à grande échelle.'),
          code('css', `@layer reset, base, components, utilities;

@layer components {
  .card {
    --card-padding: 24px;
    padding: var(--card-padding);
    border-radius: 16px;
  }
  .card:has(img) { border: 1px solid #e2e8f0; }
  .card :is(h2, h3) { margin-block: 0 8px; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`, 'CSS moderne et accessible'),
          list([
            '`@layer` ordonne la cascade sans multiplier les `!important`.',
            '`:is()` et `:where()` simplifient les listes de sélecteurs.',
            '`:has()` permet de styliser un parent selon son contenu.',
            '`@supports` teste une fonctionnalité avant de l’utiliser.',
          ]),
          demo(
            `<div class="glass"><h2>Glassmorphism</h2><p>Un effet de verre, sans image.</p></div>`,
            `body{background:linear-gradient(135deg,#0f172a,#134e4a);padding:32px;min-height:100vh}
.glass{max-width:360px;padding:24px;border-radius:20px;color:#fff;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);backdrop-filter:blur(14px);box-shadow:0 20px 50px rgba(0,0,0,.3)}
.glass h2{margin:0 0 8px}.glass p{margin:0;color:#d1fae5}`,
            '',
            'Effet verre',
          ),
        ]),
      ],
      exercises: [
        cx('Transition douce', 2, 'Ajoute à `.btn` une transition de 0.2s sur `background-color` et `transform`.', `.btn {\n\n}`, `.btn {\n  background: #0f172a;\n  color: white;\n  padding: 12px 20px;\n  border: 0;\n  border-radius: 10px;\n  transition: background-color 0.2s ease, transform 0.2s ease;\n}`, ['code|transition', 'code|0.2s', 'code|transform'], P.trans, { hint: 'Tu peux cibler plusieurs propriétés dans une seule transition.' }),
        cx('Légère élévation', 2, 'Au survol de `.box`, déplace-la de -6px verticalement avec `transform`.', `.box {\n\n}\n\n.box:hover {\n\n}`, `.box {\n  transition: transform 0.2s ease;\n}\n\n.box:hover {\n  transform: translateY(-6px);\n}`, ['code|translateY(-6px)', 'code|:hover', 'code|transition'], P.move, { hint: 'translateY négatif déplace vers le haut.' }),
        cx('Zoom au survol', 2, 'Au survol de `.card`, applique `transform: scale(1.04)` et une ombre.', `.card {\n  transition: transform 0.25s ease;\n}\n\n.card:hover {\n\n}`, `.card {\n  transition: transform 0.25s ease;\n}\n\n.card:hover {\n  transform: scale(1.04);\n  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.18);\n}`, ['code|scale(1.04)', 'code|box-shadow', 'code|:hover'], P.scale, { hint: 'scale agrandit sans modifier la mise en page des voisins.' }),
        cx('Apparition en keyframes', 2, 'Crée `@keyframes fadeIn` qui passe de opacity 0 à 1 et applique-la à `.fade` en 0.6s.', `@keyframes fadeIn {\n\n}\n\n.fade {\n\n}`, `@keyframes fadeIn {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n\n.fade {\n  animation: fadeIn 0.6s ease both;\n}`, ['code|@keyframes fadein', 'code|opacity: 0', 'code|opacity: 1', 'code|animation: fadein 0.6s'], P.fade, { hint: 'Le nom des keyframes est sensible à la casse.' }),
        cx('Loader animé', 3, 'Crée un loader : `.loader` de 40px, bordure de 4px, une bordure supérieure colorée, un rayon de 50% et une animation de rotation infinie.', `.loader {\n\n}\n\n@keyframes spin {\n\n}`, `.loader {\n  width: 40px;\n  height: 40px;\n  border: 4px solid #e2e8f0;\n  border-top-color: #0f766e;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n\n@keyframes spin {\n  to { transform: rotate(360deg); }\n}`, ['css|.loader|width|40px', 'css|.loader|border-radius|50%', 'code|animation: spin 0.8s linear infinite', 'code|rotate(360deg)'], P.loader, { hint: 'La rotation est une animation transform performante.' }),
        cx('Texte dégradé', 3, 'Applique à `.gradient-text` un dégradé horizontal et fais apparaître le dégradé dans le texte.', `.gradient-text {\n\n}`, `.gradient-text {\n  background: linear-gradient(90deg, #b6f36a, #5eead4, #818cf8);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}`, ['code|linear-gradient(90deg', 'code|background-clip: text', 'code|color: transparent'], P.gradientText, { hint: 'Trois propriétés sont nécessaires : background, clip et color transparent.' }),
        cx('Effet verre', 3, 'Crée `.glass` : fond blanc semi-transparent, bordure claire, `backdrop-filter: blur(12px)` et rayon 20px.', `.glass {\n\n}`, `.glass {\n  background: rgba(255, 255, 255, 0.12);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  backdrop-filter: blur(12px);\n  border-radius: 20px;\n  padding: 24px;\n}`, ['code|backdrop-filter: blur(12px)', 'code|background: rgba(255, 255, 255, 0.12)', 'css|.glass|border-radius|20px', 'css|.glass|padding-top|24px'], P.glass, { hint: 'L’effet est visible si l’arrière-plan est coloré.' }),
        cx('Filtre monochrome', 3, 'Applique à `.filtered` un filtre `grayscale(1)` et un léger flou de 1px.', `.filtered {\n\n}`, `.filtered {\n  filter: grayscale(1) blur(1px);\n}`, ['code|grayscale(1)', 'code|blur(1px)', 'code|filter'], P.filtered, { hint: 'Plusieurs filtres peuvent être chaînés.' }),
        cx('Découpe circulaire', 3, 'Donne à `.clipped` un `clip-path` circulaire à 50%, une taille de 180px et un fond dégradé.', `.clipped {\n\n}`, `.clipped {\n  width: 180px;\n  height: 180px;\n  background: linear-gradient(135deg, #22c55e, #0ea5e9);\n  clip-path: circle(50% at 50% 50%);\n}`, ['css|.clipped|width|180px', 'code|clip-path', 'code|circle(50% at 50% 50%)', 'code|linear-gradient'], P.clipped, { hint: 'clip-path découpe la boîte selon une forme.' }),
        cx('Thème par variables', 4, 'Déclare `--main: #0f766e` et `--text: #ecfeff` sur `:root`, puis utilise-les pour le fond du `.theme` et la couleur du `.text`.', `:root {\n\n}\n\n.theme {\n\n}\n\n.text {\n\n}`, `:root {\n  --main: #0f766e;\n  --text: #ecfeff;\n}\n\n.theme {\n  background: var(--main);\n  padding: 24px;\n}\n\n.text {\n  color: var(--text);\n}`, ['code|--main: #0f766e', 'css|.theme|background-color|#0f766e', 'code|var(--text)', 'css|.text|color|#ecfeff'], P.themed, { hint: 'Les variables rendent un thème complet modifiable en un seul endroit.' }),
        cx('Mode sombre', 4, 'Quand `.app` a `data-theme="dark"`, le texte `.text` doit devenir `#f8fafc`.', `.text {\n  color: #0f172a;\n}\n\n/* mode sombre */`, `.text {\n  color: #0f172a;\n}\n\n[data-theme="dark"] .text {\n  color: #f8fafc;\n}`, ['code|[data-theme="dark"]', 'css|.text|color|#f8fafc'], P.dark, { hint: 'Le sélecteur d’attribut cible data-theme="dark".' }),
        cx('Feature query', 4, 'Utilise `@supports (backdrop-filter: blur(1px))` pour appliquer un fond translucide à `.feature`.', `.feature {\n  background: #f1f5f9;\n}\n\n/* @supports */`, `.feature {\n  background: #f1f5f9;\n}\n\n@supports (backdrop-filter: blur(1px)) {\n  .feature {\n    background: rgba(255, 255, 255, 0.6);\n  }\n}`, ['code|@supports (backdrop-filter: blur(1px))', 'code|background: rgba(255, 255, 255, 0.6)'], P.feature, { hint: 'Le navigateur applique le bloc uniquement si la propriété est supportée.' }),
        cx('Cascade par couches', 4, 'Déclare `@layer base, components;` puis mets la règle `.note` dans `@layer components`.', `@layer base, components;\n\n/* Ajoute la couche components */`, `@layer base, components;\n\n@layer components {\n  .note {\n    color: #0f766e;\n    font-weight: 700;\n  }\n}`, ['code|@layer base, components', 'code|@layer components', 'css|.note|color|#0f766e'], P.layered, { hint: 'L’ordre des couches définit la priorité de la cascade.' }),
        cx('Nesting CSS', 4, 'Utilise l’imbrication native pour cibler le `h2` à l’intérieur de `.carte` et lui donner la couleur `#0f766e`.', `.carte {\n\n}`, `.carte {\n  padding: 20px;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n\n  & h2 {\n    color: #0f766e;\n    margin-top: 0;\n  }\n}`, ['code|& h2', 'css|.carte h2|color|#0f766e', 'css|.carte|border-radius|12px'], P.nested, { hint: 'Le & représente le sélecteur parent.' }),
        cx(':is et :where', 4, 'Utilise `:is(h2, p, a)` pour donner à ces trois éléments la couleur `#334155`.', `.list :is(h2, p, a) {\n\n}`, `.list :is(h2, p, a) {\n  color: #334155;\n}`, ['code|:is(h2, p, a)', 'css|.list h2|color|#334155', 'css|.list p|color|#334155', 'css|.list a|color|#334155'], P.isWhere, { hint: ':is() simplifie une liste de sélecteurs.' }),
        cx(':has()', 4, 'Donne à `.carte` une bordure de 2px `#0f766e` uniquement lorsqu’elle contient une image.', `.carte:has(img) {\n\n}`, `.carte:has(img) {\n  border: 2px solid #0f766e;\n  border-radius: 12px;\n}`, ['code|:has(img)', 'css|.carte|border-top-width|2px', 'css|.carte|border-top-color|#0f766e'], P.has, { hint: 'Le sélecteur parent est stylisé selon la présence d’un enfant.' }),
        cx('Focus visible', 4, 'Sur `.form input:focus-visible`, ajoute un contour de 3px `#0f766e` et supprime le contour par défaut.', `.form input:focus-visible {\n\n}`, `.form input:focus-visible {\n  outline: 3px solid #0f766e;\n  outline-offset: 2px;\n}`, ['code|:focus-visible', 'code|outline: 3px solid #0f766e', 'code|outline-offset: 2px'], P.focus, { hint: 'Ne supprime jamais le focus sans le remplacer.' }),
        cx('Réduire les animations', 5, 'Ajoute une media query `prefers-reduced-motion: reduce` qui réduit la durée des animations et transitions à 0.01ms.', `@media (prefers-reduced-motion: reduce) {\n\n}`, `@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}`, ['code|prefers-reduced-motion: reduce', 'code|animation-duration: 0.01ms', 'code|transition-duration: 0.01ms'], P.motion, { hint: 'C’est une exigence d’accessibilité pour les personnes sensibles au mouvement.' }),
        cx('Défilement fluide', 5, 'Active `scroll-behavior: smooth` sur `.scrollbox` et cache le débordement horizontal.', `.scrollbox {\n\n}`, `.scrollbox {\n  scroll-behavior: smooth;\n  overflow-x: hidden;\n  max-height: 220px;\n  overflow-y: auto;\n}`, ['code|scroll-behavior: smooth', 'code|overflow-x: hidden', 'css|.scrollbox|overflow-x|hidden'], P.scroll, { hint: 'Le défilement fluide doit aussi respecter reduced-motion.' }),
        cx('Carte interactive', 5, 'Sur `.card`, ajoute une transition, et au survol : translation de -8px, ombre forte et bordure `#0f766e`.', `.card {\n\n}\n\n.card:hover {\n\n}`, `.card {\n  padding: 24px;\n  border: 2px solid transparent;\n  border-radius: 16px;\n  background: #ffffff;\n  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;\n}\n\n.card:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.2);\n  border-color: #0f766e;\n}`, ['code|transition', 'code|translateY(-8px)', 'code|box-shadow', 'code|border-color: #0f766e'], P.hoverCard, { hint: 'Trois propriétés animées, une seule transition.' }),
        cx('Pricing card experte', 5, 'Finalise `.plan` : fond dégradé sombre, texte blanc, rayon 24px, padding 32px, et `.price` en 40px avec couleur `#b6f36a`.', `.plan {\n\n}\n\n.price {\n\n}`, `.plan {\n  background: linear-gradient(160deg, #0f172a, #134e4a);\n  color: #f8fafc;\n  border-radius: 24px;\n  padding: 32px;\n  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.28);\n}\n\n.price {\n  font-size: 40px;\n  font-weight: 800;\n  color: #b6f36a;\n  margin: 8px 0 20px;\n}`, ['css|.plan|border-radius|24px', 'css|.plan|padding-top|32px', 'css|.plan|color|#f8fafc', 'code|linear-gradient', 'css|.price|font-size|40px', 'css|.price|color|#b6f36a'], P.price, { hint: 'Un composant premium combine dégradé, ombre et hiérarchie.' }),
        cx('Landing hero animé', 5, 'Crée `.hero` en grille centrée, min-height 520px, dégradé sombre, texte blanc ; anime le `h1` avec `fadeUp` en 0.8s.', `.hero {\n\n}\n\n@keyframes fadeUp {\n\n}\n\n.hero h1 {\n\n}`, `.hero {\n  display: grid;\n  place-items: center;\n  text-align: center;\n  min-height: 520px;\n  padding: 40px;\n  background: radial-gradient(circle at 30% 20%, #134e4a, #0f172a 70%);\n  color: #f8fafc;\n  border-radius: 24px;\n}\n\n@keyframes fadeUp {\n  from { opacity: 0; transform: translateY(24px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n.hero h1 {\n  animation: fadeUp 0.8s ease both;\n  font-size: clamp(2.5rem, 6vw, 5rem);\n}`, ['css|.hero|display|grid', 'css|.hero|min-height|520px', 'code|radial-gradient', 'code|@keyframes fadeup', 'code|animation: fadeup 0.8s', 'code|clamp(2.5rem, 6vw, 5rem)'], '<section class="hero"><div><h1>Construis demain.</h1><p>Une hero section qui donne envie.</p></div></section>', { hint: 'Combine layout, dégradé, typographie fluide et animation.' }),
      ],
      quiz: [
        q('Quelles propriétés sont les plus performantes à animer ?', ['width et height', 'top et left', 'transform et opacity', 'margin et padding'], 2, 'Le navigateur peut les traiter sur la couche de composition.'),
        q('Que fait backdrop-filter: blur(12px) ?', ['Floute l’élément', 'Floute ce qui est derrière l’élément', 'Ajoute une ombre', 'Réduit l’opacité'], 1, 'Il applique un filtre à l’arrière-plan visible à travers l’élément.'),
        q('Quel sélecteur cible un parent contenant une image ?', ['.parent > img', '.parent:has(img)', '.parent img', '.parent + img'], 1, ':has() cible l’élément selon ses descendants.'),
        q('À quoi sert @supports ?', ['À importer une police', 'À tester la prise en charge d’une propriété', 'À créer une variable', 'À fusionner des fichiers'], 1, '@supports active du CSS conditionnellement.'),
        q('Quelle media query respecte les préférences de mouvement ?', ['prefers-color-scheme', 'prefers-reduced-motion', 'orientation', 'hover'], 1, 'prefers-reduced-motion détecte la demande de réduction des animations.'),
        q('Que fait @layer components ?', ['Charge un fichier', 'Place des règles dans une couche de cascade', 'Crée un composant React', 'Compile le CSS'], 1, 'Les layers organisent l’ordre de priorité de la cascade.'),
      ],
    }),
  ],
}

export default track
