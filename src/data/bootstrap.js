import { makeModule, lesson, p, h, code, list, tip, warn, demo, ex, q } from './helpers'

const bx = (title, difficulty, instructions, starter, solution, checks, extra = {}) =>
  ex(title, difficulty, instructions, starter, solution, checks, {
    framework: 'bootstrap',
    ...extra,
  })

const track = {
  id: 'bootstrap',
  title: 'Bootstrap',
  subtitle: 'Prototyper vite et bien',
  icon: 'LayoutTemplate',
  color: '#9a84c4',
  gradient: 'linear-gradient(135deg,#b39ddb,#7c8bc9)',
  description:
    'Utilise la grille, les composants et les utilitaires Bootstrap pour livrer des interfaces responsive en un temps record.',
  level: 'Débutant → Expert',
  hours: '8 h',
  modules: [
    makeModule({
      id: 'bs-grille',
      title: 'Grille & composants',
      level: 'Débutant',
      duration: '3 h',
      icon: 'Grid3x3',
      description:
        'La grille responsive, les boutons, cartes, navbar, alertes, tableaux et toutes les briques d’interface.',
      objectives: [
        'Maîtriser le système de grille 12 colonnes',
        'Utiliser les composants prêts à l’emploi',
        'Composer une navbar responsive',
        'Gagner du temps avec les utilitaires',
      ],
      projectId: 'projet-dashboard-bootstrap',
      lessons: [
        lesson('La grille Bootstrap', '22 min', [
          p('Bootstrap divise la largeur en 12 colonnes. Les classes `col-*` définissent la largeur, les suffixes `sm`, `md`, `lg`, `xl`, `xxl` le point de rupture.'),
          code('html', `<div class="container">
  <div class="row g-3">
    <div class="col-12 col-md-6 col-lg-4">Colonne 1</div>
    <div class="col-12 col-md-6 col-lg-4">Colonne 2</div>
    <div class="col-12 col-md-12 col-lg-4">Colonne 3</div>
  </div>
</div>`, 'Grille responsive'),
          list([
            '`container` centre et limite la largeur ; `container-fluid` prend toute la largeur.',
            '`row` compense les gouttières avec des marges négatives.',
            '`g-3` gère le gap global ; `gx-*` et `gy-*` gèrent les axes.',
            'Pas de colonne sans `row` parent.',
          ]),
          tip('Mobile-first : définis `col-12` puis ajoute `col-md-6` pour les écrans moyens.'),
        ]),
        lesson('Composants essentiels', '24 min', [
          p('Boutons, alertes, badges, cartes et listes partagent les mêmes conventions de classes. Combine-les avec les utilitaires pour gagner du temps.'),
          code('html', `<div class="card shadow-sm">
  <img src="cover.jpg" class="card-img-top" alt="Aperçu du cours">
  <div class="card-body">
    <h5 class="card-title">Cours Bootstrap</h5>
    <p class="card-text">Apprends à prototyper rapidement.</p>
    <a href="#" class="btn btn-primary">Commencer</a>
    <span class="badge text-bg-success">Nouveau</span>
  </div>
</div>`, 'Carte complète'),
          list([
            '`btn` + variante (`btn-primary`, `btn-outline-secondary`).',
            '`alert` + variante (`alert-success`, `alert-danger`).',
            '`card`, `card-body`, `card-title`, `card-text`.',
            '`badge text-bg-*` pour les étiquettes.',
          ]),
          warn('Les classes de couleur Bootstrap ne garantissent pas toujours un contraste suffisant : vérifie l’accessibilité.'),
        ]),
        lesson('Navbar et navigation', '22 min', [
          p('La navbar responsive combine `navbar`, `navbar-expand-*`, un toggler et une zone `collapse`.'),
          code('html', `<nav class="navbar navbar-expand-lg bg-dark border-bottom border-body" data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand" href="#">InitiaDev</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Menu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="nav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link active" href="#">Accueil</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Cours</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Projets</a></li>
      </ul>
    </div>
  </div>
</nav>`, 'Navbar sombre responsive'),
          list([
            '`navbar-expand-lg` replie le menu sous le breakpoint lg.',
            '`data-bs-toggle="collapse"` et `data-bs-target` pilotent le menu.',
            '`ms-auto` pousse les liens à droite.',
            '`data-bs-theme="dark"` adapte les composants au fond sombre.',
          ]),
          demo(
            `<nav class="navbar navbar-expand-lg bg-body-tertiary rounded-3">
  <div class="container-fluid">
    <a class="navbar-brand fw-bold" href="#">InitiaDev</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#demoNav"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="demoNav">
      <ul class="navbar-nav ms-auto"><li class="nav-item"><a class="nav-link active" href="#">Accueil</a></li><li class="nav-item"><a class="nav-link" href="#">Cours</a></li></ul>
    </div>
  </div>
</nav>`,
            '',
            '',
            'Navbar Bootstrap',
          ),
        ]),
      ],
      exercises: [
        bx('Grille de trois colonnes', 1, 'Crée un container avec une row et trois colonnes égales (`col`).', `<div class="container">\n\n</div>`, `<div class="container">\n  <div class="row g-3">\n    <div class="col">Colonne 1</div>\n    <div class="col">Colonne 2</div>\n    <div class="col">Colonne 3</div>\n  </div>\n</div>`, ['class|container', 'class|row', 'count|.col|3'], { hint: 'La classe col occupe une part égale de la ligne.' }),
        bx('Grille responsive', 1, 'Crée deux colonnes : pleine largeur sur mobile, 6/12 à partir de md.', `<div class="container">\n  <div class="row">\n    <!-- deux colonnes -->\n  </div>\n</div>`, `<div class="container">\n  <div class="row g-3">\n    <div class="col-12 col-md-6">Bloc A</div>\n    <div class="col-12 col-md-6">Bloc B</div>\n  </div>\n</div>`, ['class|col-12', 'count|.col-md-6|2', 'class|row'], { hint: 'col-12 col-md-6 = pleine largeur puis moitié.' }),
        bx('Boutons Bootstrap', 1, 'Crée un bouton primaire « Enregistrer » et un bouton outline secondaire « Annuler ».', `<!-- Boutons -->`, `<button type="button" class="btn btn-primary">Enregistrer</button>\n<button type="button" class="btn btn-outline-secondary">Annuler</button>`, ['count|.btn|2', 'class|btn-primary', 'class|btn-outline-secondary', 'text|Enregistrer', 'text|Annuler'], { hint: 'btn est la classe de base, la variante change la couleur.' }),
        bx('Alerte de succès', 1, 'Affiche une alerte succès avec le texte « Compte créé avec succès ».', `<!-- Alerte -->`, `<div class="alert alert-success" role="alert">\n  Compte créé avec succès\n</div>`, ['class|alert', 'class|alert-success', 'attrval|.alert|role|alert', 'text|Compte créé avec succès'], { hint: 'alert-success + role="alert" pour l’accessibilité.' }),
        bx('Badge', 1, 'Ajoute un badge « Nouveau » avec fond succès et un badge « Pro » avec fond sombre.', `<h2>Cours</h2>\n<!-- Badges -->`, `<h2>Cours <span class="badge text-bg-success">Nouveau</span></h2>\n<span class="badge text-bg-dark">Pro</span>`, ['count|.badge|2', 'class|text-bg-success', 'class|text-bg-dark', 'text|Nouveau', 'text|Pro'], { hint: 'text-bg-* définit fond et couleur de texte.' }),
        bx('Carte complète', 1, 'Crée une carte avec image, body, titre « InitiaDev », texte et bouton « Découvrir ».', `<div class="card">\n\n</div>`, `<div class="card shadow-sm">\n  <img src="https://picsum.photos/seed/bs/600/300" class="card-img-top" alt="Aperçu">\n  <div class="card-body">\n    <h5 class="card-title">InitiaDev</h5>\n    <p class="card-text">Apprends à coder en pratiquant.</p>\n    <a href="#" class="btn btn-primary">Découvrir</a>\n  </div>\n</div>`, ['class|card', 'class|card-img-top', 'class|card-body', 'class|card-title', 'class|card-text', 'class|btn-primary', 'text|Découvrir'], { hint: 'Respecte la structure card > img + card-body.' }),
        bx('Navbar responsive', 2, 'Crée une navbar sombre responsive avec la marque « InitiaDev » et deux liens, plus un toggler.', `<nav class="navbar">\n\n</nav>`, `<nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">\n  <div class="container">\n    <a class="navbar-brand" href="#">InitiaDev</a>\n    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-label="Menu">\n      <span class="navbar-toggler-icon"></span>\n    </button>\n    <div class="collapse navbar-collapse" id="nav">\n      <ul class="navbar-nav ms-auto">\n        <li class="nav-item"><a class="nav-link" href="#">Cours</a></li>\n        <li class="nav-item"><a class="nav-link" href="#">Projets</a></li>\n      </ul>\n    </div>\n  </div>\n</nav>`, ['class|navbar', 'class|navbar-expand-lg', 'class|navbar-brand', 'class|navbar-toggler', 'class|navbar-collapse', 'class|navbar-nav', 'count|.nav-link|2', 'attr|.navbar-toggler|data-bs-target'], { hint: 'Le toggler cible l’id du collapse.' }),
        bx('Liste groupée', 2, 'Crée une liste groupée avec trois éléments : HTML, CSS, JavaScript.', `<ul class="list-group">\n\n</ul>`, `<ul class="list-group">\n  <li class="list-group-item">HTML</li>\n  <li class="list-group-item">CSS</li>\n  <li class="list-group-item active" aria-current="true">JavaScript</li>\n</ul>`, ['class|list-group', 'count|.list-group-item|3', 'class|active', 'attr|.list-group-item.active|aria-current', 'text|JavaScript'], { hint: 'list-group-item active met un élément en avant.' }),
        bx('Tableau Bootstrap', 2, 'Crée un tableau striped et hover avec en-tête Matière/Note et deux lignes.', `<table class="table">\n\n</table>`, `<table class="table table-striped table-hover">\n  <thead><tr><th>Matière</th><th>Note</th></tr></thead>\n  <tbody>\n    <tr><td>HTML</td><td>18</td></tr>\n    <tr><td>CSS</td><td>16</td></tr>\n  </tbody>\n</table>`, ['class|table', 'class|table-striped', 'class|table-hover', 'count|th|2', 'count|td|4', 'text|HTML'], { hint: 'Combine les classes sur le même élément table.' }),
        bx('Typographie display', 2, 'Affiche un titre `display-4` « InitiaDev » et un paragraphe `lead` de présentation.', `<!-- Typographie -->`, `<h1 class="display-4 fw-bold">InitiaDev</h1>\n<p class="lead">La plateforme pour apprendre le développement web.</p>`, ['class|display-4', 'class|lead', 'class|fw-bold', 'text|InitiaDev', 'text|La plateforme'], { hint: 'display-* crée un très grand titre, lead un paragraphe introductif.' }),
        bx('Utilitaires d’espacement', 2, 'Crée une div avec `mt-4`, `p-3` et `bg-light`.', `<div>\n\n</div>`, `<div class="mt-4 p-3 bg-light border rounded">\n  Contenu espacé\n</div>`, ['class|mt-4', 'class|p-3', 'class|bg-light', 'class|border', 'class|rounded', 'text|Contenu espacé'], { hint: 'm = margin, p = padding, t = top, 3 = échelle.' }),
        bx('Flex utilitaires', 2, 'Affiche trois éléments dans une div flex, espacés entre eux et centrés verticalement.', `<div>\n  <span>A</span><span>B</span><span>C</span>\n</div>`, `<div class="d-flex justify-content-between align-items-center gap-3">\n  <span>A</span><span>B</span><span>C</span>\n</div>`, ['class|d-flex', 'class|justify-content-between', 'class|align-items-center', 'class|gap-3'], { hint: 'Les utilitaires flex sont préfixés d- pour display.' }),
        bx('Affichage responsive', 3, 'L’élément doit être masqué sur mobile et visible à partir de md (`d-none d-md-block`).', `<div class="p-3">\n  Contenu desktop\n</div>`, `<div class="d-none d-md-block p-3 bg-primary text-white">\n  Contenu desktop\n</div>`, ['class|d-none', 'class|d-md-block', 'class|p-3', 'class|text-white'], { hint: 'La classe d-md-block annule d-none à partir de md.' }),
        bx('Bordure, ombre et arrondi', 3, 'Crée une carte avec bordure, ombre `shadow`, arrondi `rounded-4` et padding.', `<div>\n\n</div>`, `<div class="border rounded-4 shadow p-4">\n  <h2 class="h4">Composant</h2>\n  <p class="mb-0">Une carte Bootstrap.</p>\n</div>`, ['class|border', 'class|rounded-4', 'class|shadow', 'class|p-4', 'class|mb-0'], { hint: 'Les utilitaires se combinent librement.' }),
        bx('Formulaire de base', 3, 'Crée un formulaire avec un label et un input email utilisant `form-label` et `form-control`.', `<form>\n  <!-- champ -->\n</form>`, `<form>\n  <label for="email" class="form-label">Adresse e-mail</label>\n  <input type="email" class="form-control" id="email" name="email" required>\n</form>`, ['class|form-label', 'class|form-control', 'attrval|input|type|email', 'attr|input|required', 'text|Adresse e-mail'], { hint: 'form-control stylise les champs de formulaire.' }),
        bx('Input group', 3, 'Crée un input group avec le symbole @ et un champ email.', `<div>\n  <!-- input group -->\n</div>`, `<div class="input-group">\n  <span class="input-group-text">@</span>\n  <input type="email" class="form-control" placeholder="pseudo" aria-label="Pseudo">\n</div>`, ['class|input-group', 'class|input-group-text', 'class|form-control', 'attr|input|aria-label', 'text|@'], { hint: 'input-group-text accompagne le champ.' }),
        bx('Modale Bootstrap', 3, 'Crée un bouton qui ouvre une modale avec un titre, un body et un bouton de fermeture.', `<button class="btn btn-primary">Ouvrir</button>\n<!-- modale -->`, `<button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#demoModal">\n  Ouvrir\n</button>\n\n<div class="modal fade" id="demoModal" tabindex="-1" aria-labelledby="demoModalLabel" aria-hidden="true">\n  <div class="modal-dialog">\n    <div class="modal-content">\n      <div class="modal-header">\n        <h2 class="modal-title fs-5" id="demoModalLabel">Confirmation</h2>\n        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button>\n      </div>\n      <div class="modal-body">Contenu de la modale.</div>\n    </div>\n  </div>\n</div>`, ['attrval|.btn|data-bs-toggle|modal', 'attr|.btn|data-bs-target', 'class|modal', 'class|modal-dialog', 'class|modal-content', 'class|modal-header', 'class|modal-body', 'attr|.btn-close|aria-label'], { hint: 'Le bouton cible l’id de la modale avec data-bs-target.' }),
        bx('Fil d’Ariane', 3, 'Crée un breadcrumb Accueil / Cours / HTML avec le dernier élément actif.', `<nav>\n  <!-- breadcrumb -->\n</nav>`, `<nav aria-label="breadcrumb">\n  <ol class="breadcrumb">\n    <li class="breadcrumb-item"><a href="#">Accueil</a></li>\n    <li class="breadcrumb-item"><a href="#">Cours</a></li>\n    <li class="breadcrumb-item active" aria-current="page">HTML</li>\n  </ol>\n</nav>`, ['class|breadcrumb', 'count|.breadcrumb-item|3', 'class|active', 'attrval|.breadcrumb-item.active|aria-current|page'], { hint: 'L’élément courant reçoit active et aria-current="page".' }),
        bx('Pagination', 4, 'Crée une pagination avec Précédent, 1, 2, 3, Suivant. Le 1 doit être actif.', `<nav>\n  <!-- pagination -->\n</nav>`, `<nav aria-label="Navigation des pages">\n  <ul class="pagination">\n    <li class="page-item disabled"><a class="page-link" href="#">Précédent</a></li>\n    <li class="page-item active"><a class="page-link" href="#">1</a></li>\n    <li class="page-item"><a class="page-link" href="#">2</a></li>\n    <li class="page-item"><a class="page-link" href="#">3</a></li>\n    <li class="page-item"><a class="page-link" href="#">Suivant</a></li>\n  </ul>\n</nav>`, ['class|pagination', 'count|.page-item|5', 'class|page-link', 'class|active', 'class|disabled', 'attr|nav|aria-label'], { hint: 'page-item enveloppe chaque page-link.' }),
        bx('Hero avec grille', 4, 'Construis un hero : container, row, deux colonnes (texte + image), titre display-5, paragraphe lead et bouton.', `<section class="py-5">\n\n</section>`, `<section class="py-5 bg-body-tertiary">\n  <div class="container">\n    <div class="row align-items-center g-4">\n      <div class="col-lg-6">\n        <h1 class="display-5 fw-bold">Deviens développeur</h1>\n        <p class="lead">Apprends en construisant de vrais projets.</p>\n        <a href="#" class="btn btn-primary btn-lg">Commencer</a>\n      </div>\n      <div class="col-lg-6">\n        <img src="https://picsum.photos/seed/hero/800/500" class="img-fluid rounded-4" alt="Atelier de code">\n      </div>\n    </div>\n  </div>\n</section>`, ['class|container', 'class|row', 'count|.col-lg-6|2', 'class|display-5', 'class|lead', 'class|btn-lg', 'class|img-fluid', 'class|rounded-4', 'text|Deviens développeur'], { hint: 'Combine grille, typographie, bouton et image fluide.' }),
        bx('Défi : page de profil', 5, 'Crée un profil complet : card avec avatar, nom, rôle, badges, bouton, et une rangée de trois stats dans des colonnes.', `<div class="container py-5">\n\n</div>`, `<div class="container py-5">\n  <div class="row justify-content-center">\n    <div class="col-md-8 col-lg-6">\n      <div class="card shadow-sm text-center">\n        <div class="card-body p-4">\n          <img src="https://i.pravatar.cc/120?img=12" class="rounded-circle mb-3" width="96" height="96" alt="Avatar de Ada">\n          <h1 class="h3 card-title">Ada Lovelace</h1>\n          <p class="text-body-secondary">Développeuse front-end</p>\n          <span class="badge text-bg-primary">HTML</span>\n          <span class="badge text-bg-success">CSS</span>\n          <span class="badge text-bg-warning">JS</span>\n          <div class="d-grid mt-3"><button class="btn btn-primary">Suivre</button></div>\n        </div>\n      </div>\n    </div>\n  </div>\n  <div class="row text-center mt-4 g-3">\n    <div class="col"><div class="border rounded-3 p-3"><strong>12</strong><br>Projets</div></div>\n    <div class="col"><div class="border rounded-3 p-3"><strong>340</strong><br>Exercices</div></div>\n    <div class="col"><div class="border rounded-3 p-3"><strong>8</strong><br>Badges</div></div>\n  </div>\n</div>`, ['class|card', 'class|rounded-circle', 'class|badge', 'count|.badge|3', 'class|d-grid', 'class|btn-primary', 'count|.col|3', 'text|Ada Lovelace'], { hint: 'Réutilise les composants et la grille dans une même page.' }),
      ],
      quiz: [
        q('Combien de colonnes compte la grille Bootstrap ?', ['6', '10', '12', '16'], 2, 'Bootstrap utilise un système de 12 colonnes.'),
        q('Que signifie col-md-6 ?', ['6px de large', '6 colonnes à partir de md', '6 colonnes uniquement sur mobile', 'Un décalage de 6'], 1, 'La classe s’applique au breakpoint md et au-dessus.'),
        q('Quelle classe de base pour un bouton ?', ['button', 'btn', 'bootstrap-btn', 'btn-base'], 1, 'btn est la classe de base.'),
        q('Quelle classe crée une alerte de succès ?', ['alert-green', 'alert-success', 'success-alert', 'bg-success'], 1, 'alert-success est la variante standard.'),
        q('Quel attribut ouvre une modale ?', ['data-modal', 'data-bs-toggle="modal"', 'data-open', 'aria-modal'], 1, 'data-bs-toggle="modal" combiné à data-bs-target ouvre la modale.'),
        q('Quelle classe pousse des liens navbar à droite ?', ['ms-auto', 'me-auto', 'text-end', 'float-right'], 0, 'ms-auto applique une marge automatique à gauche.'),
      ],
    }),
    makeModule({
      id: 'bs-formulaires',
      title: 'Formulaires & utilitaires',
      level: 'Intermédiaire',
      duration: '2 h 30',
      icon: 'SlidersHorizontal',
      description:
        'Validation, floating labels, accordéons, onglets, offcanvas, toasts, tooltips et tous les composants interactifs.',
      objectives: [
        'Construire des formulaires Bootstrap validés',
        'Utiliser les composants JavaScript',
        'Maîtriser les utilitaires de mise en page',
        'Créer une navigation riche et accessible',
      ],
      projectId: 'projet-pricing-bootstrap',
      lessons: [
        lesson('Formulaires et validation', '24 min', [
          p('Bootstrap fournit des classes pour les champs, les labels, les aides et les états de validation. La validation native HTML reste la base.'),
          code('html', `<form class="row g-3 needs-validation" novalidate>
  <div class="col-md-6">
    <label for="nom" class="form-label">Nom</label>
    <input type="text" class="form-control" id="nom" required>
    <div class="valid-feedback">Parfait !</div>
    <div class="invalid-feedback">Indique ton nom.</div>
  </div>
  <div class="col-12">
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="cgu" required>
      <label class="form-check-label" for="cgu">J’accepte les conditions</label>
    </div>
  </div>
  <button class="btn btn-primary" type="submit">Envoyer</button>
</form>`, 'Formulaire validé'),
          list([
            '`form-label`, `form-control`, `form-select`, `form-check`.',
            '`is-invalid` / `is-valid` forcent un état.',
            '`invalid-feedback` s’affiche à côté du champ.',
            '`needs-validation` + `novalidate` permettent une validation personnalisée.',
          ]),
          warn('La validation côté client ne remplace jamais la validation côté serveur.'),
        ]),
        lesson('Composants interactifs', '22 min', [
          p('Accordéons, onglets, offcanvas, toasts et dropdowns fonctionnent avec le bundle JavaScript de Bootstrap et des attributs `data-bs-*`.'),
          code('html', `<div class="accordion" id="faq">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
        Comment démarrer ?
      </button>
    </h2>
    <div id="q1" class="accordion-collapse collapse show" data-bs-parent="#faq">
      <div class="accordion-body">Commence par le module HTML.</div>
    </div>
  </div>
</div>`, 'Accordéon'),
          list([
            '`data-bs-toggle` indique le type de composant.',
            '`data-bs-target` pointe vers l’élément à contrôler.',
            '`data-bs-parent` referme les autres panneaux de l’accordéon.',
          ]),
          tip('Les composants Bootstrap sont accessibles par défaut : conserve les attributs ARIA générés.'),
        ]),
        lesson('Utilitaires et mise en page', '20 min', [
          p('Les utilitaires couvrent espacement, couleurs, flex, display, texte, bordures et responsive. Ils évitent d’écrire du CSS pour les ajustements courants.'),
          code('html', `<div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 p-4 bg-body-tertiary rounded-4 shadow-sm">
  <div>
    <h2 class="h4 mb-1">Tableau de bord</h2>
    <p class="text-body-secondary mb-0">Vue d’ensemble de ta progression.</p>
  </div>
  <button class="btn btn-primary">Exporter</button>
</div>`, 'Utilitaires combinés'),
          list([
            '`d-flex`, `flex-column`, `flex-md-row` : responsive sans CSS.',
            '`gap-*`, `p-*`, `m-*` : espacements cohérents.',
            '`text-body-secondary` : couleur secondaire adaptée au thème.',
            '`bg-body-tertiary` : fond qui suit le thème clair/sombre.',
          ]),
          demo(
            `<div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 p-4 bg-body-tertiary rounded-4 shadow-sm">
  <div><h2 class="h4 mb-1">Tableau de bord</h2><p class="text-body-secondary mb-0">Vue d’ensemble.</p></div>
  <button class="btn btn-primary">Exporter</button>
</div>`,
            '',
            '',
            'Utilitaires Bootstrap',
          ),
        ]),
      ],
      exercises: [
        bx('Validation visuelle', 1, 'Crée un champ nom avec `is-invalid` et un `invalid-feedback` « Champ obligatoire ».', `<div>\n  <label class="form-label">Nom</label>\n  <input class="form-control">\n</div>`, `<div>\n  <label for="nom" class="form-label">Nom</label>\n  <input id="nom" class="form-control is-invalid" required>\n  <div class="invalid-feedback">Champ obligatoire</div>\n</div>`, ['class|is-invalid', 'class|invalid-feedback', 'text|Champ obligatoire', 'class|form-control'], { hint: 'is-invalid colore le champ, invalid-feedback affiche le message.' }),
        bx('Floating label', 1, 'Crée un champ email avec `form-floating` et un label flottant.', `<div>\n  <input type="email" class="form-control" id="email" placeholder="name@example.com">\n  <label for="email">E-mail</label>\n</div>`, `<div class="form-floating">\n  <input type="email" class="form-control" id="email" placeholder="name@example.com">\n  <label for="email">E-mail</label>\n</div>`, ['class|form-floating', 'class|form-control', 'attrval|input|type|email', 'attr|input|placeholder'], { hint: 'Le placeholder est obligatoire pour l’effet flottant.' }),
        bx('Menu select', 2, 'Crée un select `form-select` avec trois options de niveau.', `<select class="form-select">\n\n</select>`, `<select class="form-select" aria-label="Niveau">\n  <option selected>Choisir un niveau</option>\n  <option value="debutant">Débutant</option>\n  <option value="expert">Expert</option>\n</select>`, ['class|form-select', 'count|option|3', 'text|Débutant', 'text|Expert', 'attr|select|aria-label'], { hint: 'form-select stylise le menu natif.' }),
        bx('Switch', 2, 'Crée un switch `form-switch` avec le label « Mode sombre ».', `<div class="form-check">\n\n</div>`, `<div class="form-check form-switch">\n  <input class="form-check-input" type="checkbox" role="switch" id="dark">\n  <label class="form-check-label" for="dark">Mode sombre</label>\n</div>`, ['class|form-switch', 'class|form-check-input', 'attrval|input|role|switch', 'text|Mode sombre'], { hint: 'role="switch" améliore la sémantique.' }),
        bx('Curseur range', 2, 'Ajoute un input range `form-range` avec min 0, max 100 et valeur 60.', `<label class="form-label">Volume</label>\n<input type="range" class="form-range">`, `<label for="volume" class="form-label">Volume</label>\n<input id="volume" type="range" class="form-range" min="0" max="100" value="60">`, ['class|form-range', 'attrval|input|min|0', 'attrval|input|max|100', 'attrval|input|value|60'], { hint: 'form-range applique le style Bootstrap au curseur.' }),
        bx('Input group avec @', 2, 'Crée un input group avec @ et un champ pseudo.', `<div>\n  <!-- groupe -->\n</div>`, `<div class="input-group">\n  <span class="input-group-text">@</span>\n  <input type="text" class="form-control" placeholder="pseudo" aria-label="Pseudo">\n</div>`, ['class|input-group', 'class|input-group-text', 'class|form-control', 'text|@'], { hint: 'input-group-text est le préfixe visuel.' }),
        bx('Accordéon FAQ', 3, 'Crée un accordéon avec deux questions et des réponses.', `<div class="accordion" id="faq">\n\n</div>`, `<div class="accordion" id="faq">\n  <div class="accordion-item">\n    <h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#a1">Question 1</button></h2>\n    <div id="a1" class="accordion-collapse collapse show" data-bs-parent="#faq"><div class="accordion-body">Réponse 1</div></div>\n  </div>\n  <div class="accordion-item">\n    <h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#a2">Question 2</button></h2>\n    <div id="a2" class="accordion-collapse collapse" data-bs-parent="#faq"><div class="accordion-body">Réponse 2</div></div>\n  </div>\n</div>`, ['class|accordion', 'count|.accordion-item|2', 'count|.accordion-button|2', 'count|.accordion-body|2', 'attr|.accordion-button|data-bs-toggle'], { hint: 'Chaque item a son bouton et son panneau.' }),
        bx('Onglets', 3, 'Crée deux onglets Bootstrap « Cours » et « Projets » avec un contenu chacun.', `<div>\n  <!-- onglets -->\n</div>`, `<ul class="nav nav-tabs" role="tablist">\n  <li class="nav-item"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#cours" type="button">Cours</button></li>\n  <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#projets" type="button">Projets</button></li>\n</ul>\n<div class="tab-content mt-3">\n  <div class="tab-pane fade show active" id="cours">Contenu des cours</div>\n  <div class="tab-pane fade" id="projets">Contenu des projets</div>\n</div>`, ['class|nav-tabs', 'count|.nav-link|2', 'class|tab-content', 'count|.tab-pane|2', 'attr|.nav-link|data-bs-toggle'], { hint: 'Le bouton cible le tab-pane via data-bs-target.' }),
        bx('Offcanvas', 3, 'Crée un bouton qui ouvre un offcanvas latéral avec un titre et un body.', `<button class="btn btn-primary" data-bs-toggle="offcanvas" data-bs-target="#menu">Ouvrir le menu</button>\n<!-- offcanvas -->`, `<button class="btn btn-primary" data-bs-toggle="offcanvas" data-bs-target="#menu">Ouvrir le menu</button>\n<div class="offcanvas offcanvas-start" tabindex="-1" id="menu" aria-labelledby="menuLabel">\n  <div class="offcanvas-header">\n    <h2 class="offcanvas-title" id="menuLabel">Menu</h2>\n    <button class="btn-close" data-bs-dismiss="offcanvas" aria-label="Fermer"></button>\n  </div>\n  <div class="offcanvas-body">Navigation</div>\n</div>`, ['attrval|.btn|data-bs-toggle|offcanvas', 'class|offcanvas', 'class|offcanvas-start', 'class|offcanvas-header', 'class|offcanvas-body', 'attr|.offcanvas|aria-labelledby'], { hint: 'offcanvas-start le fait apparaître à gauche.' }),
        bx('Toast', 3, 'Crée un toast avec un en-tête « Notification » et un body « Cours terminé ! ».', `<div class="toast">\n\n</div>`, `<div class="toast show" role="alert" aria-live="assertive" aria-atomic="true">\n  <div class="toast-header">\n    <strong class="me-auto">Notification</strong>\n    <button class="btn-close" data-bs-dismiss="toast" aria-label="Fermer"></button>\n  </div>\n  <div class="toast-body">Cours terminé !</div>\n</div>`, ['class|toast', 'class|toast-header', 'class|toast-body', 'attr|.toast|role', 'text|Cours terminé !'], { hint: 'show rend le toast visible sans JavaScript.' }),
        bx('Tooltip', 3, 'Ajoute un bouton avec `data-bs-toggle="tooltip"` et un title « Enregistrer ».', `<button class="btn btn-secondary">\n  <span>💾</span>\n</button>`, `<button class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-title="Enregistrer" aria-label="Enregistrer">\n  <span aria-hidden="true">💾</span>\n</button>`, ['attrval|.btn|data-bs-toggle|tooltip', 'attr|.btn|data-bs-title', 'attr|.btn|aria-label'], { hint: 'data-bs-title remplace title pour les tooltips Bootstrap.' }),
        bx('Popover', 3, 'Crée un bouton popover avec un titre et un contenu.', `<button class="btn btn-info">Aide</button>`, `<button class="btn btn-info" data-bs-toggle="popover" data-bs-title="Aide" data-bs-content="Ce bouton affiche une aide contextuelle.">Aide</button>`, ['attrval|.btn|data-bs-toggle|popover', 'attr|.btn|data-bs-title', 'attr|.btn|data-bs-content'], { hint: 'Les popovers nécessitent souvent une initialisation JS.' }),
        bx('Progression', 3, 'Crée une barre de progression à 75% avec le texte « 75% ».', `<div class="progress">\n\n</div>`, `<div class="progress" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">\n  <div class="progress-bar" style="width: 75%">75%</div>\n</div>`, ['class|progress', 'class|progress-bar', 'attrval|.progress|aria-valuenow|75', 'code|width: 75%'], { hint: 'La largeur est appliquée en style inline.' }),
        bx('Spinner', 3, 'Ajoute un spinner Bootstrap et le texte « Chargement… ».', `<div>\n\n</div>`, `<div class="d-flex align-items-center gap-2">\n  <div class="spinner-border text-primary" role="status" aria-hidden="true"></div>\n  <span>Chargement…</span>\n</div>`, ['class|spinner-border', 'class|text-primary', 'attrval|.spinner-border|role|status', 'text|Chargement'], { hint: 'role="status" annonce le chargement aux lecteurs d’écran.' }),
        bx('Dropdown', 4, 'Crée un dropdown « Actions » avec deux options.', `<div class="dropdown">\n\n</div>`, `<div class="dropdown">\n  <button class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">Actions</button>\n  <ul class="dropdown-menu">\n    <li><a class="dropdown-item" href="#">Modifier</a></li>\n    <li><a class="dropdown-item" href="#">Supprimer</a></li>\n  </ul>\n</div>`, ['class|dropdown', 'class|dropdown-toggle', 'class|dropdown-menu', 'count|.dropdown-item|2', 'attrval|.dropdown-toggle|data-bs-toggle|dropdown'], { hint: 'Le bouton toggle et le menu doivent être dans le même .dropdown.' }),
        bx('Carrousel', 4, 'Crée un carrousel avec deux slides et des contrôles précédent/suivant.', `<div class="carousel slide">\n\n</div>`, `<div id="slider" class="carousel slide" data-bs-ride="carousel">\n  <div class="carousel-inner">\n    <div class="carousel-item active"><img src="https://picsum.photos/seed/s1/800/360" class="d-block w-100" alt="Slide 1"></div>\n    <div class="carousel-item"><img src="https://picsum.photos/seed/s2/800/360" class="d-block w-100" alt="Slide 2"></div>\n  </div>\n  <button class="carousel-control-prev" data-bs-target="#slider" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>\n  <button class="carousel-control-next" data-bs-target="#slider" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>\n</div>`, ['class|carousel', 'class|carousel-inner', 'count|.carousel-item|2', 'class|carousel-control-prev', 'class|carousel-control-next', 'attr|.carousel-control-prev|data-bs-slide'], { hint: 'Un seul carousel-item doit avoir active au départ.' }),
        bx('Collapse', 4, 'Crée un bouton qui affiche/masque un panneau via `data-bs-toggle="collapse"`.', `<button class="btn btn-primary">Afficher</button>\n<div>Contenu</div>`, `<button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#details" aria-expanded="false" aria-controls="details">Afficher</button>\n<div class="collapse" id="details">\n  <div class="card card-body mt-2">Contenu repliable</div>\n</div>`, ['attrval|.btn|data-bs-toggle|collapse', 'attr|.btn|data-bs-target', 'attr|.btn|aria-controls', 'class|collapse', 'attrval|.collapse|id|details'], { hint: 'Le data-bs-target doit correspondre à l’id.' }),
        bx('Navbar offcanvas', 4, 'Crée une navbar responsive dont le menu mobile s’ouvre dans un offcanvas.', `<nav class="navbar navbar-expand-lg">\n\n</nav>`, `<nav class="navbar navbar-expand-lg bg-body-tertiary">\n  <div class="container-fluid">\n    <a class="navbar-brand" href="#">InitiaDev</a>\n    <button class="navbar-toggler" data-bs-toggle="offcanvas" data-bs-target="#navMobile" aria-label="Menu"><span class="navbar-toggler-icon"></span></button>\n    <div class="offcanvas offcanvas-end" id="navMobile">\n      <div class="offcanvas-header"><h2 class="offcanvas-title">Menu</h2><button class="btn-close" data-bs-dismiss="offcanvas" aria-label="Fermer"></button></div>\n      <div class="offcanvas-body"><ul class="navbar-nav"><li class="nav-item"><a class="nav-link" href="#">Cours</a></li></ul></div>\n    </div>\n  </div>\n</nav>`, ['class|navbar', 'class|navbar-toggler', 'class|offcanvas', 'class|offcanvas-body', 'count|.nav-link|1', 'attr|.navbar-toggler|data-bs-target'], { hint: 'Le toggler ouvre un offcanvas plutôt qu’un collapse.' }),
        bx('Formulaire complet validé', 5, 'Crée un formulaire avec nom, email, select, checkbox et bouton, en utilisant `needs-validation`, `invalid-feedback` et `was-validated`.', `<form>\n\n</form>`, `<form class="row g-3 needs-validation was-validated" novalidate>\n  <div class="col-md-6">\n    <label for="nom" class="form-label">Nom</label>\n    <input id="nom" class="form-control" required>\n    <div class="invalid-feedback">Nom obligatoire.</div>\n  </div>\n  <div class="col-md-6">\n    <label for="email" class="form-label">E-mail</label>\n    <input id="email" type="email" class="form-control" required>\n    <div class="invalid-feedback">E-mail invalide.</div>\n  </div>\n  <div class="col-12">\n    <select class="form-select" required><option value="">Choisir</option><option>HTML</option></select>\n    <div class="invalid-feedback">Choisis un cours.</div>\n  </div>\n  <div class="col-12">\n    <div class="form-check"><input class="form-check-input" type="checkbox" id="cgu" required><label class="form-check-label" for="cgu">J’accepte</label><div class="invalid-feedback">Obligatoire.</div></div>\n  </div>\n  <button class="btn btn-primary" type="submit">Envoyer</button>\n</form>`, ['class|needs-validation', 'class|was-validated', 'class|form-control', 'count|.invalid-feedback|4', 'class|form-select', 'class|form-check', 'sel|button[type="submit"]'], { hint: 'was-validated affiche les états immédiatement pour la démo.' }),
        bx('Défi : dashboard filtres', 5, 'Crée un panneau de filtres : row, input recherche, select catégorie, switch, bouton appliquer, et une alerte résultat.', `<div class="container py-4">\n\n</div>`, `<div class="container py-4">\n  <div class="row g-3 align-items-end">\n    <div class="col-md-4"><label class="form-label" for="q">Recherche</label><input id="q" class="form-control" placeholder="Projet…"></div>\n    <div class="col-md-3"><label class="form-label" for="cat">Catégorie</label><select id="cat" class="form-select"><option>Tous</option><option>JS</option></select></div>\n    <div class="col-md-3"><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="favoris"><label class="form-check-label" for="favoris">Favoris seulement</label></div></div>\n    <div class="col-md-2 d-grid"><button class="btn btn-primary">Appliquer</button></div>\n  </div>\n  <div class="alert alert-info mt-4">3 projets correspondent à ta recherche.</div>\n</div>`, ['class|row', 'count|.col-md-4|1', 'class|form-control', 'class|form-select', 'class|form-switch', 'class|d-grid', 'class|alert-info', 'text|Appliquer'], { hint: 'Aligne les champs avec row, col et align-items-end.' }),
      ],
      quiz: [
        q('Quelle classe valide un formulaire Bootstrap ?', ['needs-validation', 'form-valid', 'is-validated', 'validate'], 0, 'needs-validation active les styles de validation.'),
        q('Quel composant crée un panneau latéral ?', ['modal', 'offcanvas', 'toast', 'popover'], 1, 'offcanvas est le panneau latéral.'),
        q('Quel attribut contrôle un accordéon ?', ['data-bs-toggle="collapse"', 'data-accordion', 'aria-open', 'data-toggle'], 0, 'collapse avec data-bs-target contrôle le panneau.'),
        q('Quelle classe crée un label flottant ?', ['floating-label', 'form-floating', 'label-float', 'form-float'], 1, 'Le conteneur form-floating gère l’effet.'),
        q('Quel composant affiche une notification temporaire ?', ['alert', 'toast', 'popover', 'badge'], 1, 'toast est prévu pour les notifications.'),
        q('Quelle classe stylise un select ?', ['form-input', 'form-select', 'select-control', 'input-select'], 1, 'form-select est la classe dédiée.'),
      ],
    }),
    makeModule({
      id: 'bs-personnalisation',
      title: 'Personnalisation & projets',
      level: 'Expert',
      duration: '2 h 30',
      icon: 'Wand2',
      description:
        'Personnalise Bootstrap avec des variables CSS, construis des layouts d’administration et assemble des pages complètes.',
      objectives: [
        'Surcharger les variables Bootstrap',
        'Créer un thème cohérent',
        'Assembler des pages professionnelles',
        'Garder l’accessibilité et la performance',
      ],
      projectId: 'projet-admin-bootstrap',
      lessons: [
        lesson('Personnaliser Bootstrap', '22 min', [
          p('Bootstrap 5 expose de nombreuses variables CSS. Tu peux changer les couleurs, rayons et polices sans recompiler Sass.'),
          code('html', `<style>
  :root {
    --bs-primary: #0f766e;
    --bs-primary-rgb: 15, 118, 110;
    --bs-border-radius: 1rem;
    --bs-body-font-family: "Inter", sans-serif;
  }
  .btn-primary {
    --bs-btn-bg: #0f766e;
    --bs-btn-border-color: #0f766e;
    --bs-btn-hover-bg: #115e59;
  }
</style>`, 'Thème via variables CSS'),
          list([
            'Surcharge les variables sur `:root` après le CSS Bootstrap.',
            'Pour les boutons, utilise les variables locales `--bs-btn-*`.',
            'Reste cohérent : une couleur d’accent, une échelle d’espacement, une police.',
          ]),
          warn('Éviter de tout réécrire avec `!important` : les variables et les utilitaires suffisent souvent.'),
        ]),
        lesson('Layouts d’administration', '22 min', [
          p('Un dashboard combine une sidebar, une topbar, des cartes de statistiques et des tableaux. Bootstrap fournit la grille et les composants.'),
          code('html', `<div class="d-flex min-vh-100">
  <aside class="bg-dark text-white p-3" style="width: 240px" data-bs-theme="dark">
    <h1 class="h5">Admin</h1>
    <ul class="nav flex-column">
      <li class="nav-item"><a class="nav-link active" href="#">Dashboard</a></li>
      <li class="nav-item"><a class="nav-link" href="#">Utilisateurs</a></li>
    </ul>
  </aside>
  <main class="flex-grow-1 bg-body-tertiary p-4">
    <div class="row g-3">
      <div class="col-md-4"><div class="card"><div class="card-body">12 projets</div></div></div>
      <div class="col-md-4"><div class="card"><div class="card-body">340 exercices</div></div></div>
      <div class="col-md-4"><div class="card"><div class="card-body">8 badges</div></div></div>
    </div>
  </main>
</div>`, 'Dashboard simple'),
          tip('Sur mobile, transforme la sidebar en offcanvas pour libérer l’espace.'),
        ]),
        lesson('Pages complètes et qualité', '22 min', [
          p('Une page professionnelle combine hiérarchie claire, composants cohérents, images optimisées et accessibilité.'),
          code('html', `<section class="py-5">
  <div class="container">
    <div class="row justify-content-center text-center">
      <div class="col-lg-8">
        <span class="badge text-bg-primary mb-3">Nouveau</span>
        <h1 class="display-4 fw-bold">Passe au niveau supérieur</h1>
        <p class="lead text-body-secondary">Des parcours guidés, des exercices corrigés et 30 projets.</p>
        <a href="#" class="btn btn-primary btn-lg">Commencer gratuitement</a>
      </div>
    </div>
  </div>
</section>`, 'Hero de landing page'),
          list([
            'Une seule promesse claire par section.',
            'Un CTA principal visible sans effort.',
            '`loading="lazy"` sur les images hors écran.',
            'Teste les contrastes et la navigation clavier.',
          ]),
          demo(
            `<section class="py-5 bg-body-tertiary rounded-4">
  <div class="container">
    <div class="row justify-content-center text-center">
      <div class="col-lg-8">
        <span class="badge text-bg-primary mb-3">Nouveau</span>
        <h1 class="display-5 fw-bold">Passe au niveau supérieur</h1>
        <p class="lead text-body-secondary">Des parcours guidés et 30 projets concrets.</p>
        <a href="#" class="btn btn-primary btn-lg">Commencer gratuitement</a>
      </div>
    </div>
  </div>
</section>`,
            '',
            '',
            'Landing Bootstrap',
          ),
        ]),
      ],
      exercises: [
        bx('Surcharger la couleur primaire', 3, 'Dans un bloc style, redéfinis `--bs-primary` en `#0f766e` et `--bs-primary-rgb` en `15, 118, 110`.', `<style>\n  /* thème */\n</style>`, `<style>\n  :root {\n    --bs-primary: #0f766e;\n    --bs-primary-rgb: 15, 118, 110;\n  }\n</style>`, ['code|--bs-primary: #0f766e', 'code|--bs-primary-rgb: 15, 118, 110'], { hint: 'Les variables Bootstrap se surchargent sur :root.' }),
        bx('Bouton personnalisé', 3, 'Crée un bouton avec les variables locales `--bs-btn-bg`, `--bs-btn-border-color` et `--bs-btn-hover-bg`.', `<style>\n  .btn-brand {\n    /* variables */\n  }\n</style>\n<button class="btn btn-brand">Marque</button>`, `<style>\n  .btn-brand {\n    --bs-btn-bg: #0f766e;\n    --bs-btn-border-color: #0f766e;\n    --bs-btn-hover-bg: #115e59;\n    --bs-btn-color: #ffffff;\n  }\n</style>\n<button class="btn btn-brand">Marque</button>`, ['code|--bs-btn-bg: #0f766e', 'code|--bs-btn-border-color: #0f766e', 'code|--bs-btn-hover-bg: #115e59', 'class|btn-brand'], { hint: 'Les variables locales évitent de réécrire toutes les propriétés.' }),
        bx('Navbar sombre', 3, 'Crée une navbar sombre avec `bg-dark` et `data-bs-theme="dark"`, une marque et un lien.', `<nav class="navbar">\n\n</nav>`, `<nav class="navbar bg-dark border-bottom border-body" data-bs-theme="dark">\n  <div class="container-fluid">\n    <a class="navbar-brand" href="#">InitiaDev</a>\n    <a class="nav-link" href="#">Cours</a>\n  </div>\n</nav>`, ['class|navbar', 'class|bg-dark', 'attrval|.navbar|data-bs-theme|dark', 'class|navbar-brand', 'class|nav-link'], { hint: 'data-bs-theme adapte les composants au fond sombre.' }),
        bx('Cards pricing', 4, 'Crée trois cartes pricing dans une row, avec titre, prix et bouton. La carte du milieu doit avoir `border-primary` et `shadow`.', `<div class="container">\n  <div class="row">\n\n  </div>\n</div>`, `<div class="container">\n  <div class="row g-4">\n    <div class="col-md-4"><div class="card h-100"><div class="card-body"><h2 class="h4">Starter</h2><p class="display-6">0 €</p><a class="btn btn-outline-primary" href="#">Choisir</a></div></div></div>\n    <div class="col-md-4"><div class="card h-100 border-primary shadow"><div class="card-body"><h2 class="h4">Pro</h2><p class="display-6">29 €</p><a class="btn btn-primary" href="#">Choisir</a></div></div></div>\n    <div class="col-md-4"><div class="card h-100"><div class="card-body"><h2 class="h4">Team</h2><p class="display-6">79 €</p><a class="btn btn-outline-primary" href="#">Choisir</a></div></div></div>\n  </div>\n</div>`, ['count|.card|3', 'count|.col-md-4|3', 'class|border-primary', 'class|shadow', 'class|h-100', 'class|display-6', 'count|.btn|3'], { hint: 'h-100 égalise la hauteur des cartes dans la row.' }),
        bx('Sidebar admin', 4, 'Crée un layout flex avec une sidebar sombre de 240px et un main qui prend le reste.', `<div class="d-flex">\n\n</div>`, `<div class="d-flex min-vh-100">\n  <aside class="bg-dark text-white p-3" style="width: 240px">\n    <h1 class="h5">Admin</h1>\n    <a class="nav-link text-white" href="#">Dashboard</a>\n  </aside>\n  <main class="flex-grow-1 bg-body-tertiary p-4">\n    <h2>Contenu</h2>\n  </main>\n</div>`, ['class|d-flex', 'class|min-vh-100', 'class|bg-dark', 'code|width: 240px', 'class|flex-grow-1', 'class|bg-body-tertiary'], { hint: 'flex-grow-1 fait occuper tout l’espace restant au main.' }),
        bx('Résumé de commande', 4, 'Crée une carte récapitulative avec deux lignes, un séparateur et un total en gras.', `<div class="card">\n\n</div>`, `<div class="card">\n  <div class="card-body">\n    <h2 class="h5">Récapitulatif</h2>\n    <div class="d-flex justify-content-between"><span>Clavier</span><span>79 €</span></div>\n    <div class="d-flex justify-content-between"><span>Souris</span><span>39 €</span></div>\n    <hr>\n    <div class="d-flex justify-content-between fw-bold"><span>Total</span><span>118 €</span></div>\n    <button class="btn btn-success w-100 mt-3">Payer</button>\n  </div>\n</div>`, ['class|card', 'count|.d-flex|3', 'class|justify-content-between', 'sel|hr', 'class|fw-bold', 'class|btn-success', 'class|w-100'], { hint: 'd-flex + justify-content-between aligne les libellés et les prix.' }),
        bx('Modale de formulaire', 4, 'Crée une modale contenant un champ email et un bouton d’envoi, ouverte par un bouton.', `<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#contact">Contact</button>\n<div class="modal" id="contact">\n\n</div>`, `<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#contact">Contact</button>\n<div class="modal fade" id="contact" tabindex="-1" aria-labelledby="contactLabel" aria-hidden="true">\n  <div class="modal-dialog"><div class="modal-content">\n    <div class="modal-header"><h2 class="modal-title fs-5" id="contactLabel">Nous contacter</h2><button class="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button></div>\n    <div class="modal-body"><label class="form-label" for="m-email">E-mail</label><input id="m-email" type="email" class="form-control"></div>\n    <div class="modal-footer"><button class="btn btn-primary">Envoyer</button></div>\n  </div></div>\n</div>`, ['class|modal', 'class|modal-dialog', 'class|modal-content', 'class|modal-body', 'class|modal-footer', 'class|form-control', 'attr|.btn-close|aria-label'], { hint: 'Respecte la structure modal-dialog > modal-content.' }),
        bx('Toast de succès', 4, 'Crée un toast visible avec un bouton de fermeture et un message « Sauvegardé ».', `<div class="toast">\n\n</div>`, `<div class="toast show align-items-center text-bg-success border-0" role="alert" aria-live="assertive" aria-atomic="true">\n  <div class="d-flex">\n    <div class="toast-body">Sauvegardé</div>\n    <button class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Fermer"></button>\n  </div>\n</div>`, ['class|toast', 'class|show', 'class|text-bg-success', 'class|toast-body', 'attr|.toast|aria-live', 'attr|.btn-close|aria-label'], { hint: 'text-bg-success colore le toast et son texte.' }),
        bx('Étapes de formulaire', 5, 'Crée un indicateur d’étapes avec trois étapes, dont la deuxième active, et une barre de progression.', `<div>\n\n</div>`, `<div class="d-flex justify-content-between mb-3">\n  <span class="badge text-bg-success rounded-pill">1. Compte</span>\n  <span class="badge text-bg-primary rounded-pill">2. Profil</span>\n  <span class="badge text-bg-secondary rounded-pill">3. Confirmation</span>\n</div>\n<div class="progress" role="progressbar" aria-valuenow="66" aria-valuemin="0" aria-valuemax="100">\n  <div class="progress-bar" style="width: 66%">66%</div>\n</div>`, ['count|.badge|3', 'class|rounded-pill', 'class|text-bg-primary', 'class|progress', 'class|progress-bar', 'attrval|.progress|aria-valuenow|66'], { hint: 'Les badges indiquent l’étape, la progress bar l’avancement.' }),
        bx('Statistiques dashboard', 4, 'Crée quatre cartes de stats dans une row : Projets, Exercices, Quiz, Badges avec des icônes textuelles.', `<div class="row">\n\n</div>`, `<div class="row g-3">\n  <div class="col-6 col-lg-3"><div class="card"><div class="card-body"><p class="text-body-secondary mb-1">Projets</p><p class="fs-3 fw-bold mb-0">30</p></div></div></div>\n  <div class="col-6 col-lg-3"><div class="card"><div class="card-body"><p class="text-body-secondary mb-1">Exercices</p><p class="fs-3 fw-bold mb-0">300</p></div></div></div>\n  <div class="col-6 col-lg-3"><div class="card"><div class="card-body"><p class="text-body-secondary mb-1">Quiz</p><p class="fs-3 fw-bold mb-0">90</p></div></div></div>\n  <div class="col-6 col-lg-3"><div class="card"><div class="card-body"><p class="text-body-secondary mb-1">Badges</p><p class="fs-3 fw-bold mb-0">8</p></div></div></div>\n</div>`, ['count|.col-6|4', 'count|.card|4', 'class|fs-3', 'class|fw-bold', 'text|Projets', 'text|Badges'], { hint: 'col-6 col-lg-3 = deux colonnes sur mobile, quatre sur desktop.' }),
        bx('Hero landing', 4, 'Crée un hero avec badge, titre display-5, lead, deux boutons et une image.', `<section class="py-5">\n\n</section>`, `<section class="py-5 bg-body-tertiary">\n  <div class="container">\n    <div class="row align-items-center g-5">\n      <div class="col-lg-6">\n        <span class="badge text-bg-primary mb-3">Gratuit</span>\n        <h1 class="display-5 fw-bold">Deviens développeur</h1>\n        <p class="lead text-body-secondary">Cours, exercices et projets.</p>\n        <a class="btn btn-primary btn-lg me-2" href="#">Commencer</a>\n        <a class="btn btn-outline-secondary btn-lg" href="#">Voir les projets</a>\n      </div>\n      <div class="col-lg-6"><img src="https://picsum.photos/seed/bshero/900/600" class="img-fluid rounded-4 shadow" alt="Interface de code"></div>\n    </div>\n  </div>\n</section>`, ['class|badge', 'class|display-5', 'class|lead', 'count|.btn-lg|2', 'class|img-fluid', 'class|rounded-4', 'class|row'], { hint: 'La grille + les composants suffisent pour une hero pro.' }),
        bx('Témoignages', 4, 'Crée trois cartes de témoignage dans une row avec citation, nom et rôle.', `<div class="row">\n\n</div>`, `<div class="row g-4">\n  <div class="col-md-4"><div class="card h-100"><div class="card-body"><p>« J’ai enfin compris Flexbox. »</p><p class="fw-bold mb-0">Ada</p><p class="text-body-secondary">Développeuse</p></div></div></div>\n  <div class="col-md-4"><div class="card h-100"><div class="card-body"><p>« Les projets sont concrets. »</p><p class="fw-bold mb-0">Linus</p><p class="text-body-secondary">Étudiant</p></div></div></div>\n  <div class="col-md-4"><div class="card h-100"><div class="card-body"><p>« La correction automatique est géniale. »</p><p class="fw-bold mb-0">Grace</p><p class="text-body-secondary">Designer</p></div></div></div>\n</div>`, ['count|.card|3', 'count|.col-md-4|3', 'class|h-100', 'text|Ada', 'text|Linus', 'text|Grace'], { hint: 'La citation peut être un simple paragraphe avec des guillemets.' }),
        bx('FAQ accordéon', 4, 'Crée un accordéon de trois questions avec `data-bs-parent` commun.', `<div class="accordion" id="faq">\n\n</div>`, `<div class="accordion" id="faq">\n  <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#f1">Question 1</button></h2><div id="f1" class="accordion-collapse collapse show" data-bs-parent="#faq"><div class="accordion-body">Réponse 1</div></div></div>\n  <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#f2">Question 2</button></h2><div id="f2" class="accordion-collapse collapse" data-bs-parent="#faq"><div class="accordion-body">Réponse 2</div></div></div>\n  <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#f3">Question 3</button></h2><div id="f3" class="accordion-collapse collapse" data-bs-parent="#faq"><div class="accordion-body">Réponse 3</div></div></div>\n</div>`, ['count|.accordion-item|3', 'count|.accordion-button|3', 'count|.accordion-body|3', 'class|accordion-collapse', 'attr|.accordion-collapse|data-bs-parent'], { hint: 'Le même data-bs-parent crée un comportement exclusif.' }),
        bx('Contact en deux colonnes', 4, 'Crée une section contact avec infos à gauche et formulaire à droite.', `<section class="py-5">\n\n</section>`, `<section class="py-5">\n  <div class="container">\n    <div class="row g-4">\n      <div class="col-lg-5"><h2>Parlons de ton projet</h2><p class="text-body-secondary">Réponse sous 24 h.</p><p><strong>Email :</strong> contact@initiadev.fr</p></div>\n      <div class="col-lg-7"><form class="row g-3"><div class="col-md-6"><input class="form-control" placeholder="Nom" aria-label="Nom"></div><div class="col-md-6"><input type="email" class="form-control" placeholder="E-mail" aria-label="E-mail"></div><div class="col-12"><textarea class="form-control" rows="4" placeholder="Message" aria-label="Message"></textarea></div><div class="col-12"><button class="btn btn-primary">Envoyer</button></div></form></div>\n    </div>\n  </div>\n</section>`, ['count|.col-lg-5|1', 'count|.col-lg-7|1', 'class|form-control', 'sel|textarea', 'class|btn-primary', 'text|Parlons de ton projet'], { hint: 'La grille sépare les informations du formulaire.' }),
        bx('Tableau avec actions', 4, 'Crée un tableau de projets avec colonnes Nom, Statut, Action et deux lignes avec boutons.', `<table class="table">\n\n</table>`, `<div class="table-responsive">\n  <table class="table align-middle">\n    <thead><tr><th>Nom</th><th>Statut</th><th>Action</th></tr></thead>\n    <tbody>\n      <tr><td>Portfolio</td><td><span class="badge text-bg-success">Terminé</span></td><td><button class="btn btn-sm btn-outline-primary">Voir</button></td></tr>\n      <tr><td>Dashboard</td><td><span class="badge text-bg-warning">En cours</span></td><td><button class="btn btn-sm btn-outline-primary">Voir</button></td></tr>\n    </tbody>\n  </table>\n</div>`, ['class|table', 'class|align-middle', 'class|table-responsive', 'count|.badge|2', 'count|.btn-sm|2', 'text|Portfolio'], { hint: 'table-responsive évite le débordement sur mobile.' }),
        bx('Mode sombre global', 5, 'Crée un bouton qui bascule `data-bs-theme` entre light et dark sur le html, avec un petit script.', `<button class="btn btn-outline-secondary" id="theme">Thème</button>\n<script>\n  // Bascule le thème\n</script>`, `<button class="btn btn-outline-secondary" id="theme">Thème</button>\n<script>\n  document.querySelector("#theme").addEventListener("click", () => {\n    const html = document.documentElement;\n    html.dataset.bsTheme = html.dataset.bsTheme === "dark" ? "light" : "dark";\n  });\n</script>`, ['class|btn-outline-secondary', 'code|document.documentelement', 'code|dataset.bstheme', 'code|addEventListener'], { hint: 'Bootstrap 5.3 gère le thème via data-bs-theme.' }),
        bx('Accessibilité d’une modale', 5, 'Crée une modale avec aria-labelledby, aria-hidden, focus sur le titre et bouton de fermeture accessible.', `<div class="modal fade" id="a11y">\n\n</div>`, `<div class="modal fade" id="a11y" tabindex="-1" aria-labelledby="a11yLabel" aria-hidden="true">\n  <div class="modal-dialog"><div class="modal-content">\n    <div class="modal-header"><h2 class="modal-title" id="a11yLabel">Confirmer</h2><button class="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button></div>\n    <div class="modal-body" tabindex="0">Contenu focusable.</div>\n  </div></div>\n</div>`, ['attrval|.modal|aria-labelledby|a11yLabel', 'attrval|.modal|aria-hidden|true', 'attrval|.modal|tabindex|-1', 'attr|.btn-close|aria-label', 'attr|.modal-body|tabindex'], { hint: 'Bootstrap gère le focus, mais les attributs ARIA restent essentiels.' }),
        bx('Images performantes', 5, 'Ajoute trois images lazy avec width, height et alt.', `<div class="row">\n\n</div>`, `<div class="row g-3">\n  <div class="col-md-4"><img src="https://picsum.photos/seed/p1/600/400" class="img-fluid rounded" alt="Paysage 1" width="600" height="400" loading="lazy"></div>\n  <div class="col-md-4"><img src="https://picsum.photos/seed/p2/600/400" class="img-fluid rounded" alt="Paysage 2" width="600" height="400" loading="lazy"></div>\n  <div class="col-md-4"><img src="https://picsum.photos/seed/p3/600/400" class="img-fluid rounded" alt="Paysage 3" width="600" height="400" loading="lazy"></div>\n</div>`, ['count|img|3', 'count|img[loading="lazy"]|3', 'count|img[width="600"]|3', 'count|img[alt]|3', 'class|img-fluid'], { hint: 'Les dimensions évitent le layout shift, lazy diffère le chargement.' }),
        bx('Landing complète', 5, 'Assemble une landing : navbar, hero, trois features, CTA et footer.', `<div>\n\n</div>`, `<nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark"><div class="container"><a class="navbar-brand" href="#">InitiaDev</a><a class="nav-link text-white" href="#">Cours</a></div></nav>\n<section class="py-5 text-center"><div class="container"><h1 class="display-4 fw-bold">Apprends en construisant</h1><p class="lead">5 parcours, 313 exercices, 30 projets.</p><a class="btn btn-primary btn-lg" href="#">Commencer</a></div></section>\n<section class="py-5 bg-body-tertiary"><div class="container"><div class="row g-4"><div class="col-md-4"><div class="card h-100"><div class="card-body"><h2 class="h4">Cours</h2><p>Pas à pas.</p></div></div></div><div class="col-md-4"><div class="card h-100"><div class="card-body"><h2 class="h4">Exercices</h2><p>Corrigés automatiquement.</p></div></div></div><div class="col-md-4"><div class="card h-100"><div class="card-body"><h2 class="h4">Projets</h2><p>Un portfolio complet.</p></div></div></div></div></div></section>\n<section class="py-5 text-center"><div class="container"><h2>Prêt à coder ?</h2><a class="btn btn-success btn-lg" href="#">Créer mon compte</a></div></section>\n<footer class="py-4 bg-dark text-white text-center" data-bs-theme="dark"><p class="mb-0">© 2026 InitiaDev</p></footer>`, ['class|navbar', 'class|display-4', 'count|.card|3', 'class|bg-body-tertiary', 'class|btn-success', 'sel|footer', 'text|© 2026'], { hint: 'Réutilise navbar, hero, grille, cartes et footer.' }),
        bx('Défi : admin complet', 5, 'Crée un admin avec sidebar, topbar, quatre stats, un tableau et une pagination.', `<div class="d-flex min-vh-100">\n\n</div>`, `<div class="d-flex min-vh-100">\n  <aside class="bg-dark text-white p-3" style="width:240px" data-bs-theme="dark"><h1 class="h5">Admin</h1><ul class="nav flex-column"><li class="nav-item"><a class="nav-link active" href="#">Dashboard</a></li><li class="nav-item"><a class="nav-link" href="#">Projets</a></li></ul></aside>\n  <main class="flex-grow-1 bg-body-tertiary p-3 p-md-4">\n    <div class="d-flex justify-content-between align-items-center mb-4"><h2 class="h4 mb-0">Dashboard</h2><button class="btn btn-primary btn-sm">Nouveau</button></div>\n    <div class="row g-3 mb-4"><div class="col-6 col-lg-3"><div class="card"><div class="card-body"><p class="text-body-secondary mb-1">Projets</p><p class="fs-3 fw-bold mb-0">30</p></div></div></div><div class="col-6 col-lg-3"><div class="card"><div class="card-body"><p class="text-body-secondary mb-1">Exercices</p><p class="fs-3 fw-bold mb-0">300</p></div></div></div><div class="col-6 col-lg-3"><div class="card"><div class="card-body"><p class="text-body-secondary mb-1">Quiz</p><p class="fs-3 fw-bold mb-0">90</p></div></div></div><div class="col-6 col-lg-3"><div class="card"><div class="card-body"><p class="text-body-secondary mb-1">Badges</p><p class="fs-3 fw-bold mb-0">8</p></div></div></div></div>\n    <div class="table-responsive"><table class="table bg-white align-middle"><thead><tr><th>Projet</th><th>Statut</th><th></th></tr></thead><tbody><tr><td>Portfolio</td><td><span class="badge text-bg-success">Terminé</span></td><td><button class="btn btn-sm btn-outline-primary">Voir</button></td></tr></tbody></table></div>\n    <nav><ul class="pagination"><li class="page-item active"><a class="page-link" href="#">1</a></li><li class="page-item"><a class="page-link" href="#">2</a></li></ul></nav>\n  </main>\n</div>`, ['class|d-flex', 'class|min-vh-100', 'class|bg-dark', 'count|.card|4', 'class|table-responsive', 'class|pagination', 'class|flex-grow-1', 'text|Dashboard'], { hint: 'Combine sidebar, stats, tableau et pagination.' }),
      ],
      quiz: [
        q('Comment surcharger la couleur primaire Bootstrap 5 ?', ['Modifier bootstrap.css', 'Définir --bs-primary sur :root', 'Utiliser !important partout', 'Changer le HTML'], 1, 'Les variables CSS permettent une personnalisation simple.'),
        q('Quelle classe rend une carte cliquable en pleine largeur ?', ['w-100', 'h-100', 'd-block', 'flex-fill'], 0, 'w-100 force la largeur à 100%.'),
        q('Quel attribut active le thème sombre Bootstrap 5.3 ?', ['data-theme', 'data-bs-theme', 'dark-mode', 'class="dark"'], 1, 'data-bs-theme="dark" adapte les composants.'),
        q('Quelle classe crée une barre de progression ?', ['progress-bar', 'progress', 'bar', 'meter'], 1, 'progress est le conteneur, progress-bar l’intérieur.'),
        q('Que fait table-responsive ?', ['Cache le tableau', 'Permet le défilement horizontal', 'Trie les colonnes', 'Ajoute des bordures'], 1, 'Le tableau défile horizontalement sur petit écran.'),
        q('Quelle classe de bouton est la plus discrète ?', ['btn-primary', 'btn-danger', 'btn-outline-secondary', 'btn-success'], 2, 'btn-outline-secondary est un bouton contour discret.'),
      ],
    }),
  ],
}

export default track
