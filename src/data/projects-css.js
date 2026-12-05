import { projet } from './project-helpers'

const cssProjects = [
  projet({
    id: 'projet-carte-produit',
    title: 'Carte produit',
    tagline: 'Une fiche e-commerce qui donne envie de cliquer',
    description:
      'Compose une carte produit avec image, badge de promotion, catégorie, prix barré et bouton d’ajout au panier.',
    trackId: 'css',
    moduleId: 'css-bases',
    level: 'Débutant',
    difficulty: 2,
    hours: '1 h 30',
    icon: 'ShoppingBag',
    gradient: 'linear-gradient(135deg,#2dd4bf,#3b82f6)',
    skills: ['box model', 'position', 'ombres', 'hover'],
    brief: [
      'Crée une carte avec coins arrondis et ombre douce.',
      'Positionne un badge de réduction en absolu sur l’image.',
      'Mets en avant le prix actuel et barre l’ancien.',
      'Donne au bouton une largeur complète et un état hover.',
    ],
    steps: [
      'Structure le visuel et les informations.',
      'Applique overflow: hidden pour contenir l’image.',
      'Positionne le badge dans un parent relative.',
    ],
    tips: [
      'Un parent en position: relative sert de repère au badge absolu.',
      'object-fit: cover évite les images déformées.',
      'Le hover doit rester perceptible mais discret.',
    ],
    starter: {
      html: `<article class="produit">
  <div class="visuel">
    <span class="badge">-20 %</span>
    <img src="https://picsum.photos/seed/casque/640/420" alt="Casque audio Nova">
  </div>
  <div class="infos">
    <p class="categorie">Audio</p>
    <h2>Casque Nova</h2>
    <p class="prix">79 € <s>99 €</s></p>
    <button class="ajouter">Ajouter au panier</button>
  </div>
</article>`,
      css: `/* Carte, badge, prix et bouton */`,
      js: '',
    },
    solution: {
      html: `<article class="produit">
  <div class="visuel">
    <span class="badge">-20 %</span>
    <img src="https://picsum.photos/seed/casque/640/420" alt="Casque audio Nova">
  </div>
  <div class="infos">
    <p class="categorie">Audio</p>
    <h2>Casque Nova</h2>
    <p class="prix">79 € <s>99 €</s></p>
    <button class="ajouter">Ajouter au panier</button>
  </div>
</article>`,
      css: `.produit {
  max-width: 380px;
  margin: 24px auto;
  overflow: hidden;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.16);
}
.visuel { position: relative; }
.visuel img {
  display: block;
  width: 100%;
  height: 220px;
  object-fit: cover;
}
.badge {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 6px 10px;
  border-radius: 999px;
  background: #dc2626;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
}
.infos { padding: 20px; }
.categorie {
  margin: 0;
  color: #0f766e;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.prix { font-size: 24px; font-weight: 800; }
.prix s { color: #94a3b8; font-size: 16px; font-weight: 400; }
.ajouter {
  width: 100%;
  padding: 12px;
  border: 0;
  border-radius: 12px;
  background: #0f766e;
  color: #ffffff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;
}
.ajouter:hover { background: #115e59; }`,
      js: '',
    },
    checks: [
      'sel|.produit',
      'text|79 €',
      'css|.produit|border-radius|24px',
      'css|.produit|overflow|hidden',
      'css|.badge|position|absolute',
      'css|.visuel img|height|220px',
      'css|.ajouter|background-color|rgb(15, 118, 110)',
      'sel|.badge',
    ],
  }),

  projet({
    id: 'projet-dashboard-css',
    title: 'Dashboard CSS',
    tagline: 'Une interface d’administration en grille',
    description:
      'Construis un tableau de bord avec sidebar fixe, en-tête, cartes de statistiques et panneau d’activité.',
    trackId: 'css',
    moduleId: 'css-layout',
    level: 'Intermédiaire',
    difficulty: 3,
    hours: '2 h',
    icon: 'LayoutDashboard',
    gradient: 'linear-gradient(135deg,#22d3ee,#6366f1)',
    skills: ['CSS Grid', 'sidebar', 'cartes', 'responsive'],
    brief: [
      'Une grille principale avec sidebar de 240px et contenu fluide.',
      'Trois cartes de statistiques alignées en grille.',
      'Un en-tête avec titre et badge Admin.',
      'Un panneau d’activité avec des barres.',
    ],
    steps: [
      'Pose la grille principale.',
      'Construis la sidebar et l’en-tête.',
      'Ajoute les cartes puis le panneau.',
    ],
    tips: [
      'min-height: 100vh garde le fond sur toute la hauteur.',
      'Grid gère très bien les dashboards à deux colonnes.',
      'Sur mobile, tu pourrais passer la sidebar en haut.',
    ],
    starter: {
      html: `<div class="dashboard">
  <aside class="side">
    <h1>Initia</h1>
    <nav>
      <a href="#">Vue d'ensemble</a>
      <a href="#">Cours</a>
      <a href="#">Réglages</a>
    </nav>
  </aside>
  <main class="main">
    <header class="top"><h2>Vue d'ensemble</h2><span class="pill">Admin</span></header>
    <section class="stats">
      <article class="card"><p>Visites</p><strong>12 480</strong></article>
      <article class="card"><p>Inscrits</p><strong>1 204</strong></article>
      <article class="card"><p>Projets</p><strong>30</strong></article>
    </section>
    <section class="panel"><h3>Activité</h3><div class="bars"><span></span><span></span><span></span><span></span><span></span></div></section>
  </main>
</div>`,
      css: `/* Grille, sidebar, cartes et panneau */`,
      js: '',
    },
    solution: {
      html: `<div class="dashboard">
  <aside class="side">
    <h1>Initia</h1>
    <nav>
      <a href="#">Vue d'ensemble</a>
      <a href="#">Cours</a>
      <a href="#">Réglages</a>
    </nav>
  </aside>
  <main class="main">
    <header class="top"><h2>Vue d'ensemble</h2><span class="pill">Admin</span></header>
    <section class="stats">
      <article class="card"><p>Visites</p><strong>12 480</strong></article>
      <article class="card"><p>Inscrits</p><strong>1 204</strong></article>
      <article class="card"><p>Projets</p><strong>30</strong></article>
    </section>
    <section class="panel"><h3>Activité</h3><div class="bars"><span></span><span></span><span></span><span></span><span></span></div></section>
  </main>
</div>`,
      css: `.dashboard {
  display: grid;
  grid-template-columns: 240px 1fr;
  min-height: 100vh;
  background: #f1f5f9;
}
.side {
  width: 240px;
  padding: 24px;
  background: #0f172a;
  color: #e2e8f0;
}
.side nav { display: grid; gap: 10px; }
.side a { color: #94a3b8; text-decoration: none; }
.side a:first-child { color: #5eead4; }
.main { padding: 24px; }
.top { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.pill {
  padding: 4px 12px;
  border-radius: 999px;
  background: #ccfbf1;
  color: #0f766e;
  font-size: 13px;
  font-weight: 700;
}
.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: 20px 0;
}
.card {
  padding: 20px;
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
}
.card p { margin: 0; color: #64748b; }
.card strong { font-size: 28px; }
.panel {
  padding: 20px;
  border-radius: 16px;
  background: #ffffff;
}
.bars { display: flex; align-items: flex-end; gap: 12px; height: 120px; }
.bars span {
  flex: 1;
  border-radius: 8px 8px 0 0;
  background: linear-gradient(180deg, #2dd4bf, #0f766e);
  height: 40%;
}
.bars span:nth-child(2) { height: 70%; }
.bars span:nth-child(3) { height: 55%; }
.bars span:nth-child(4) { height: 90%; }
.bars span:nth-child(5) { height: 65%; }`,
      js: '',
    },
    checks: [
      'css|.dashboard|display|grid',
      'code|min-height: 100vh',
      'css|.side|width|240px',
      'css|.stats|display|grid',
      'count|.card|3',
      'css|.card|border-radius|16px',
      'sel|.pill',
      'code|grid-template-columns',
    ],
  }),

  projet({
    id: 'projet-landing-page',
    title: 'Landing page',
    tagline: 'Une page de lancement qui convertit',
    description:
      'Conçois une landing page complète : navigation, hero, trois bénéfices, appel à l’action et pied de page.',
    trackId: 'css',
    moduleId: 'css-avance',
    level: 'Intermédiaire',
    difficulty: 3,
    hours: '2 h',
    icon: 'Rocket',
    gradient: 'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
    skills: ['hero', 'grille responsive', 'dégradés', 'CTA'],
    brief: [
      'Une navigation avec logo et bouton d’action.',
      'Un hero centré avec titre fort et sous-titre.',
      'Trois cartes de bénéfices en grille.',
      'Un appel à l’action final et un footer.',
    ],
    steps: [
      'Construis la navbar.',
      'Travaille le hero : espacement, taille, contraste.',
      'Ajoute les features puis le CTA.',
    ],
    tips: [
      'Un seul message principal dans le hero.',
      'Les zones cliquables doivent mesurer au moins 44px de haut.',
      'Le contraste du texte sur fond coloré est essentiel.',
    ],
    starter: {
      html: `<nav class="nav">
  <span class="logo">InitiaDev</span>
  <a class="btn" href="#">Commencer</a>
</nav>
<section class="hero">
  <h1>Passe au niveau supérieur</h1>
  <p>Apprends en construisant.</p>
</section>
<section class="features">
  <article class="feature"><h2>Cours</h2><p>Pas à pas.</p></article>
  <article class="feature"><h2>Exercices</h2><p>Corrigés.</p></article>
  <article class="feature"><h2>Projets</h2><p>Concrets.</p></article>
</section>
<footer>© 2026 InitiaDev</footer>`,
      css: `/* Navbar, hero, grille et footer */`,
      js: '',
    },
    solution: {
      html: `<nav class="nav">
  <span class="logo">InitiaDev</span>
  <a class="btn" href="#">Commencer</a>
</nav>

<section class="hero">
  <p class="eyebrow">5 parcours · 313 exercices</p>
  <h1>Passe au niveau supérieur</h1>
  <p class="lead">Apprends le web en construisant de vrais projets, du premier div au déploiement.</p>
  <a class="btn" href="#features">Découvrir les parcours</a>
</section>

<section id="features" class="features">
  <article class="feature">
    <h2>Cours</h2>
    <p>Des leçons courtes, illustrées et progressives.</p>
  </article>
  <article class="feature">
    <h2>Exercices</h2>
    <p>Une correction automatique pour chaque défi.</p>
  </article>
  <article class="feature">
    <h2>Projets</h2>
    <p>Trente projets pour construire ton portfolio.</p>
  </article>
</section>

<section class="cta">
  <h2>Commence aujourd'hui</h2>
  <p>Ton premier projet t'attend.</p>
  <a class="btn" href="#">Créer mon parcours</a>
</section>

<footer>© 2026 InitiaDev — Apprends en construisant.</footer>`,
      css: `.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px;
}
.logo { font-weight: 800; }
.btn {
  display: inline-block;
  padding: 12px 20px;
  border-radius: 12px;
  background: #0f766e;
  color: #ffffff;
  font-weight: 700;
  text-decoration: none;
}
.hero {
  padding: 80px 24px;
  text-align: center;
  background: linear-gradient(135deg, #ecfeff, #eef2ff);
}
.eyebrow { color: #0f766e; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; }
.hero h1 { max-width: 760px; margin: 12px auto; font-size: 48px; }
.lead { max-width: 560px; margin: 0 auto 24px; color: #475569; }
.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  max-width: 1040px;
  margin: 0 auto;
  padding: 48px 24px;
}
.feature {
  padding: 24px;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
}
.cta {
  margin: 24px;
  padding: 48px 24px;
  border-radius: 24px;
  background: #0f172a;
  color: #ffffff;
  text-align: center;
}
.cta p { color: #cbd5e1; }
footer { padding: 32px 24px; text-align: center; color: #64748b; }`,
      js: '',
    },
    checks: [
      'css|.hero|text-align|center',
      'css|.hero h1|font-size|48px',
      'css|.features|display|grid',
      'count|.feature|3',
      'css|.btn|background-color|rgb(15, 118, 110)',
      'sel|footer',
      'text|Commence aujourd',
    ],
  }),

  projet({
    id: 'projet-galerie-grid',
    title: 'Galerie en grille',
    tagline: 'Six images, une grille qui respire',
    description:
      'Crée une galerie responsive en CSS Grid avec six figures légendées, coins arrondis et effet de survol.',
    trackId: 'css',
    moduleId: 'css-layout',
    level: 'Débutant',
    difficulty: 2,
    hours: '1 h',
    icon: 'Images',
    gradient: 'linear-gradient(135deg,#34d399,#22d3ee)',
    skills: ['CSS Grid', 'responsive', 'hover', 'figcaption'],
    brief: [
      'Une grille auto-fit avec un minimum de 180px.',
      'Six figures contenant une image et une légende.',
      'Un gap de 16px et des coins arrondis.',
      'Un léger zoom de l’image au survol.',
    ],
    steps: [
      'Ajoute les six figures avec des images différentes.',
      'Active la grille et le gap.',
      'Masque le débordement pour le zoom.',
    ],
    tips: [
      'repeat(auto-fit, minmax(180px, 1fr)) crée une grille fluide.',
      'overflow: hidden garde le zoom dans les coins arrondis.',
      'Chaque image doit avoir un alt pertinent.',
    ],
    starter: {
      html: `<div class="galerie">
  <figure><img src="https://picsum.photos/seed/g1/600/400" alt="Paysage 1"><figcaption>Image 1</figcaption></figure>
  <!-- Ajoute cinq autres figures -->
</div>`,
      css: `/* Grille responsive et effet de survol */`,
      js: '',
    },
    solution: {
      html: `<div class="galerie">
  <figure><img src="https://picsum.photos/seed/g1/600/400" alt="Paysage de montagne"><figcaption>Montagne</figcaption></figure>
  <figure><img src="https://picsum.photos/seed/g2/600/400" alt="Forêt brumeuse"><figcaption>Forêt</figcaption></figure>
  <figure><img src="https://picsum.photos/seed/g3/600/400" alt="Plage au coucher du soleil"><figcaption>Plage</figcaption></figure>
  <figure><img src="https://picsum.photos/seed/g4/600/400" alt="Ville la nuit"><figcaption>Ville</figcaption></figure>
  <figure><img src="https://picsum.photos/seed/g5/600/400" alt="Désert rouge"><figcaption>Désert</figcaption></figure>
  <figure><img src="https://picsum.photos/seed/g6/600/400" alt="Lac calme"><figcaption>Lac</figcaption></figure>
</div>`,
      css: `.galerie {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  max-width: 1040px;
  margin: 0 auto;
}
figure {
  margin: 0;
  overflow: hidden;
  border-radius: 16px;
  background: #f8fafc;
}
figure img {
  display: block;
  width: 100%;
  height: 160px;
  object-fit: cover;
  transition: transform 0.35s ease;
}
figure:hover img { transform: scale(1.06); }
figcaption { padding: 10px 14px; color: #475569; font-size: 14px; }`,
      js: '',
    },
    checks: [
      'css|.galerie|display|grid',
      'code|repeat(auto-fit',
      'css|.galerie|gap|16px',
      'count|figure|6',
      'attr|img|alt',
      'css|figure|border-radius|16px',
      'code|scale(1.06)',
    ],
  }),

  projet({
    id: 'projet-carte-3d',
    title: 'Carte 3D',
    tagline: 'Un flip card en pur CSS',
    description:
      'Construis une carte qui se retourne au survol grâce à perspective, transform-style et backface-visibility.',
    trackId: 'css',
    moduleId: 'css-avance',
    level: 'Avancé',
    difficulty: 4,
    hours: '1 h 30',
    icon: 'Boxes',
    gradient: 'linear-gradient(135deg,#818cf8,#22d3ee)',
    skills: ['3D CSS', 'perspective', 'transitions', 'backface'],
    brief: [
      'Une scène avec perspective de 900px.',
      'Une carte avec deux faces superposées.',
      'Rotation de 180° sur l’axe Y au survol.',
      'La face arrière est déjà retournée et masquée.',
    ],
    steps: [
      'Prépare la scène et la carte.',
      'Positionne les deux faces en absolu.',
      'Ajoute la transition et la rotation.',
    ],
    tips: [
      'Sans perspective, la 3D paraît plate.',
      'transform-style: preserve-3d garde les enfants en 3D.',
      'backface-visibility: hidden évite de voir la face arrière.',
    ],
    starter: {
      html: `<div class="scene">
  <article class="carte3d">
    <div class="face avant"><h2>InitiaDev</h2><p>Survole la carte</p></div>
    <div class="face arriere"><h2>Expert</h2><p>Tu maîtrises la 3D CSS.</p></div>
  </article>
</div>`,
      css: `/* Perspective, faces et rotation */`,
      js: '',
    },
    solution: {
      html: `<div class="scene">
  <article class="carte3d">
    <div class="face avant"><h2>InitiaDev</h2><p>Survole la carte</p></div>
    <div class="face arriere"><h2>Expert</h2><p>Tu maîtrises la 3D CSS.</p></div>
  </article>
</div>`,
      css: `.scene {
  perspective: 900px;
  width: 320px;
  margin: 40px auto;
}
.carte3d {
  position: relative;
  height: 200px;
  transform-style: preserve-3d;
  transition: transform 0.6s ease;
}
.carte3d:hover { transform: rotateY(180deg); }
.face {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  border-radius: 24px;
  backface-visibility: hidden;
  color: #ffffff;
  text-align: center;
}
.avant { background: linear-gradient(135deg, #0f766e, #0f172a); }
.arriere {
  background: linear-gradient(135deg, #1e293b, #4338ca);
  transform: rotateY(180deg);
}`,
      js: '',
    },
    checks: [
      'css|.scene|perspective|900px',
      'code|transform-style: preserve-3d',
      'code|rotateY(180deg)',
      'csscontains|.carte3d|transition|0.6s',
      'css|.face|backface-visibility|hidden',
      'count|.face|2',
      'css|.face|position|absolute',
    ],
  }),

  projet({
    id: 'projet-loader-anime',
    title: 'Loader animé',
    tagline: 'Une animation soignée et accessible',
    description:
      'Crée un loader circulaire animé, un titre en dégradé et une variante respectant prefers-reduced-motion.',
    trackId: 'css',
    moduleId: 'css-avance',
    level: 'Intermédiaire',
    difficulty: 3,
    hours: '1 h',
    icon: 'LoaderCircle',
    gradient: 'linear-gradient(135deg,#5eead4,#818cf8)',
    skills: ['keyframes', 'animation', 'dégradé de texte', 'accessibilité'],
    brief: [
      'Un cercle de 56px avec bordure partielle colorée.',
      'Une rotation infinie via @keyframes.',
      'Un titre avec dégradé de texte.',
      'Une règle prefers-reduced-motion qui coupe l’animation.',
    ],
    steps: [
      'Construis le cercle avec border-radius: 50%.',
      'Déclare l’animation spin et applique-la.',
      'Ajoute le dégradé de texte et la règle d’accessibilité.',
    ],
    tips: [
      'Une bordure transparente révèle la partie colorée.',
      'background-clip: text permet un dégradé sur le texte.',
      'Respecte toujours les préférences de mouvement.',
    ],
    starter: {
      html: `<div class="demo">
  <div class="loader" aria-label="Chargement"></div>
  <h1 class="gradient-text">Chargement…</h1>
  <p class="reduced">Respecte les préférences de mouvement.</p>
</div>`,
      css: `/* Cercle, keyframes et dégradé */`,
      js: '',
    },
    solution: {
      html: `<div class="demo">
  <div class="loader" aria-label="Chargement"></div>
  <h1 class="gradient-text">Chargement…</h1>
  <p class="reduced">Respecte les préférences de mouvement.</p>
</div>`,
      css: `.demo { padding: 32px; text-align: center; }
.loader {
  width: 56px;
  height: 56px;
  margin: 0 auto 20px;
  border: 6px solid #e2e8f0;
  border-top-color: #0f766e;
  border-radius: 50%;
  animation: spin 0.9s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
.gradient-text {
  font-size: 36px;
  background: linear-gradient(90deg, #0f766e, #4338ca);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.reduced { color: #64748b; }
@media (prefers-reduced-motion: reduce) {
  .loader { animation: none; }
}`,
      js: '',
    },
    checks: [
      'sel|.loader',
      'css|.loader|width|56px',
      'css|.loader|border-radius|50%',
      'code|@keyframes spin',
      'code|animation: spin',
      'code|background-clip: text',
      'code|prefers-reduced-motion',
    ],
  }),
]

export default cssProjects
