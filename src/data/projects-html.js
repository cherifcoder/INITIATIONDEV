import { projet } from './project-helpers'

const htmlProjects = [
  projet({
    id: 'projet-page-profil',
    title: 'Page profil',
    tagline: 'Ta première carte de visite en HTML',
    description:
      'Construis une page de profil personnelle, accessible et soignée : photo, présentation, compétences et lien de contact.',
    trackId: 'html',
    moduleId: 'html-fondations',
    level: 'Débutant',
    difficulty: 1,
    hours: '1 h',
    icon: 'UserRound',
    gradient: 'linear-gradient(135deg,#fb923c,#f43f5e)',
    skills: ['structure HTML', 'attribut alt', 'listes', 'liens'],
    brief: [
      'Crée un conteneur principal <main> avec la classe profil.',
      'Ajoute une photo avec un attribut alt descriptif.',
      'Présente un nom, un rôle et une courte biographie.',
      'Liste trois compétences dans une liste non ordonnée.',
      'Termine par un lien mailto pour te contacter.',
    ],
    steps: [
      'Écris la structure sémantique : main, h1, p, ul, a.',
      'Renseigne chaque attribut obligatoire (alt, href).',
      'Stylise la carte pour obtenir un rendu centré et accueillant.',
    ],
    tips: [
      'Un seul h1 par page suffit.',
      'L’attribut alt décrit l’image, pas son nom de fichier.',
      'Un lien mailto: ouvre le client mail de l’utilisateur.',
    ],
    starter: {
      html: `<main class="profil">
  <h1>Ton nom</h1>
  <!-- Ajoute ta photo, ton rôle, ta bio, tes compétences et un lien de contact -->
</main>`,
      css: `/* Donne une allure de carte à .profil */`,
      js: '// Pas de JavaScript nécessaire pour ce projet.',
    },
    solution: {
      html: `<main class="profil">
  <img src="https://i.pravatar.cc/160?img=12" alt="Portrait de Camille">
  <h1>Camille Martin</h1>
  <p class="role">Développeuse front-end</p>
  <p class="bio">J'apprends le web en construisant de vrais projets, du premier div au déploiement.</p>
  <ul class="competences">
    <li>HTML sémantique</li>
    <li>CSS moderne</li>
    <li>JavaScript</li>
  </ul>
  <a class="contact" href="mailto:camille@example.com">Me contacter</a>
</main>`,
      css: `.profil {
  max-width: 560px;
  margin: 40px auto;
  padding: 32px;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.12);
  text-align: center;
}
.profil img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
}
.role { color: #0f766e; font-weight: 700; }
.competences {
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
  list-style: none;
  padding: 0;
}
.competences li {
  background: #ccfbf1;
  border-radius: 999px;
  padding: 6px 12px;
}
.contact {
  display: inline-block;
  margin-top: 12px;
  background: #0f766e;
  color: #ffffff;
  padding: 10px 18px;
  border-radius: 12px;
  text-decoration: none;
}`,
      js: '',
    },
    checks: [
      'sel|main',
      'sel|h1',
      'text|Camille Martin',
      'attr|img|alt',
      'count|li|3',
      'attrval|a|href|mailto:camille@example.com',
      'css|img|border-radius|50%',
      'css|.profil|max-width|560px',
    ],
  }),

  projet({
    id: 'projet-formulaire-contact',
    title: 'Formulaire de contact',
    tagline: 'Un formulaire accessible et prêt à envoyer',
    description:
      'Assemble un formulaire complet avec labels associés, champs obligatoires, liste déroulante, zone de texte et bouton d’envoi.',
    trackId: 'html',
    moduleId: 'html-formulaires',
    level: 'Débutant',
    difficulty: 2,
    hours: '1 h 30',
    icon: 'MailCheck',
    gradient: 'linear-gradient(135deg,#fb923c,#f97316)',
    skills: ['formulaires', 'labels', 'validation HTML', 'accessibilité'],
    brief: [
      'Crée un formulaire avec action et method.',
      'Associe chaque champ à un label grâce aux attributs for et id.',
      'Utilise des types adaptés : text, email et textarea.',
      'Ajoute un select avec au moins trois options.',
      'Rends les champs importants obligatoires et affiche un bouton Envoyer.',
    ],
    steps: [
      'Commence par le nom, puis l’e-mail.',
      'Ajoute le sujet, le message et la case d’acceptation.',
      'Vérifie que chaque label pointe vers le bon id.',
    ],
    tips: [
      'Le type email déclenche une validation native du navigateur.',
      'Un placeholder ne remplace jamais un label.',
      'Le bouton doit avoir type="submit" pour envoyer le formulaire.',
    ],
    starter: {
      html: `<form class="contact">
  <h1>Contacte-nous</h1>
  <!-- Ajoute les champs et leurs labels -->
</form>`,
      css: `/* Mets en forme le formulaire */`,
      js: '// La validation HTML suffit pour ce projet.',
    },
    solution: {
      html: `<form class="contact" action="#" method="post">
  <h1>Contacte-nous</h1>

  <label for="nom">Nom</label>
  <input id="nom" name="nom" type="text" placeholder="Ada Lovelace" required>

  <label for="email">E-mail</label>
  <input id="email" name="email" type="email" placeholder="ada@example.com" required>

  <label for="sujet">Sujet</label>
  <select id="sujet" name="sujet">
    <option>Cours</option>
    <option>Projet</option>
    <option>Autre</option>
  </select>

  <label for="message">Message</label>
  <textarea id="message" name="message" rows="5" placeholder="Ton message…" required></textarea>

  <label class="check">
    <input type="checkbox" required> J'accepte d'être recontacté
  </label>

  <button type="submit">Envoyer</button>
</form>`,
      css: `.contact {
  max-width: 520px;
  margin: 30px auto;
  display: grid;
  gap: 8px;
  padding: 28px;
  border-radius: 20px;
  background: #f8fafc;
}
.contact label { font-weight: 600; margin-top: 8px; }
.contact input,
.contact select,
.contact textarea {
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font: inherit;
}
.contact .check { display: flex; align-items: center; gap: 8px; font-weight: 400; }
.contact button {
  margin-top: 16px;
  padding: 12px;
  border: 0;
  border-radius: 10px;
  background: #0f766e;
  color: #ffffff;
  font-weight: 700;
  cursor: pointer;
}`,
      js: '',
    },
    checks: [
      'sel|form',
      'count|label|5',
      'attrval|input#email|type|email',
      'attr|textarea|placeholder',
      'sel|select',
      'code|required',
      'text|Envoyer',
      'css|.contact|max-width|520px',
    ],
  }),

  projet({
    id: 'projet-portfolio',
    title: 'Portfolio sémantique',
    tagline: 'Présente tes projets avec une structure impeccable',
    description:
      'Construis un portfolio une page avec en-tête, navigation, sections À propos, Projets et Contact, puis un pied de page.',
    trackId: 'html',
    moduleId: 'html-semantique',
    level: 'Intermédiaire',
    difficulty: 3,
    hours: '2 h',
    icon: 'Briefcase',
    gradient: 'linear-gradient(135deg,#f43f5e,#fb923c)',
    skills: ['HTML sémantique', 'navigation par ancres', 'SEO', 'accessibilité'],
    brief: [
      'Un header avec un logo et une navigation par ancres.',
      'Un main contenant trois sections identifiées.',
      'Trois articles de projets avec titre, description et lien.',
      'Un footer avec la mention de copyright.',
    ],
    steps: [
      'Pose le header et la navigation.',
      'Ajoute les sections avec des id explicites.',
      'Construis la grille de projets en CSS.',
    ],
    tips: [
      'Chaque lien de navigation doit pointer vers un id existant.',
      'Utilise aria-label sur la navigation si elle est ambiguë.',
      'Le footer est un excellent endroit pour les mentions légales.',
    ],
    starter: {
      html: `<header class="entete">
  <a class="logo" href="#">Camille.dev</a>
  <nav aria-label="Navigation principale">
    <!-- Liens vers les sections -->
  </nav>
</header>
<main>
  <!-- Trois sections : à propos, projets, contact -->
</main>
<footer><!-- copyright --></footer>`,
      css: `/* Stylise l'en-tête, la grille de projets et les boutons */`,
      js: '// Un portfolio statique ne nécessite pas de JavaScript.',
    },
    solution: {
      html: `<header class="entete">
  <a class="logo" href="#">Camille.dev</a>
  <nav aria-label="Navigation principale">
    <a href="#projets">Projets</a>
    <a href="#apropos">À propos</a>
    <a href="#contact">Contact</a>
  </nav>
</header>

<main>
  <section id="apropos" class="hero">
    <h1>Je construis des interfaces claires.</h1>
    <p>Développeuse front-end, je transforme des maquettes en expériences rapides et accessibles.</p>
  </section>

  <section id="projets">
    <h2>Mes projets</h2>
    <div class="grille">
      <article>
        <h3>Carte produit</h3>
        <p>Une fiche produit responsive avec badge et bouton d'action.</p>
        <a href="#contact">Voir le projet</a>
      </article>
      <article>
        <h3>Dashboard</h3>
        <p>Un tableau de bord en grille avec statistiques et sidebar.</p>
        <a href="#contact">Voir le projet</a>
      </article>
      <article>
        <h3>Landing page</h3>
        <p>Une page de lancement avec hero, bénéfices et appel à l'action.</p>
        <a href="#contact">Voir le projet</a>
      </article>
    </div>
  </section>

  <section id="contact" class="contact">
    <h2>Travaillons ensemble</h2>
    <p>Un projet, une question ou une envie de collaborer ?</p>
    <a class="bouton" href="mailto:camille@example.com">Écrire un message</a>
  </section>
</main>

<footer>
  <p>© 2026 Camille Martin — Tous droits réservés.</p>
</footer>`,
      css: `.entete {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 24px;
  border-bottom: 1px solid #e2e8f0;
}
.logo { font-weight: 800; color: #0f172a; text-decoration: none; }
nav { display: flex; gap: 16px; }
nav a { color: #475569; text-decoration: none; }
.hero { padding: 64px 24px; text-align: center; background: #f8fafc; }
.hero h1 { max-width: 640px; margin: 0 auto 12px; }
#projets { max-width: 980px; margin: 0 auto; padding: 48px 24px; }
.grille { display: grid; gap: 18px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
.grille article { padding: 20px; border: 1px solid #e2e8f0; border-radius: 16px; }
.contact { padding: 48px 24px; text-align: center; }
.bouton {
  display: inline-block;
  margin-top: 8px;
  padding: 12px 20px;
  border-radius: 12px;
  background: #0f766e;
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
}
footer { padding: 24px; text-align: center; color: #64748b; }`,
      js: '',
    },
    checks: [
      'sel|header',
      'sel|nav',
      'count|section|3',
      'sel|footer',
      'count|article|3',
      'code|<main',
      'attr|a|href',
      'text|Mes projets',
      'css|.grille|display|grid',
      'css|.hero|text-align|center',
    ],
  }),

  projet({
    id: 'projet-blog-html',
    title: 'Article de blog',
    tagline: 'Un article riche, lisible et bien structuré',
    description:
      'Rédige un article de blog complet avec métadonnées, figure, sous-titres, bloc de code, citation et encadré À retenir.',
    trackId: 'html',
    moduleId: 'html-semantique',
    level: 'Intermédiaire',
    difficulty: 2,
    hours: '1 h 15',
    icon: 'Newspaper',
    gradient: 'linear-gradient(135deg,#f59e0b,#f43f5e)',
    skills: ['article', 'figure', 'time', 'citation', 'code'],
    brief: [
      'Encadre le contenu dans un article.',
      'Ajoute une figure avec image, alt et figcaption.',
      'Utilise deux sous-titres h2.',
      'Insère un bloc de code et une citation blockquote.',
      'Ajoute une balise time avec un datetime valide et un aside.',
    ],
    steps: [
      'Écris l’en-tête de l’article avec le titre et la date.',
      'Ajoute les sections de contenu.',
      'Termine par l’encadré À retenir.',
    ],
    tips: [
      'La balise time possède un attribut datetime lisible par les machines.',
      'figure regroupe une image et sa légende.',
      'Un article peut contenir plusieurs h2 pour structurer la lecture.',
    ],
    starter: {
      html: `<article class="article">
  <h1>Titre de l'article</h1>
  <!-- Métadonnées, figure, contenu, citation et encadré -->
</article>`,
      css: `/* Rends l'article confortable à lire */`,
      js: '',
    },
    solution: {
      html: `<article class="article">
  <header>
    <p class="categorie">CSS</p>
    <h1>Comprendre Flexbox en 10 minutes</h1>
    <p class="meta">Publié le <time datetime="2026-02-14">14 février 2026</time> par Camille</p>
  </header>

  <figure>
    <img src="https://picsum.photos/seed/flexbox/960/480" alt="Schéma des axes principal et secondaire de Flexbox">
    <figcaption>Les axes principal et secondaire de Flexbox.</figcaption>
  </figure>

  <p>Flexbox aligne et distribue les éléments d'une ligne ou d'une colonne, même quand leur taille est inconnue.</p>

  <h2>Les bases</h2>
  <p><code>display: flex</code> active le contexte flex sur le conteneur.</p>

  <h2>Un exemple</h2>
  <pre><code>.barre {
  display: flex;
  gap: 12px;
  align-items: center;
}</code></pre>

  <blockquote>« Un layout réussi se ressent avant de se voir. »</blockquote>

  <aside>
    <h3>À retenir</h3>
    <p>Flexbox gère une dimension à la fois. Pour une grille complète, préfère CSS Grid.</p>
  </aside>
</article>`,
      css: `.article {
  max-width: 720px;
  margin: 0 auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
}
.categorie { color: #dc2626; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; }
.meta { color: #64748b; }
.article img { width: 100%; border-radius: 16px; }
figcaption { color: #64748b; font-size: 14px; margin-top: 8px; }
pre {
  padding: 16px;
  overflow: auto;
  border-radius: 12px;
  background: #0f172a;
  color: #e2e8f0;
}
blockquote {
  margin: 24px 0;
  padding: 16px 20px;
  border-left: 4px solid #0f766e;
  background: #f0fdfa;
  font-style: italic;
}
aside {
  margin-top: 24px;
  padding: 16px 20px;
  border-radius: 12px;
  background: #fef3c7;
}`,
      js: '',
    },
    checks: [
      'sel|article',
      'sel|figure',
      'sel|figcaption',
      'count|h2|2',
      'sel|blockquote',
      'sel|time',
      'attrval|time|datetime|2026-02-14',
      'attr|img|alt',
      'code|<pre',
      'css|.article|max-width|720px',
    ],
  }),
]

export default htmlProjects
