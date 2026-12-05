import { projet } from './project-helpers'

const frameworkProjects = [
  projet({
    id: 'projet-dashboard-bootstrap',
    title: 'Dashboard Bootstrap',
    tagline: 'Un back-office responsive en quelques classes',
    description:
      'Assemble un tableau de bord Bootstrap avec navbar, sidebar, cartes de statistiques et tableau de commandes.',
    trackId: 'bootstrap',
    moduleId: 'bs-grille',
    level: 'Débutant',
    difficulty: 2,
    hours: '1 h 30',
    icon: 'LayoutPanelTop',
    gradient: 'linear-gradient(135deg,#8b5cf6,#6366f1)',
    framework: 'bootstrap',
    skills: ['grille', 'navbar', 'cards', 'table'],
    brief: [
      'Une navbar sombre avec la marque InitiaDev.',
      'Une sidebar col-lg-2 et un contenu col-lg-10.',
      'Trois cartes de statistiques dans une row.',
      'Un tableau de commandes avec badges.',
    ],
    steps: [
      'Pose le container-fluid et la row principale.',
      'Ajoute les cartes avec col-md-4.',
      'Termine par le tableau responsive.',
    ],
    tips: [
      'Chaque colonne doit vivre dans une row.',
      'table-responsive évite le débordement sur mobile.',
      'Les utilitaires p-*, g-* et mb-* remplacent beaucoup de CSS.',
    ],
    starter: {
      html: `<div class="container-fluid">
  <div class="row">
    <aside class="col-lg-2 bg-dark text-white p-3">Menu</aside>
    <main class="col-lg-10 p-4">
      <h1>Tableau de bord</h1>
      <!-- Cartes et tableau -->
    </main>
  </div>
</div>`,
      css: '',
      js: '',
    },
    solution: {
      html: `<nav class="navbar navbar-dark bg-dark px-3">
  <span class="navbar-brand mb-0 h1">InitiaDev</span>
  <span class="badge text-bg-success">En ligne</span>
</nav>

<div class="container-fluid">
  <div class="row min-vh-100">
    <aside class="col-lg-2 bg-dark text-white p-3">
      <p class="text-uppercase small text-secondary">Navigation</p>
      <ul class="nav flex-column gap-2">
        <li class="nav-item"><a class="nav-link text-white active" href="#">Vue d'ensemble</a></li>
        <li class="nav-item"><a class="nav-link text-secondary" href="#">Commandes</a></li>
        <li class="nav-item"><a class="nav-link text-secondary" href="#">Clients</a></li>
      </ul>
    </aside>

    <main class="col-lg-10 p-4 bg-light">
      <h1 class="h3 mb-4">Tableau de bord</h1>

      <div class="row g-3 mb-4">
        <div class="col-md-4">
          <div class="card shadow-sm border-0">
            <div class="card-body">
              <p class="text-secondary mb-1">Visites</p>
              <p class="fs-3 fw-bold mb-0">12 480</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card shadow-sm border-0">
            <div class="card-body">
              <p class="text-secondary mb-1">Inscrits</p>
              <p class="fs-3 fw-bold mb-0">1 204</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card shadow-sm border-0">
            <div class="card-body">
              <p class="text-secondary mb-1">Projets</p>
              <p class="fs-3 fw-bold mb-0">30</p>
            </div>
          </div>
        </div>
      </div>

      <div class="card border-0 shadow-sm">
        <div class="card-body">
          <h2 class="h5 mb-3">Dernières commandes</h2>
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead><tr><th>Client</th><th>Montant</th><th>Statut</th></tr></thead>
              <tbody>
                <tr><td>Ada Lovelace</td><td>89 €</td><td><span class="badge text-bg-success">Payée</span></td></tr>
                <tr><td>Alan Turing</td><td>54 €</td><td><span class="badge text-bg-warning">En attente</span></td></tr>
                <tr><td>Grace Hopper</td><td>120 €</td><td><span class="badge text-bg-success">Payée</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>`,
      css: '',
      js: '',
    },
    checks: [
      'class|container-fluid',
      'class|row',
      'class|col-lg-2',
      'class|col-lg-10',
      'count|.card|4',
      'class|table',
      'class|badge',
      'text|Tableau de bord',
    ],
  }),

  projet({
    id: 'projet-pricing-bootstrap',
    title: 'Pricing Bootstrap',
    tagline: 'Trois offres, une décision claire',
    description:
      'Compose une section de tarifs avec trois cartes Bootstrap, une offre mise en avant et des listes de fonctionnalités.',
    trackId: 'bootstrap',
    moduleId: 'bs-formulaires',
    level: 'Intermédiaire',
    difficulty: 3,
    hours: '1 h 30',
    icon: 'BadgeEuro',
    gradient: 'linear-gradient(135deg,#8b5cf6,#ec4899)',
    framework: 'bootstrap',
    skills: ['cards', 'list-group', 'badges', 'boutons'],
    brief: [
      'Trois cartes dans une row.',
      'Un en-tête de carte avec le nom de l’offre.',
      'Une liste de fonctionnalités en list-group.',
      'Un bouton par offre et un badge sur l’offre Pro.',
    ],
    steps: [
      'Construis une row avec trois col-md-4.',
      'Remplis chaque carte : header, body, liste, bouton.',
      'Mets en avant l’offre centrale.',
    ],
    tips: [
      'list-group-flush colle la liste aux bords de la carte.',
      'Un bouton doit avoir une taille confortable.',
      'Le badge signale l’offre recommandée.',
    ],
    starter: {
      html: `<section class="container py-4">
  <h1 class="text-center mb-4">Des tarifs simples</h1>
  <div class="row g-4">
    <!-- Trois cartes -->
  </div>
</section>`,
      css: '',
      js: '',
    },
    solution: {
      html: `<section class="container py-4">
  <h1 class="text-center mb-2">Des tarifs simples</h1>
  <p class="text-center text-secondary mb-4">Choisis l'offre qui accompagne ton niveau.</p>

  <div class="row g-4">
    <div class="col-md-4">
      <div class="card h-100 shadow-sm">
        <div class="card-header bg-white fw-bold">Découverte</div>
        <div class="card-body">
          <p class="display-6 fw-bold">0 €</p>
          <ul class="list-group list-group-flush mb-3">
            <li class="list-group-item">3 modules</li>
            <li class="list-group-item">60 exercices</li>
            <li class="list-group-item">Suivi local</li>
          </ul>
          <a class="btn btn-outline-primary w-100" href="#">Commencer</a>
        </div>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card h-100 shadow border-primary">
        <div class="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <span class="fw-bold">Pro</span>
          <span class="badge text-bg-light">Recommandé</span>
        </div>
        <div class="card-body">
          <p class="display-6 fw-bold">19 €</p>
          <ul class="list-group list-group-flush mb-3">
            <li class="list-group-item">15 modules</li>
            <li class="list-group-item">313 exercices</li>
            <li class="list-group-item">30 projets</li>
          </ul>
          <a class="btn btn-primary w-100" href="#">Choisir Pro</a>
        </div>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card h-100 shadow-sm">
        <div class="card-header bg-white fw-bold">Équipe</div>
        <div class="card-body">
          <p class="display-6 fw-bold">49 €</p>
          <ul class="list-group list-group-flush mb-3">
            <li class="list-group-item">Tout Pro</li>
            <li class="list-group-item">5 comptes</li>
            <li class="list-group-item">Support prioritaire</li>
          </ul>
          <a class="btn btn-outline-primary w-100" href="#">Nous contacter</a>
        </div>
      </div>
    </div>
  </div>
</section>`,
      css: '',
      js: '',
    },
    checks: [
      'count|.card|3',
      'class|card-header',
      'class|btn-primary',
      'class|list-group',
      'class|badge',
      'class|row',
      'text|Pro',
      'text|Recommandé',
    ],
  }),

  projet({
    id: 'projet-admin-bootstrap',
    title: 'Admin Bootstrap',
    tagline: 'Une console d’administration complète',
    description:
      'Construis une interface admin avec navbar, sidebar, indicateurs, barre de progression, modale et tableau.',
    trackId: 'bootstrap',
    moduleId: 'bs-personnalisation',
    level: 'Avancé',
    difficulty: 4,
    hours: '2 h 30',
    icon: 'ShieldCheck',
    gradient: 'linear-gradient(135deg,#8b5cf6,#0ea5e9)',
    framework: 'bootstrap',
    skills: ['navbar', 'modal', 'progress', 'table', 'utilitaires'],
    brief: [
      'Une navbar avec bouton Nouveau.',
      'Une sidebar avec list-group.',
      'Des cartes KPI et une barre de progression.',
      'Une modale Bootstrap et un tableau strié.',
    ],
    steps: [
      'Monte la navbar et la grille principale.',
      'Ajoute les KPI et la progression.',
      'Construis la modale puis le tableau.',
    ],
    tips: [
      'data-bs-toggle="modal" ouvre la modale sans JavaScript écrit.',
      'progress-bar a besoin d’un style de largeur.',
      'table-striped améliore la lisibilité.',
    ],
    starter: {
      html: `<div class="container-fluid">
  <nav class="navbar bg-dark text-white"><span class="navbar-brand">Admin</span></nav>
  <div class="row">
    <aside class="col-lg-2">Menu</aside>
    <main class="col-lg-10"><!-- KPI, tableau, modale --></main>
  </div>
</div>`,
      css: '',
      js: '',
    },
    solution: {
      html: `<nav class="navbar navbar-expand bg-dark navbar-dark px-3">
  <span class="navbar-brand">InitiaAdmin</span>
  <div class="ms-auto d-flex align-items-center gap-2">
    <span class="text-white-50 small">admin@initia.dev</span>
    <button class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#nouveau">Nouveau</button>
  </div>
</nav>

<div class="container-fluid">
  <div class="row min-vh-100">
    <aside class="col-lg-2 bg-light border-end p-3">
      <div class="list-group list-group-flush">
        <a class="list-group-item list-group-item-action active" href="#">Vue d'ensemble</a>
        <a class="list-group-item list-group-item-action" href="#">Utilisateurs</a>
        <a class="list-group-item list-group-item-action" href="#">Contenus</a>
        <a class="list-group-item list-group-item-action" href="#">Réglages</a>
      </div>
    </aside>

    <main class="col-lg-10 p-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h1 class="h3 mb-0">Vue d'ensemble</h1>
        <button class="btn btn-outline-primary btn-sm" data-bs-toggle="modal" data-bs-target="#nouveau">Ajouter un utilisateur</button>
      </div>

      <div class="row g-3 mb-4">
        <div class="col-md-4">
          <div class="card border-0 shadow-sm"><div class="card-body">
            <p class="text-secondary mb-1">Utilisateurs</p>
            <p class="fs-3 fw-bold mb-0">2 480</p>
          </div></div>
        </div>
        <div class="col-md-4">
          <div class="card border-0 shadow-sm"><div class="card-body">
            <p class="text-secondary mb-1">Revenus</p>
            <p class="fs-3 fw-bold mb-0">8 940 €</p>
          </div></div>
        </div>
        <div class="col-md-4">
          <div class="card border-0 shadow-sm"><div class="card-body">
            <p class="text-secondary mb-1">Objectif</p>
            <div class="progress mt-2" role="progressbar" aria-label="Objectif" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-bar bg-success" style="width: 72%">72%</div>
            </div>
          </div></div>
        </div>
      </div>

      <div class="card border-0 shadow-sm">
        <div class="card-body">
          <h2 class="h5 mb-3">Derniers utilisateurs</h2>
          <div class="table-responsive">
            <table class="table table-striped align-middle mb-0">
              <thead><tr><th>Nom</th><th>Rôle</th><th>Statut</th></tr></thead>
              <tbody>
                <tr><td>Ada Lovelace</td><td>Admin</td><td><span class="badge text-bg-success">Actif</span></td></tr>
                <tr><td>Alan Turing</td><td>Éditeur</td><td><span class="badge text-bg-warning">Invité</span></td></tr>
                <tr><td>Grace Hopper</td><td>Éditeur</td><td><span class="badge text-bg-success">Actif</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>

<div class="modal fade" id="nouveau" tabindex="-1" aria-labelledby="nouveauLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title h5" id="nouveauLabel">Nouvel utilisateur</h2>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button>
      </div>
      <div class="modal-body">
        <form>
          <div class="mb-3"><label class="form-label" for="nom">Nom</label><input class="form-control" id="nom"></div>
          <div class="mb-3"><label class="form-label" for="role">Rôle</label><select class="form-select" id="role"><option>Admin</option><option>Éditeur</option></select></div>
        </form>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
        <button class="btn btn-primary">Créer</button>
      </div>
    </div>
  </div>
</div>`,
      css: '',
      js: '',
    },
    checks: [
      'class|navbar',
      'class|list-group',
      'class|progress',
      'class|table-striped',
      'class|btn-outline-primary',
      'class|modal',
      'attr|button|data-bs-toggle',
      'count|.card|3',
    ],
  }),

  projet({
    id: 'projet-login-bootstrap',
    title: 'Connexion Bootstrap',
    tagline: 'Un écran de connexion centré et accessible',
    description:
      'Crée une page de connexion Bootstrap avec carte centrée, champs flottants, groupe d’icône, validation et alerte.',
    trackId: 'bootstrap',
    moduleId: 'bs-formulaires',
    level: 'Débutant',
    difficulty: 2,
    hours: '1 h 30',
    icon: 'LogIn',
    gradient: 'linear-gradient(135deg,#8b5cf6,#22d3ee)',
    framework: 'bootstrap',
    skills: ['form-floating', 'input-group', 'validation', 'alertes'],
    brief: [
      'Une carte centrée dans la page.',
      'Un champ e-mail et un mot de passe flottants.',
      'Un groupe avec icône ou texte devant le champ.',
      'Un bouton de connexion et une alerte d’information.',
    ],
    steps: [
      'Centre la carte avec min-vh-100 et les utilitaires flex.',
      'Ajoute les champs form-floating avec labels.',
      'Termine par le bouton et l’alerte.',
    ],
    tips: [
      'En form-floating, le label vient après l’input.',
      'Le type password masque la saisie.',
      'Un autocomplete correct aide les gestionnaires de mots de passe.',
    ],
    starter: {
      html: `<main class="d-flex align-items-center justify-content-center min-vh-100 bg-light">
  <div class="card shadow-sm" style="max-width: 400px; width: 100%;">
    <div class="card-body p-4">
      <!-- Formulaire de connexion -->
    </div>
  </div>
</main>`,
      css: '',
      js: '',
    },
    solution: {
      html: `<main class="d-flex align-items-center justify-content-center min-vh-100 bg-light p-3">
  <div class="card shadow-sm border-0" style="max-width: 420px; width: 100%;">
    <div class="card-body p-4">
      <h1 class="h3 text-center mb-1">Connexion</h1>
      <p class="text-center text-secondary mb-4">Retrouve ton parcours InitiaDev.</p>

      <div class="alert alert-info py-2" role="alert">
        Astuce : utilise une adresse valide.
      </div>

      <form>
        <div class="input-group mb-3">
          <span class="input-group-text">@</span>
          <div class="form-floating">
            <input type="email" class="form-control" id="email" placeholder="ada@example.com" autocomplete="email" required>
            <label for="email">Adresse e-mail</label>
          </div>
        </div>

        <div class="form-floating mb-3">
          <input type="password" class="form-control" id="password" placeholder="Mot de passe" autocomplete="current-password" required>
          <label for="password">Mot de passe</label>
        </div>

        <div class="d-flex justify-content-between align-items-center mb-3">
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="souvenir">
            <label class="form-check-label" for="souvenir">Se souvenir de moi</label>
          </div>
          <a href="#" class="small">Mot de passe oublié ?</a>
        </div>

        <button type="submit" class="btn btn-primary w-100">Se connecter</button>
      </form>

      <p class="text-center text-secondary small mt-3 mb-0">Pas encore de compte ? <a href="#">Créer un compte</a></p>
    </div>
  </div>
</main>`,
      css: '',
      js: '',
    },
    checks: [
      'class|card',
      'class|form-floating',
      'class|input-group',
      'class|btn-primary',
      'class|alert',
      'attrval|input#email|type|email',
      'attrval|input#password|type|password',
      'text|Connexion',
    ],
  }),

  projet({
    id: 'projet-portfolio-tailwind',
    title: 'Portfolio Tailwind',
    tagline: 'Un portfolio sombre et moderne',
    description:
      'Compose un portfolio Tailwind avec hero, grille de projets, badges et appels à l’action, sans CSS personnalisé.',
    trackId: 'tailwind',
    moduleId: 'tw-utilitaires',
    level: 'Intermédiaire',
    difficulty: 3,
    hours: '2 h',
    icon: 'PanelsTopLeft',
    gradient: 'linear-gradient(135deg,#38bdf8,#818cf8)',
    framework: 'tailwind',
    skills: ['utilitaires', 'grille', 'hover', 'thème sombre'],
    brief: [
      'Un hero sombre avec badge et bouton.',
      'Une grille responsive de trois projets.',
      'Des cartes arrondies avec hover.',
      'Un footer discret.',
    ],
    steps: [
      'Pose les sections avec max-w et mx-auto.',
      'Utilise grid et md:grid-cols-3 pour les projets.',
      'Ajoute les états hover et focus.',
    ],
    tips: [
      'Les classes se composent directement dans le HTML.',
      'md:grid-cols-3 suffit pour trois colonnes sur desktop.',
      'hover:bg-teal-800 rend l’interaction visible.',
    ],
    starter: {
      html: `<main class="min-h-screen bg-slate-950 text-white">
  <section class="mx-auto max-w-5xl px-6 py-20">
    <h1 class="text-4xl font-extrabold">Ton nom</h1>
    <p class="mt-3 text-slate-300">Ton accroche.</p>
    <!-- Grille de projets -->
  </section>
</main>`,
      css: '',
      js: '',
    },
    solution: {
      html: `<main class="min-h-screen bg-slate-950 text-white">
  <nav class="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
    <span class="font-display text-lg font-bold">Camille.dev</span>
    <a class="rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800" href="#projets">Voir mes projets</a>
  </nav>

  <section class="mx-auto max-w-5xl px-6 pb-16 pt-10">
    <span class="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-teal-300">Front-end</span>
    <h1 class="mt-4 max-w-2xl text-4xl font-extrabold md:text-6xl">Je construis des interfaces claires et rapides.</h1>
    <p class="mt-4 max-w-xl text-slate-300">Six mois de projets, trente réalisations et une obsession : la lisibilité.</p>
  </section>

  <section id="projets" class="mx-auto max-w-5xl px-6 pb-20">
    <h2 class="text-2xl font-bold">Mes projets</h2>
    <div class="mt-6 grid gap-5 md:grid-cols-3">
      <article class="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-teal-400/50">
        <span class="text-xs font-semibold uppercase tracking-wider text-teal-300">Design</span>
        <h3 class="mt-2 text-lg font-bold">Carte produit</h3>
        <p class="mt-2 text-sm text-slate-300">Une fiche e-commerce avec badge et bouton.</p>
      </article>
      <article class="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-teal-400/50">
        <span class="text-xs font-semibold uppercase tracking-wider text-teal-300">Code</span>
        <h3 class="mt-2 text-lg font-bold">Dashboard</h3>
        <p class="mt-2 text-sm text-slate-300">Une grille d'administration responsive.</p>
      </article>
      <article class="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-teal-400/50">
        <span class="text-xs font-semibold uppercase tracking-wider text-teal-300">JS</span>
        <h3 class="mt-2 text-lg font-bold">Calculatrice</h3>
        <p class="mt-2 text-sm text-slate-300">Une logique testée et une interface simple.</p>
      </article>
    </div>
  </section>

  <footer class="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-400">
    © 2026 Camille Martin — Construit avec Tailwind.
  </footer>
</main>`,
      css: '',
      js: '',
    },
    checks: [
      'class|grid',
      'class|md:grid-cols-3',
      'class|rounded-2xl',
      'class|bg-slate-950',
      'class|hover:bg-teal-800',
      'count|article|3',
      'text|Mes projets',
    ],
  }),

  projet({
    id: 'projet-blog-tailwind',
    title: 'Blog Tailwind',
    tagline: 'Un article et une sidebar collante',
    description:
      'Construis une page d’article Tailwind avec contenu prose, sidebar sticky, image de couverture et cartes d’articles liés.',
    trackId: 'tailwind',
    moduleId: 'tw-responsive',
    level: 'Intermédiaire',
    difficulty: 3,
    hours: '2 h',
    icon: 'BookOpen',
    gradient: 'linear-gradient(135deg,#38bdf8,#2dd4bf)',
    framework: 'tailwind',
    skills: ['prose', 'sticky', 'grille responsive', 'typographie'],
    brief: [
      'Une grille responsive avec article et sidebar.',
      'La sidebar reste collante au scroll.',
      'L’article utilise prose pour la typographie.',
      'Une image avec alt et des cartes liées.',
    ],
    steps: [
      'Crée le conteneur max-w-6xl et la grille lg.',
      'Ajoute l’article en prose.',
      'Place la sidebar avec sticky top-6.',
    ],
    tips: [
      'prose stylise automatiquement titres, listes et liens.',
      'sticky fonctionne dans un parent assez haut.',
      'Les images doivent avoir un alt descriptif.',
    ],
    starter: {
      html: `<div class="mx-auto max-w-6xl px-6 py-10">
  <div class="grid gap-8 lg:grid-cols-[1fr_320px]">
    <article class="prose"><!-- Contenu --></article>
    <aside><!-- Cartes liées --></aside>
  </div>
</div>`,
      css: '',
      js: '',
    },
    solution: {
      html: `<div class="mx-auto max-w-6xl px-6 py-10">
  <div class="grid gap-8 lg:grid-cols-[1fr_320px]">
    <article class="prose prose-slate max-w-none">
      <p class="not-prose text-xs font-bold uppercase tracking-widest text-teal-700">CSS</p>
      <h1>Comprendre Flexbox en 10 minutes</h1>
      <p class="text-slate-600">Flexbox aligne et distribue les éléments d'une ligne ou d'une colonne, même quand leur taille est inconnue.</p>

      <figure>
        <img src="https://picsum.photos/seed/flexblog/960/480" alt="Schéma des axes Flexbox" class="rounded-2xl">
        <figcaption>Les axes principal et secondaire de Flexbox.</figcaption>
      </figure>

      <h2>Les bases</h2>
      <p><code>display: flex</code> active le contexte flex sur le conteneur.</p>

      <h2>Un exemple</h2>
      <pre><code>.barre {
  display: flex;
  gap: 12px;
  align-items: center;
}</code></pre>

      <blockquote>« Un layout réussi se ressent avant de se voir. »</blockquote>

      <h2>À retenir</h2>
      <p>Flexbox gère une dimension à la fois. Pour une grille complète, préfère CSS Grid.</p>
    </article>

    <aside class="space-y-4 lg:sticky lg:top-6 lg:self-start">
      <div class="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 class="text-lg font-bold">Dans cette série</h2>
        <ul class="mt-3 space-y-2 text-sm text-slate-600">
          <li><a class="hover:text-teal-700" href="#">Les bases de Flexbox</a></li>
          <li><a class="hover:text-teal-700" href="#">Grid en pratique</a></li>
          <li><a class="hover:text-teal-700" href="#">Responsive sans framework</a></li>
        </ul>
      </div>
      <div class="rounded-2xl bg-slate-950 p-5 text-white">
        <p class="text-sm text-slate-300">Envie de pratiquer ?</p>
        <a class="mt-3 inline-block rounded-xl bg-teal-500 px-4 py-2 text-sm font-bold text-slate-950" href="#">Ouvrir un exercice</a>
      </div>
    </aside>
  </div>
</div>`,
      css: '',
      js: '',
    },
    checks: [
      'class|prose',
      'class|lg:grid-cols-[1fr_320px]',
      'class|lg:sticky',
      'class|rounded-2xl',
      'attr|img|alt',
      'class|text-slate-600',
      'text|Comprendre Flexbox',
    ],
  }),

  projet({
    id: 'projet-landing-tailwind',
    title: 'Landing Tailwind',
    tagline: 'Une landing complète, prête à convertir',
    description:
      'Assemble une landing Tailwind : navbar glass, hero en dégradé, trois bénéfices, tarifs et footer sombre.',
    trackId: 'tailwind',
    moduleId: 'tw-avance',
    level: 'Avancé',
    difficulty: 4,
    hours: '2 h 30',
    icon: 'Rocket',
    gradient: 'linear-gradient(135deg,#38bdf8,#8b5cf6)',
    framework: 'tailwind',
    skills: ['glassmorphism', 'dégradés', 'grilles', 'design system'],
    brief: [
      'Une navbar sticky avec backdrop-blur.',
      'Un hero avec dégradé et CTA.',
      'Trois cartes de bénéfices en grille.',
      'Une section tarifs et un footer sombre.',
    ],
    steps: [
      'Construis la navbar et le hero.',
      'Ajoute la grille de bénéfices.',
      'Termine par les tarifs et le footer.',
    ],
    tips: [
      'backdrop-blur donne un effet verre sans JavaScript.',
      'max-w-6xl garde une largeur confortable.',
      'Les sections doivent respirer : py-20 est un bon point de départ.',
    ],
    starter: {
      html: `<div class="min-h-screen bg-slate-50">
  <nav class="sticky top-0"><!-- Navigation --></nav>
  <section class="hero"><!-- Hero --></section>
  <section class="features"><!-- Trois bénéfices --></section>
  <footer><!-- Footer --></footer>
</div>`,
      css: '',
      js: '',
    },
    solution: {
      html: `<div class="min-h-screen bg-slate-50 text-slate-900">
  <nav class="sticky top-0 z-10 border-b border-white/20 bg-white/70 backdrop-blur">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <span class="font-display text-lg font-extrabold">InitiaDev</span>
      <a class="rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-teal-800" href="#tarifs">Commencer</a>
    </div>
  </nav>

  <section class="bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 px-6 py-24 text-center text-white">
    <span class="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-teal-300">Nouveau parcours 2026</span>
    <h1 class="mx-auto mt-5 max-w-3xl text-4xl font-extrabold md:text-6xl">Passe du premier div au projet déployé.</h1>
    <p class="mx-auto mt-4 max-w-xl text-teal-100">5 parcours, 313 exercices corrigés et 30 projets concrets.</p>
    <a class="mt-7 inline-block rounded-xl bg-teal-500 px-6 py-3 font-bold text-slate-950 transition hover:bg-teal-400" href="#tarifs">Commence maintenant</a>
  </section>

  <section class="mx-auto max-w-6xl px-6 py-20">
    <h2 class="text-center text-3xl font-extrabold">Tout ce qu'il te faut</h2>
    <div class="mt-10 grid gap-6 md:grid-cols-3">
      <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 class="text-lg font-bold">Cours</h3>
        <p class="mt-2 text-slate-600">Des leçons courtes et illustrées.</p>
      </article>
      <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 class="text-lg font-bold">Exercices</h3>
        <p class="mt-2 text-slate-600">Une correction automatique immédiate.</p>
      </article>
      <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 class="text-lg font-bold">Projets</h3>
        <p class="mt-2 text-slate-600">Trente réalisations pour ton portfolio.</p>
      </article>
    </div>
  </section>

  <section id="tarifs" class="mx-auto max-w-4xl px-6 pb-20">
    <div class="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <p class="text-sm font-bold uppercase tracking-widest text-teal-700">Offre unique</p>
      <p class="mt-3 text-5xl font-extrabold">0 €</p>
      <p class="mt-2 text-slate-600">Tout le contenu, pour toujours.</p>
      <a class="mt-6 inline-block rounded-xl bg-slate-950 px-6 py-3 font-bold text-white" href="#">Créer mon compte</a>
    </div>
  </section>

  <footer class="bg-slate-950 px-6 py-10 text-center text-sm text-slate-400">
    © 2026 InitiaDev — Apprends en construisant.
  </footer>
</div>`,
      css: '',
      js: '',
    },
    checks: [
      'class|bg-gradient-to-br',
      'class|md:grid-cols-3',
      'class|backdrop-blur',
      'class|max-w-6xl',
      'count|.rounded-2xl|3',
      'text|Commence maintenant',
      'class|bg-slate-950',
    ],
  }),
]

export default frameworkProjects
