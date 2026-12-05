import { makeModule, lesson, p, h, code, list, tip, warn, demo, ex, q } from './helpers'

const track = {
  id: 'html',
  title: 'HTML',
  subtitle: 'La structure du web',
  icon: 'Code2',
  color: '#fb923c',
  gradient: 'linear-gradient(135deg,#fb923c,#f43f5e)',
  description:
    'Apprends à structurer une page, à écrire des formulaires accessibles et à poser des bases solides pour le référencement.',
  level: 'Débutant → Expert',
  hours: '9 h',
  modules: [
    makeModule({
      id: 'html-fondations',
      title: 'Fondations HTML',
      level: 'Débutant',
      duration: '3 h',
      icon: 'FileCode2',
      description:
        'Les briques de base : structure d’une page, texte, listes, liens, images, tableaux et premiers médias.',
      objectives: [
        'Écrire une page HTML valide de zéro',
        'Structurer du texte avec les bonnes balises',
        'Créer des liens, listes, images et tableaux',
        'Comprendre les attributs essentiels',
      ],
      projectId: 'projet-page-profil',
      lessons: [
        lesson('Anatomie d’une page HTML', '18 min', [
          p('Une page HTML est un document texte interprété par le navigateur. Elle se compose d’un `head` (les informations invisibles) et d’un `body` (le contenu visible).'),
          code('html', `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mon premier site</title>
  </head>
  <body>
    <h1>Bonjour le web !</h1>
  </body>
</html>`, 'Le squelette minimal'),
          list([
            '`<!DOCTYPE html>` indique au navigateur qu’il s’agit de HTML5.',
            '`<html lang="fr">` précise la langue du document.',
            '`<meta charset="UTF-8">` affiche correctement les accents.',
            '`<title>` apparaît dans l’onglet et dans les résultats de recherche.',
          ]),
          tip('Le HTML décrit le sens du contenu. La mise en forme appartient au CSS : ne confonds pas structure et style.'),
        ]),
        lesson('Texte, listes et liens', '22 min', [
          p('Les titres vont de `h1` à `h6`. Un seul `h1` par page suffit généralement. Les paragraphes utilisent `p`, les emphases `strong` et `em`.'),
          code('html', `<h1>Mes recettes</h1>
<p>Une collection de plats <strong>simples</strong> et <em>rapides</em>.</p>

<h2>Ingrédients</h2>
<ul>
  <li>Tomates</li>
  <li>Basilic</li>
  <li>Huile d’olive</li>
</ul>

<a href="https://developer.mozilla.org" target="_blank" rel="noopener">
  Consulter la documentation
</a>`, 'Texte structuré et lien externe'),
          warn('Un lien qui ouvre un nouvel onglet doit inclure `rel="noopener"` pour des raisons de sécurité.'),
          demo(
            `<h2>Liste de courses</h2>
<ul>
  <li>Pain</li>
  <li>Fromage</li>
  <li>Pommes</li>
</ul>
<a href="https://developer.mozilla.org" target="_blank" rel="noopener">MDN</a>`,
            `body { font-family: system-ui; }
h2 { color: #ea580c; }
li { margin: 4px 0; }`,
            '',
            'Rendu HTML',
          ),
        ]),
        lesson('Images, tableaux et médias', '24 min', [
          p('Une image possède toujours un attribut `alt` : il décrit son contenu aux lecteurs d’écran et s’affiche si l’image ne charge pas.'),
          code('html', `<img src="photo.jpg" alt="Un chat roux endormi sur un clavier" width="600" height="400" loading="lazy">

<table>
  <thead>
    <tr><th scope="col">Produit</th><th scope="col">Prix</th></tr>
  </thead>
  <tbody>
    <tr><td>Café</td><td>4 €</td></tr>
    <tr><td>Thé</td><td>3 €</td></tr>
  </tbody>
</table>`, 'Image et tableau simples'),
          list([
            '`width` et `height` évitent que la page « saute » au chargement.',
            '`loading="lazy"` diffère le chargement des images hors écran.',
            '`thead`, `tbody`, `th` et `td` structurent un tableau lisible.',
          ]),
          tip('Pour les vidéos et l’audio, ajoute toujours `controls` afin de laisser l’utilisateur piloter la lecture.'),
        ]),
      ],
      exercises: [
        ex(
          'La structure minimale',
          1,
          'Écris la structure complète d’une page HTML5 : doctype, langue française, encodage UTF-8, viewport, titre « Mon initiation » et un body.',
          `<!-- Complète la structure de la page -->`,
          `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mon initiation</title>
  </head>
  <body></body>
</html>`,
          ['code|<!doctype html', 'code|<html', 'code|lang="fr"', 'code|<head', 'code|<body', 'code|<title>mon initiation'],
          { hint: 'Le doctype est la toute première ligne. Le title vit dans le head.' },
        ),
        ex(
          'Titre et paragraphe',
          1,
          'Affiche un titre `h1` contenant « Bienvenue sur InitiaDev » suivi d’un paragraphe qui présente ton objectif.',
          `<h1>Bienvenue sur InitiaDev</h1>
<!-- Ajoute un paragraphe de présentation -->`,
          `<h1>Bienvenue sur InitiaDev</h1>
<p>J’apprends le HTML pas à pas pour créer mes propres pages web.</p>`,
          ['sel|h1', 'text|Bienvenue sur InitiaDev', 'sel|p', 'count|p|1'],
          { hint: 'Un paragraphe s’écrit avec la balise p.' },
        ),
        ex(
          'Hiérarchie des titres',
          1,
          'Crée un `h1` « Programme », un `h2` « Matin » et un `h3` « HTML ». Respecte l’ordre hiérarchique.',
          `<!-- Construis la hiérarchie -->`,
          `<h1>Programme</h1>
<h2>Matin</h2>
<h3>HTML</h3>`,
          ['sel|h1', 'sel|h2', 'sel|h3', 'text|Programme', 'text|Matin', 'text|HTML'],
          { hint: 'Les titres vont du plus important (h1) au moins important (h6).' },
        ),
        ex(
          'Liste non ordonnée',
          1,
          'Crée une liste `ul` avec trois ingrédients : farine, œufs et lait.',
          `<h2>Ingrédients</h2>
<!-- Ajoute la liste -->`,
          `<h2>Ingrédients</h2>
<ul>
  <li>Farine</li>
  <li>Œufs</li>
  <li>Lait</li>
</ul>`,
          ['sel|ul', 'count|li|3', 'text|Farine', 'text|Œufs', 'text|Lait'],
          { hint: 'Chaque élément de liste est un li placé dans le ul.' },
        ),
        ex(
          'Liste ordonnée',
          1,
          'Affiche les trois étapes d’une recette dans une liste numérotée (`ol`).',
          `<h2>Préparation</h2>
<!-- Ajoute une liste ordonnée -->`,
          `<h2>Préparation</h2>
<ol>
  <li>Mélanger la farine et les œufs.</li>
  <li>Ajouter le lait.</li>
  <li>Cuire 20 minutes.</li>
</ol>`,
          ['sel|ol', 'count|li|3', 'text|Mélanger', 'text|Cuire'],
          { hint: 'ol affiche une numérotation automatique.' },
        ),
        ex(
          'Un lien externe propre',
          1,
          'Crée un lien vers `https://developer.mozilla.org` avec le texte « Documentation MDN ». Il doit s’ouvrir dans un nouvel onglet et être sécurisé.',
          `<a href="https://developer.mozilla.org">Documentation MDN</a>`,
          `<a href="https://developer.mozilla.org" target="_blank" rel="noopener">
  Documentation MDN
</a>`,
          ['sel|a', 'attr|a|href', 'attrval|a|target|_blank', 'code|rel="noopener"', 'text|Documentation MDN'],
          { hint: 'target="_blank" ouvre un nouvel onglet, rel="noopener" le sécurise.' },
        ),
        ex(
          'Une image accessible',
          1,
          'Insère une image avec `src`, un `alt` descriptif, une largeur de 600 et une hauteur de 400.',
          `<h2>Mon paysage</h2>
<!-- Ajoute l'image -->`,
          `<h2>Mon paysage</h2>
<img src="https://picsum.photos/seed/montagne/600/400" alt="Un paysage de montagne au lever du soleil" width="600" height="400">`,
          ['sel|img', 'attr|img|src', 'attr|img|alt', 'attrval|img|width|600', 'attrval|img|height|400'],
          { hint: 'alt décrit l’image ; width et height évitent les décalages de mise en page.' },
        ),
        ex(
          'Commentaire et emphase',
          1,
          'Ajoute un commentaire HTML « section importante », puis un paragraphe contenant le mot « essentiel » en gras et « maintenant » en italique.',
          `<!-- Ajoute ton commentaire -->`,
          `<!-- section importante -->
<p>Il est <strong>essentiel</strong> de commencer <em>maintenant</em>.</p>`,
          ['code|<!-- section importante -->', 'sel|p', 'sel|strong', 'sel|em', 'text|essentiel', 'text|maintenant'],
          { hint: 'strong = importance, em = accent d’intonation.' },
        ),
        ex(
          'Citation et source',
          1,
          'Crée une citation avec `blockquote` et indique l’auteur dans un élément `cite`.',
          `<!-- Ajoute la citation -->`,
          `<blockquote>
  <p>La simplicité est la sophistication suprême.</p>
  <cite>Léonard de Vinci</cite>
</blockquote>`,
          ['sel|blockquote', 'sel|cite', 'text|La simplicité est la sophistication suprême', 'text|Léonard de Vinci'],
          { hint: 'Le blockquote contient la citation, le cite identifie l’auteur.' },
        ),
        ex(
          'Code inline et bloc de code',
          1,
          'Affiche la commande `npm install` dans un élément `code`, puis un bloc `pre` contenant `console.log("hello")`.',
          `<p>Commande : <!-- code inline --></p>
<!-- bloc pre -->`,
          `<p>Commande : <code>npm install</code></p>
<pre>console.log("hello")</pre>`,
          ['sel|code', 'sel|pre', 'text|npm install', 'text|console.log("hello")'],
          { hint: 'pre conserve les espaces et les retours à la ligne.' },
        ),
        ex(
          'Entités HTML',
          2,
          'Écris un paragraphe contenant le symbole ©, une esperluette & et le signe < en utilisant des entités HTML.',
          `<p>Ajoute les entités ici</p>`,
          `<p>&copy; 2026 &amp; InitiaDev &lt; HTML</p>`,
          ['code|&copy;', 'code|&amp;', 'code|&lt;', 'text|©'],
          { hint: 'Les entités commencent par & et finissent par ;.' },
        ),
        ex(
          'Liste imbriquée',
          2,
          'Crée une liste `ul` « Front-end » contenant une sous-liste avec HTML, CSS et JavaScript.',
          `<ul>
  <li>Front-end
    <!-- sous-liste -->
  </li>
</ul>`,
          `<ul>
  <li>Front-end
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
    </ul>
  </li>
</ul>`,
          ['sel|ul', 'count|ul|2', 'count|li|4', 'text|HTML', 'text|CSS', 'text|JavaScript'],
          { hint: 'Une sous-liste se place à l’intérieur du li parent.' },
        ),
        ex(
          'Tableau de notes',
          2,
          'Construis un tableau avec un en-tête « Matière » et « Note », puis deux lignes : HTML 18 et CSS 16.',
          `<!-- Construis le tableau -->`,
          `<table>
  <thead>
    <tr><th scope="col">Matière</th><th scope="col">Note</th></tr>
  </thead>
  <tbody>
    <tr><td>HTML</td><td>18</td></tr>
    <tr><td>CSS</td><td>16</td></tr>
  </tbody>
</table>`,
          ['sel|table', 'sel|thead', 'sel|tbody', 'count|th|2', 'count|td|4', 'text|Matière', 'text|18', 'text|16'],
          { hint: 'th pour les cellules d’en-tête, td pour les cellules de données.' },
        ),
        ex(
          'Ancre interne',
          2,
          'Crée une section avec `id="contact"` et un lien qui pointe vers cette ancre avec le texte « Aller au contact ».',
          `<a href="#">Aller au contact</a>
<!-- Ajoute la section cible -->`,
          `<a href="#contact">Aller au contact</a>

<section id="contact">
  <h2>Contact</h2>
  <p>Écris-nous à contact@initiadev.fr</p>
</section>`,
          ['attrval|a|href|#contact', 'attrval|section|id|contact', 'sel|section#contact', 'text|Aller au contact'],
          { hint: 'Le href commence par # suivi de l’id de la cible.' },
        ),
        ex(
          'Bouton utile',
          2,
          'Crée un bouton de type `button` avec la classe `btn` et le texte « Enregistrer ».',
          `<!-- Ajoute le bouton -->`,
          `<button type="button" class="btn">Enregistrer</button>`,
          ['sel|button', 'attrval|button|type|button', 'class|btn', 'text|Enregistrer'],
          { hint: 'Le type button évite de soumettre un formulaire par erreur.' },
        ),
        ex(
          'Iframe accessible',
          2,
          'Intègre une iframe vers `https://example.com` avec un titre descriptif « Site exemple ».',
          `<!-- Ajoute l'iframe -->`,
          `<iframe src="https://example.com" title="Site exemple" width="600" height="340" loading="lazy"></iframe>`,
          ['sel|iframe', 'attrval|iframe|src|https://example.com', 'attr|iframe|title', 'attr|iframe|loading'],
          { hint: 'L’attribut title est indispensable pour les technologies d’assistance.' },
        ),
        ex(
          'Vidéo avec contrôles',
          2,
          'Ajoute une vidéo avec `controls`, une largeur de 480 et un texte de secours « Votre navigateur ne supporte pas la vidéo ».',
          `<video src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"></video>`,
          `<video src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" controls width="480" poster="https://picsum.photos/seed/video/480/270">
  Votre navigateur ne supporte pas la vidéo.
</video>`,
          ['sel|video', 'attr|video|controls', 'attrval|video|width|480', 'text|Votre navigateur ne supporte pas la vidéo'],
          { hint: 'controls active la barre de lecture ; le texte entre les balises sert de fallback.' },
        ),
        ex(
          'Audio avec fallback',
          3,
          'Intègre un lecteur audio avec `controls`, une source externe et un message de secours.',
          `<!-- Ajoute le lecteur audio -->`,
          `<audio controls src="https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3">
  Votre navigateur ne supporte pas l’audio.
</audio>`,
          ['sel|audio', 'attr|audio|controls', 'attr|audio|src', 'text|Votre navigateur ne supporte pas l’audio'],
          { hint: 'Comme pour la vidéo, controls et un fallback sont recommandés.' },
        ),
        ex(
          'Détails dépliables',
          3,
          'Crée un bloc `details` avec le résumé « Voir la réponse » et un paragraphe « La réponse est 42. ».',
          `<!-- Crée le bloc dépliable -->`,
          `<details>
  <summary>Voir la réponse</summary>
  <p>La réponse est 42.</p>
</details>`,
          ['sel|details', 'sel|summary', 'text|Voir la réponse', 'text|La réponse est 42'],
          { hint: 'summary est le déclencheur visible, le reste est révélé au clic.' },
        ),
        ex(
          'Mini page complète',
          3,
          'Assemble une page complète : `h1` « InitiaDev », un `nav` avec deux liens, un `main` contenant un article et un `footer` avec © 2026.',
          `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><title>Défi final</title></head>
<body>
  <!-- Construis la page -->
</body>
</html>`,
          `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><title>Défi final</title></head>
<body>
  <header>
    <h1>InitiaDev</h1>
    <nav>
      <a href="#cours">Cours</a>
      <a href="#projets">Projets</a>
    </nav>
  </header>
  <main>
    <article>
      <h2>Apprendre en pratiquant</h2>
      <p>Chaque module contient des exercices corrigés.</p>
    </article>
  </main>
  <footer><p>© 2026 InitiaDev</p></footer>
</body>
</html>`,
          ['sel|header', 'sel|nav', 'count|nav a|2', 'sel|main', 'sel|article', 'sel|footer', 'text|InitiaDev', 'text|© 2026'],
          { hint: 'header, nav, main, article et footer donnent du sens à la page.' },
        ),
        ex(
          'Défi : carte de recette',
          3,
          'Crée une carte complète : un `article` avec un `h2` « Tarte aux pommes », une image avec alt, une liste de trois ingrédients et un lien « Voir la recette ».',
          `<article>
  <!-- Construis ta carte -->
</article>`,
          `<article class="recette">
  <img src="https://picsum.photos/seed/tarte/400/240" alt="Une tarte aux pommes dorée" width="400" height="240">
  <h2>Tarte aux pommes</h2>
  <ul>
    <li>Pommes</li>
    <li>Pâte brisée</li>
    <li>Sucre</li>
  </ul>
  <a href="#recette">Voir la recette</a>
</article>`,
          ['sel|article', 'sel|article h2', 'sel|article img', 'attr|article img|alt', 'count|article li|3', 'sel|article a', 'text|Tarte aux pommes'],
          { hint: 'Regroupe les éléments liés dans un même article.' },
        ),
      ],
      quiz: [
        q('Quelle balise affiche le titre le plus important ?', ['<h1>', '<title>', '<header>', '<h6>'], 0, 'h1 est le titre principal visible. title concerne l’onglet du navigateur.'),
        q('Où place-t-on le contenu visible d’une page ?', ['Dans <head>', 'Dans <body>', 'Dans <meta>', 'Dans <title>'], 1, 'Le body contient tout ce que l’utilisateur voit.'),
        q('Quel attribut décrit une image aux lecteurs d’écran ?', ['src', 'title', 'alt', 'href'], 2, 'alt fournit une alternative textuelle à l’image.'),
        q('Quelle balise crée une liste numérotée ?', ['<ul>', '<ol>', '<dl>', '<li>'], 1, 'ol = ordered list, la numérotation est automatique.'),
        q('Que signifie target="_blank" sur un lien ?', ['Ouvre dans la même page', 'Télécharge le fichier', 'Ouvre dans un nouvel onglet', 'Désactive le lien'], 2, 'C’est le comportement standard, à compléter avec rel="noopener".'),
        q('Quelle balise structure un en-tête de tableau ?', ['<td>', '<tr>', '<th>', '<thead>'], 2, 'th est une cellule d’en-tête ; thead regroupe la ligne d’en-tête.'),
      ],
    }),
    makeModule({
      id: 'html-formulaires',
      title: 'Formulaires & médias',
      level: 'Intermédiaire',
      duration: '3 h',
      icon: 'TextCursorInput',
      description:
        'Collecte des données proprement : labels, types de champs, validation native et intégration des médias riches.',
      objectives: [
        'Associer chaque champ à un label',
        'Choisir le bon type d’input',
        'Utiliser la validation HTML native',
        'Intégrer images, vidéos, audio et contenus interactifs',
      ],
      projectId: 'projet-formulaire-contact',
      lessons: [
        lesson('Un formulaire accessible', '20 min', [
          p('Un formulaire doit être utilisable au clavier et compréhensible par un lecteur d’écran. La règle d’or : chaque champ possède un label explicitement associé.'),
          code('html', `<form action="/inscription" method="post">
  <label for="email">Adresse e-mail</label>
  <input id="email" name="email" type="email" autocomplete="email" required>

  <label for="password">Mot de passe</label>
  <input id="password" name="password" type="password" minlength="8" required>

  <button type="submit">Créer mon compte</button>
</form>`, 'Inscription minimale'),
          list([
            '`for` du label = `id` de l’input.',
            '`name` est la clé envoyée au serveur.',
            '`autocomplete` aide les navigateurs et gestionnaires de mots de passe.',
            '`required` et `minlength` activent la validation native.',
          ]),
          warn('Un placeholder ne remplace jamais un label : il disparaît à la saisie et n’est pas toujours lu correctement.'),
        ]),
        lesson('Choisir le bon champ', '24 min', [
          p('Le type d’input change le clavier mobile, la validation et l’apparence. Utilise le type le plus précis possible.'),
          code('html', `<label for="date">Date de naissance</label>
<input id="date" name="date" type="date">

<label for="niveau">Niveau</label>
<select id="niveau" name="niveau">
  <option value="debutant">Débutant</option>
  <option value="avance">Avancé</option>
</select>

<label for="bio">Bio</label>
<textarea id="bio" name="bio" rows="4" maxlength="280"></textarea>

<label><input type="checkbox" name="cgv"> J’accepte les conditions</label>`, 'Champs variés'),
          list([
            '`email`, `url`, `tel`, `number`, `date`, `color` : validation adaptée.',
            '`select` pour un choix fermé, `datalist` pour une suggestion libre.',
            '`checkbox` pour plusieurs choix, `radio` pour un choix unique.',
          ]),
          tip('Regroupe des champs liés dans un `fieldset` avec une `legend` : le groupe devient compréhensible.'),
        ]),
        lesson('Médias et contenus riches', '18 min', [
          p('HTML intègre nativement images, vidéos, audio, iframes et contenus dépliables. Pense toujours à l’accessibilité et à la performance.'),
          code('html', `<figure>
  <img src="schema.png" alt="Schéma du cycle de l’eau" loading="lazy">
  <figcaption>Le cycle de l’eau expliqué simplement.</figcaption>
</figure>

<video controls width="480" poster="cover.jpg">
  <source src="demo.mp4" type="video/mp4">
  Votre navigateur ne supporte pas la vidéo.
</video>`, 'Figure et vidéo'),
          tip('Pour une iframe, renseigne `title`, `loading="lazy"` et une URL en HTTPS.'),
          demo(
            `<details>
  <summary>Comment fonctionne le CSS ?</summary>
  <p>Le CSS décrit la présentation du HTML : couleurs, espacements, disposition.</p>
</details>
<label for="demo-email">E-mail</label>
<input id="demo-email" type="email" placeholder="toi@exemple.fr">`,
            `summary { cursor: pointer; font-weight: 700; color: #0f766e; }
input { padding: 8px 10px; margin-top: 6px; border: 1px solid #cbd5e1; border-radius: 8px; }`,
            '',
            'Interactions natives',
          ),
        ]),
      ],
      exercises: [
        ex(
          'Formulaire de contact',
          1,
          'Crée un formulaire `post` vers `/contact` contenant un input email et un bouton de soumission.',
          `<form>
  <!-- Ajoute les champs -->
</form>`,
          `<form action="/contact" method="post">
  <label for="email">E-mail</label>
  <input id="email" name="email" type="email" required>
  <button type="submit">Envoyer</button>
</form>`,
          ['sel|form', 'attrval|form|action|/contact', 'attrval|form|method|post', 'attrval|input|type|email', 'sel|button[type="submit"]', 'text|Envoyer'],
          { hint: 'action indique la destination, method la façon d’envoyer.' },
        ),
        ex(
          'Label correctement associé',
          1,
          'Associe un label « Prénom » à un champ texte dont l’id est `prenom`.',
          `<label>Prénom</label>
<input type="text">`,
          `<label for="prenom">Prénom</label>
<input id="prenom" name="prenom" type="text">`,
          ['attrval|label|for|prenom', 'attrval|input|id|prenom', 'attr|input|name'],
          { hint: 'for du label doit être identique à l’id de l’input.' },
        ),
        ex(
          'Champ email obligatoire',
          1,
          'Ajoute un champ email avec `required`, un placeholder et `autocomplete="email"`.',
          `<label for="mail">E-mail</label>
<input id="mail" type="text">`,
          `<label for="mail">E-mail</label>
<input id="mail" name="mail" type="email" required placeholder="toi@exemple.fr" autocomplete="email">`,
          ['attrval|input|type|email', 'attr|input|required', 'attr|input|placeholder', 'attrval|input|autocomplete|email'],
          { hint: 'Le type email déclenche une validation de format.' },
        ),
        ex(
          'Mot de passe robuste',
          1,
          'Crée un champ mot de passe avec un minimum de 8 caractères et une largeur de 24 caractères.',
          `<!-- Ajoute le champ -->`,
          `<label for="mdp">Mot de passe</label>
<input id="mdp" name="mdp" type="password" minlength="8" size="24" required>`,
          ['attrval|input|type|password', 'attrval|input|minlength|8', 'attrval|input|size|24', 'attr|input|required'],
          { hint: 'minlength contrôle la longueur minimale côté navigateur.' },
        ),
        ex(
          'Case à cocher',
          1,
          'Ajoute une case à cocher `newsletter` et un label cliquable « Recevoir la newsletter ».',
          `<!-- Ajoute la case -->`,
          `<label>
  <input type="checkbox" name="newsletter" value="oui">
  Recevoir la newsletter
</label>`,
          ['attrval|input|type|checkbox', 'attrval|input|name|newsletter', 'sel|label input[type="checkbox"]', 'text|Recevoir la newsletter'],
          { hint: 'Placer l’input dans le label rend toute la zone cliquable.' },
        ),
        ex(
          'Groupe de radios',
          1,
          'Propose deux choix « Débutant » et « Expert » avec des boutons radio partageant le nom `niveau`.',
          `<fieldset>
  <legend>Niveau</legend>
  <!-- Ajoute les radios -->
</fieldset>`,
          `<fieldset>
  <legend>Niveau</legend>
  <label><input type="radio" name="niveau" value="debutant"> Débutant</label>
  <label><input type="radio" name="niveau" value="expert"> Expert</label>
</fieldset>`,
          ['count|input[type="radio"]|2', 'count|input[name="niveau"]|2', 'text|Débutant', 'text|Expert', 'sel|fieldset', 'sel|legend'],
          { hint: 'Le même name crée un groupe où un seul choix est possible.' },
        ),
        ex(
          'Menu déroulant',
          1,
          'Crée un select `pays` avec une option vide « Choisir » et deux pays.',
          `<label for="pays">Pays</label>
<select id="pays" name="pays"></select>`,
          `<label for="pays">Pays</label>
<select id="pays" name="pays">
  <option value="">Choisir</option>
  <option value="fr">France</option>
  <option value="ma">Maroc</option>
</select>`,
          ['sel|select', 'count|option|3', 'text|Choisir', 'text|France', 'text|Maroc'],
          { hint: 'La première option peut avoir une value vide.' },
        ),
        ex(
          'Zone de texte',
          1,
          'Ajoute un textarea `message` de 5 lignes limité à 280 caractères.',
          `<label for="message">Message</label>
<textarea id="message" name="message"></textarea>`,
          `<label for="message">Message</label>
<textarea id="message" name="message" rows="5" maxlength="280" placeholder="Votre message…"></textarea>`,
          ['sel|textarea', 'attrval|textarea|rows|5', 'attrval|textarea|maxlength|280', 'attr|textarea|placeholder'],
          { hint: 'rows définit la hauteur visible, maxlength la longueur maximale.' },
        ),
        ex(
          'Fieldset et legend',
          2,
          'Regroupe une adresse dans un `fieldset` avec la légende « Adresse de livraison ». Ajoute au moins deux champs.',
          `<form>
  <!-- Groupe d'adresse -->
</form>`,
          `<form>
  <fieldset>
    <legend>Adresse de livraison</legend>
    <label for="rue">Rue</label>
    <input id="rue" name="rue" type="text">
    <label for="ville">Ville</label>
    <input id="ville" name="ville" type="text">
  </fieldset>
</form>`,
          ['sel|fieldset', 'sel|legend', 'text|Adresse de livraison', 'count|input|2'],
          { hint: 'fieldset regroupe, legend nomme le groupe.' },
        ),
        ex(
          'Datalist de suggestions',
          2,
          'Crée un champ `ville` relié à une `datalist` proposant Paris, Lyon et Marseille.',
          `<label for="ville">Ville</label>
<input id="ville" list="villes">
<!-- Ajoute la datalist -->`,
          `<label for="ville">Ville</label>
<input id="ville" name="ville" list="villes">
<datalist id="villes">
  <option value="Paris"></option>
  <option value="Lyon"></option>
  <option value="Marseille"></option>
</datalist>`,
          ['sel|datalist', 'attrval|input|list|villes', 'count|datalist option|3', 'count|option[value="Paris"]|1', 'count|option[value="Lyon"]|1', 'count|option[value="Marseille"]|1'],
          { hint: 'list contient l’id de la datalist à utiliser.' },
        ),
        ex(
          'Curseur et output',
          2,
          'Crée un range de 0 à 100 (valeur 50) et un output affichant « 50 ».',
          `<label for="volume">Volume</label>
<input id="volume" type="range">
<output>50</output>`,
          `<label for="volume">Volume : <output id="valeur">50</output></label>
<input id="volume" name="volume" type="range" min="0" max="100" value="50">`,
          ['attrval|input|type|range', 'attrval|input|min|0', 'attrval|input|max|100', 'attrval|input|value|50', 'sel|output', 'text|50'],
          { hint: 'min, max et value définissent la plage et la position initiale.' },
        ),
        ex(
          'Date et heure',
          2,
          'Ajoute un champ date `date-rdv` et un champ heure `heure-rdv`.',
          `<label for="date-rdv">Date</label>
<input id="date-rdv" type="date">
<label for="heure-rdv">Heure</label>
<input id="heure-rdv" type="time">`,
          `<label for="date-rdv">Date</label>
<input id="date-rdv" name="date-rdv" type="date" min="2026-01-01">
<label for="heure-rdv">Heure</label>
<input id="heure-rdv" name="heure-rdv" type="time" min="09:00" max="18:00">`,
          ['count|input[type="date"]|1', 'count|input[type="time"]|1', 'attr|input#date-rdv|name', 'attr|input#heure-rdv|name'],
          { hint: 'Les types date et time ouvrent les sélecteurs natifs.' },
        ),
        ex(
          'Téléversement de fichier',
          2,
          'Crée un champ fichier acceptant uniquement les images PNG et JPEG.',
          `<label for="photo">Photo</label>
<input id="photo" type="file">`,
          `<label for="photo">Photo</label>
<input id="photo" name="photo" type="file" accept="image/png, image/jpeg">`,
          ['attrval|input|type|file', 'attr|input|accept', 'code|image/png', 'code|image/jpeg'],
          { hint: 'accept="image/*" accepte toutes les images.' },
        ),
        ex(
          'Nombre borné',
          2,
          'Crée un champ nombre `age` entre 16 et 99, par pas de 1, obligatoire.',
          `<!-- Ajoute le champ -->`,
          `<label for="age">Âge</label>
<input id="age" name="age" type="number" min="16" max="99" step="1" required>`,
          ['attrval|input|type|number', 'attrval|input|min|16', 'attrval|input|max|99', 'attrval|input|step|1', 'attr|input|required'],
          { hint: 'Le navigateur vérifie les bornes avant l’envoi.' },
        ),
        ex(
          'Motif de validation',
          2,
          'Crée un champ code postal avec un pattern acceptant exactement 5 chiffres.',
          `<label for="cp">Code postal</label>
<input id="cp" type="text">`,
          `<label for="cp">Code postal</label>
<input id="cp" name="cp" type="text" inputmode="numeric" pattern="[0-9]{5}" title="5 chiffres" required>`,
          ['attr|input|pattern', 'code|[0-9]{5}', 'attrval|input|inputmode|numeric', 'attr|input|title'],
          { hint: 'pattern utilise une expression régulière ; title explique le format attendu.' },
        ),
        ex(
          'Figure et légende',
          2,
          'Crée une `figure` avec une image (alt rempli) et une `figcaption` descriptive.',
          `<!-- Ajoute la figure -->`,
          `<figure>
  <img src="https://picsum.photos/seed/figure/480/280" alt="Un bureau en bois avec un ordinateur portable" width="480" height="280" loading="lazy">
  <figcaption>Mon espace de travail pour coder.</figcaption>
</figure>`,
          ['sel|figure', 'sel|figcaption', 'attr|img|alt', 'attr|img|loading', 'text|Mon espace de travail'],
          { hint: 'figcaption doit être le premier ou le dernier enfant de figure.' },
        ),
        ex(
          'Image responsive avec picture',
          3,
          'Utilise `picture` avec une source mobile `(max-width: 600px)` et une image de secours.',
          `<!-- Ajoute le picture -->`,
          `<picture>
  <source media="(max-width: 600px)" srcset="https://picsum.photos/seed/mobile/480/320">
  <img src="https://picsum.photos/seed/desktop/960/480" alt="Un paysage de montagne" width="960" height="480">
</picture>`,
          ['sel|picture', 'sel|picture source', 'attr|source|media', 'code|max-width: 600px', 'sel|picture img', 'attr|img|alt'],
          { hint: 'Le navigateur choisit la première source correspondante.' },
        ),
        ex(
          'Vidéo multi-sources',
          3,
          'Crée une vidéo avec contrôles, deux sources (mp4 et webm) et un poster.',
          `<!-- Ajoute la vidéo -->`,
          `<video controls width="560" poster="https://picsum.photos/seed/poster/560/315">
  <source src="demo.mp4" type="video/mp4">
  <source src="demo.webm" type="video/webm">
  Votre navigateur ne supporte pas la vidéo.
</video>`,
          ['sel|video', 'count|source|2', 'attr|video|controls', 'attr|video|poster', 'attrval|source|type|video/mp4', 'count|source[type="video/webm"]|1'],
          { hint: 'Le navigateur teste les sources dans l’ordre.' },
        ),
        ex(
          'Iframe et fallback',
          3,
          'Intègre une iframe vers `https://example.com` avec un titre et un lien de secours pour les navigateurs qui la bloquent.',
          `<iframe src="https://example.com"></iframe>`,
          `<iframe src="https://example.com" title="Site de démonstration" width="100%" height="320" loading="lazy">
  <p>Votre navigateur ne supporte pas les iframes. <a href="https://example.com">Ouvrir le site</a></p>
</iframe>`,
          ['attr|iframe|title', 'attr|iframe|loading', 'attrval|iframe|width|100%', 'code|https://example.com', 'sel|iframe'],
          { hint: 'Le contenu entre les balises iframe est un fallback.' },
        ),
        ex(
          'Formulaire d’enquête complet',
          3,
          'Construis une enquête : nom (texte requis), satisfaction (range 1-5), commentaire (textarea), case CGU et bouton envoyer.',
          `<form action="/enquete" method="post">
  <!-- Complète l'enquête -->
</form>`,
          `<form action="/enquete" method="post">
  <label for="nom">Nom</label>
  <input id="nom" name="nom" type="text" required>

  <label for="satisfaction">Satisfaction (1 à 5)</label>
  <input id="satisfaction" name="satisfaction" type="range" min="1" max="5" value="3">

  <label for="commentaire">Commentaire</label>
  <textarea id="commentaire" name="commentaire" rows="4"></textarea>

  <label><input type="checkbox" name="cgu" required> J’accepte le traitement de mes réponses</label>

  <button type="submit">Envoyer</button>
</form>`,
          ['sel|form', 'count|label|4', 'attrval|input#nom|type|text', 'attr|input#nom|required', 'attrval|input[type="range"]|max|5', 'attrval|textarea|rows|4', 'sel|input[type="checkbox"]', 'sel|button[type="submit"]'],
          { hint: 'Chaque champ doit avoir un label, même les cases à cocher.' },
        ),
        ex(
          'Défi : inscription en 3 groupes',
          4,
          'Crée un formulaire d’inscription avec trois fieldsets : Identité (prénom, nom), Compte (email, mot de passe), Préférences (select langue, checkbox newsletter).',
          `<form action="/inscription" method="post">
  <!-- Trois groupes -->
</form>`,
          `<form action="/inscription" method="post">
  <fieldset>
    <legend>Identité</legend>
    <label for="prenom">Prénom</label>
    <input id="prenom" name="prenom" type="text" required>
    <label for="nom">Nom</label>
    <input id="nom" name="nom" type="text" required>
  </fieldset>

  <fieldset>
    <legend>Compte</legend>
    <label for="email">E-mail</label>
    <input id="email" name="email" type="email" required>
    <label for="mdp">Mot de passe</label>
    <input id="mdp" name="mdp" type="password" minlength="8" required>
  </fieldset>

  <fieldset>
    <legend>Préférences</legend>
    <label for="langue">Langue</label>
    <select id="langue" name="langue">
      <option value="fr">Français</option>
      <option value="en">English</option>
    </select>
    <label><input type="checkbox" name="newsletter"> Recevoir la newsletter</label>
  </fieldset>

  <button type="submit">S’inscrire</button>
</form>`,
          ['count|fieldset|3', 'count|legend|3', 'count|label|6', 'attrval|input[type="email"]|type|email', 'attrval|input[type="password"]|minlength|8', 'sel|select', 'sel|input[type="checkbox"]', 'sel|button'],
          { hint: 'Un fieldset par thème, une legend par fieldset.' },
        ),
      ],
      quiz: [
        q('Quel attribut relie un label à un input ?', ['name', 'for', 'id', 'action'], 1, 'for du label doit correspondre à l’id du champ.'),
        q('Quel type d’input valide automatiquement une adresse e-mail ?', ['text', 'email', 'mail', 'string'], 1, 'type="email" active la validation native.'),
        q('Quel type permet un choix unique dans un groupe ?', ['checkbox', 'radio', 'select', 'range'], 1, 'Les radios du même name forment un groupe à choix unique.'),
        q('Quelle balise regroupe des champs apparentés ?', ['<div>', '<fieldset>', '<section>', '<form>'], 1, 'fieldset + legend décrivent un groupe de champs.'),
        q('Comment limiter un textarea à 280 caractères ?', ['maxlength="280"', 'max="280"', 'limit="280"', 'rows="280"'], 0, 'maxlength est l’attribut standard.'),
        q('À quoi sert l’attribut accept sur un input file ?', ['À limiter la taille', 'À filtrer les types de fichiers', 'À créer un dossier', 'À compresser le fichier'], 1, 'accept indique les types MIME autorisés.'),
      ],
    }),
    makeModule({
      id: 'html-semantique',
      title: 'Sémantique, SEO & accessibilité',
      level: 'Expert',
      duration: '3 h',
      icon: 'Accessibility',
      description:
        'Va au-delà du visuel : structure sémantique, navigation au clavier, ARIA, référencement et données structurées.',
      objectives: [
        'Choisir les balises sémantiques adaptées',
        'Rendre une interface utilisable au clavier',
        'Écrire des métadonnées SEO efficaces',
        'Utiliser ARIA sans en abuser',
      ],
      projectId: 'projet-portfolio',
      lessons: [
        lesson('La sémantique avant tout', '22 min', [
          p('Les balises sémantiques décrivent le rôle du contenu. Elles aident les lecteurs d’écran, les moteurs de recherche et les développeurs qui reprennent le projet.'),
          code('html', `<header>
  <a href="#main" class="skip-link">Aller au contenu</a>
  <nav aria-label="Navigation principale">…</nav>
</header>
<main id="main">
  <article>
    <h1>Mon article</h1>
    <section aria-labelledby="intro">
      <h2 id="intro">Introduction</h2>
      <p>…</p>
    </section>
  </article>
  <aside aria-label="À propos">…</aside>
</main>
<footer>…</footer>`, 'Les points de repère d’une page'),
          list([
            '`header`, `nav`, `main`, `footer` : zones de la page.',
            '`article` : contenu autonome (post, carte produit).',
            '`section` : regroupement thématique avec un titre.',
            '`aside` : contenu complémentaire.',
          ]),
          tip('Un lien d’évitement (« skip link ») permet d’aller directement au contenu au clavier.'),
        ]),
        lesson('ARIA : le minimum utile', '24 min', [
          p('ARIA complète le HTML quand il manque une information. La première règle d’ARIA : ne pas utiliser ARIA si une balise native suffit.'),
          code('html', `<button aria-label="Fermer la fenêtre" aria-expanded="false" aria-controls="panneau">
  <svg aria-hidden="true">…</svg>
</button>

<div id="panneau" hidden>…</div>

<img src="deco.svg" alt="">
<img src="graphique.png" alt="Ventes en hausse de 20 % au premier trimestre">`, 'ARIA ciblé'),
          list([
            '`aria-label` nomme un contrôle sans texte visible.',
            '`aria-expanded` indique l’état ouvert/fermé.',
            '`aria-controls` relie un contrôle à la zone qu’il pilote.',
            '`aria-hidden="true"` masque les éléments décoratifs aux lecteurs d’écran.',
          ]),
          warn('Ne mets jamais `aria-hidden="true"` sur un élément focusable : cela crée un piège au clavier.'),
        ]),
        lesson('SEO technique et données structurées', '20 min', [
          p('Le SEO commence par une page rapide, structurée et descriptive. Les balises meta et les données structurées aident les moteurs à comprendre le contenu.'),
          code('html', `<head>
  <title>InitiaDev — Apprendre le développement web</title>
  <meta name="description" content="Cours, exercices corrigés et projets pour maîtriser HTML, CSS, JavaScript, Bootstrap et Tailwind.">
  <link rel="canonical" href="https://initiadev.vercel.app/">
  <meta property="og:title" content="InitiaDev">
  <meta property="og:description" content="Deviens développeur web, pas à pas.">
  <meta property="og:image" content="https://initiadev.vercel.app/og.png">
</head>`, 'Métadonnées essentielles'),
          p('Les données structurées JSON-LD décrivent le contenu pour les moteurs de recherche : article, produit, cours, FAQ, etc.'),
          code('html', `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Initiation au développement web",
  "description": "HTML, CSS, JavaScript, Bootstrap et Tailwind.",
  "provider": { "@type": "Organization", "name": "InitiaDev" }
}
</script>`, 'JSON-LD minimal'),
        ]),
      ],
      exercises: [
        ex(
          'Points de repère',
          2,
          'Structure une page avec `header`, `nav`, `main`, `article` et `footer`. Ajoute un `h1` dans l’article.',
          `<body>
  <!-- Structure la page -->
</body>`,
          `<header>
  <nav aria-label="Navigation principale"><a href="#main">Accueil</a></nav>
</header>
<main id="main">
  <article>
    <h1>Mon article</h1>
    <p>Un contenu autonome et réutilisable.</p>
  </article>
</main>
<footer><p>© 2026 InitiaDev</p></footer>`,
          ['sel|header', 'sel|nav', 'sel|main', 'sel|article', 'sel|footer', 'sel|article h1', 'text|Mon article'],
          { hint: 'Chaque zone sémantique correspond à un rôle dans la page.' },
        ),
        ex(
          'Navigation nommée',
          2,
          'Crée un `nav` avec l’attribut `aria-label="Navigation principale"` et deux liens.',
          `<!-- Ajoute la navigation -->`,
          `<nav aria-label="Navigation principale">
  <a href="#cours">Cours</a>
  <a href="#projets">Projets</a>
</nav>`,
          ['sel|nav', 'attrval|nav|aria-label|Navigation principale', 'count|nav a|2'],
          { hint: 'Quand plusieurs nav coexistent, nomme-les.' },
        ),
        ex(
          'Lien d’évitement',
          2,
          'Ajoute un lien « Aller au contenu » pointant vers `#main` et un `main` avec cet id.',
          `<body>
  <!-- Ajoute le skip link et le main -->
</body>`,
          `<body>
  <a href="#main" class="skip-link">Aller au contenu</a>
  <main id="main">
    <h1>Contenu principal</h1>
  </main>
</body>`,
          ['attrval|a|href|#main', 'text|Aller au contenu', 'attrval|main|id|main', 'class|skip-link'],
          { hint: 'Le skip link est le premier élément focusable de la page.' },
        ),
        ex(
          'Article et aside',
          2,
          'Crée un `article` avec un `h2` et un `aside` complémentaire avec un `h3`.',
          `<!-- Ajoute les deux zones -->`,
          `<article>
  <h2>Guide du débutant</h2>
  <p>Les bases pour démarrer.</p>
</article>
<aside aria-label="À propos de l’auteur">
  <h3>À propos</h3>
  <p>Développeur web depuis 10 ans.</p>
</aside>`,
          ['sel|article', 'sel|aside', 'sel|article h2', 'sel|aside h3', 'attr|aside|aria-label'],
          { hint: 'aside = contenu complémentaire, article = contenu autonome.' },
        ),
        ex(
          'Meta description',
          2,
          'Ajoute une meta description de 120 à 160 caractères et un title unique.',
          `<head>
  <title>Mon site</title>
</head>`,
          `<head>
  <meta charset="UTF-8">
  <title>InitiaDev — Apprendre HTML, CSS et JavaScript</title>
  <meta name="description" content="Des cours clairs, 313 exercices corrigés et 30 projets pour maîtriser le développement web de zéro à expert.">
</head>`,
          ['sel|meta[name="description"]', 'attr|meta[name="description"]|content', 'sel|title', 'text|InitiaDev'],
          { hint: 'La description résume la page, sans bourrage de mots-clés.' },
        ),
        ex(
          'Open Graph',
          2,
          'Ajoute les balises Open Graph `og:title`, `og:description` et `og:image`.',
          `<head>
  <!-- Réseaux sociaux -->
</head>`,
          `<head>
  <meta property="og:title" content="InitiaDev">
  <meta property="og:description" content="Apprends le développement web en pratiquant.">
  <meta property="og:image" content="https://initiadev.vercel.app/og.png">
</head>`,
          ['sel|meta[property="og:title"]', 'sel|meta[property="og:description"]', 'sel|meta[property="og:image"]', 'attr|meta[property="og:image"]|content'],
          { hint: 'Open Graph contrôle l’aperçu lors du partage sur les réseaux.' },
        ),
        ex(
          'URL canonique',
          2,
          'Déclare l’URL canonique `https://initiadev.vercel.app/` dans le head.',
          `<head>
  <!-- URL canonique -->
</head>`,
          `<head>
  <link rel="canonical" href="https://initiadev.vercel.app/">
</head>`,
          ['sel|link[rel="canonical"]', 'attrval|link|rel|canonical', 'attrval|link|href|https://initiadev.vercel.app/'],
          { hint: 'La canonical évite le contenu dupliqué.' },
        ),
        ex(
          'Un seul h1',
          2,
          'Écris une page avec un seul `h1`, deux `h2` et aucun `h3` avant les `h2`.',
          `<h1>Page</h1>
<h2>Section 1</h2>
<!-- Continue -->`,
          `<h1>Page</h1>
<h2>Section 1</h2>
<p>Contenu.</p>
<h2>Section 2</h2>
<p>Contenu.</p>`,
          ['count|h1|1', 'count|h2|2', 'code|<h1', 'code|</h1>'],
          { hint: 'Un seul h1 par page est une bonne pratique, pas une obligation absolue.' },
        ),
        ex(
          'Image décorative',
          3,
          'Ajoute une image décorative avec `alt=""` et une image informative avec un alt descriptif.',
          `<!-- Deux images -->`,
          `<img src="deco.svg" alt="" width="32" height="32">
<img src="https://picsum.photos/seed/equipe/480/280" alt="L’équipe InitiaDev réunie autour d’un tableau blanc" width="480" height="280">`,
          ['count|img|2', 'attrval|img|alt|', 'count|img[alt]:not([alt=""])|1'],
          { hint: 'alt="" indique une image purement décorative.', solutionNote: 'Le vérificateur teste la présence d’au moins une image avec un alt non vide.' },
        ),
        ex(
          'Bouton icône accessible',
          3,
          'Crée un bouton avec une icône SVG `aria-hidden="true"` et un `aria-label`.',
          `<!-- Bouton icône -->`,
          `<button type="button" aria-label="Fermer la fenêtre">
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
    <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="2"/>
  </svg>
</button>`,
          ['sel|button', 'attr|button|aria-label', 'sel|button svg', 'attrval|button svg|aria-hidden|true'],
          { hint: 'Le SVG décoratif est masqué ; le bouton porte le nom accessible.' },
        ),
        ex(
          'Accordéon accessible',
          3,
          'Crée un bouton avec `aria-expanded="false"`, `aria-controls="contenu"` et une zone `div id="contenu" hidden`.',
          `<!-- Accordéon -->`,
          `<button type="button" aria-expanded="false" aria-controls="contenu">
  Afficher les détails
</button>
<div id="contenu" hidden>
  <p>Contenu masqué au départ.</p>
</div>`,
          ['attrval|button|aria-expanded|false', 'attrval|button|aria-controls|contenu', 'attrval|div|id|contenu', 'attr|div|hidden', 'text|Afficher les détails'],
          { hint: 'Le JavaScript fera passer aria-expanded à true et retirera hidden.' },
        ),
        ex(
          'Tableau accessible',
          3,
          'Crée un tableau avec `caption`, une ligne d’en-tête et des `th scope="col"`.',
          `<!-- Tableau accessible -->`,
          `<table>
  <caption>Résultats du trimestre</caption>
  <thead>
    <tr><th scope="col">Mois</th><th scope="col">Ventes</th></tr>
  </thead>
  <tbody>
    <tr><td>Janvier</td><td>12 000 €</td></tr>
  </tbody>
</table>`,
          ['sel|caption', 'text|Résultats du trimestre', 'count|th|2', 'attrval|th|scope|col', 'sel|tbody'],
          { hint: 'caption décrit le tableau, scope relie les en-têtes aux cellules.' },
        ),
        ex(
          'Date lisible par les machines',
          3,
          'Affiche « 5 décembre 2026 » dans un élément `time` avec l’attribut `datetime="2026-12-05"`.',
          `<!-- Ajoute la date -->`,
          `<p>Prochaine session : <time datetime="2026-12-05">5 décembre 2026</time></p>`,
          ['sel|time', 'attrval|time|datetime|2026-12-05', 'text|5 décembre 2026'],
          { hint: 'datetime fournit un format ISO compris par les machines.' },
        ),
        ex(
          'Adresse sémantique',
          3,
          'Crée un bloc `address` contenant le nom de l’entreprise et un lien email.',
          `<!-- Ajoute l'adresse -->`,
          `<address>
  <strong>InitiaDev</strong><br>
  12 rue du Code, 75000 Paris<br>
  <a href="mailto:contact@initiadev.fr">contact@initiadev.fr</a>
</address>`,
          ['sel|address', 'sel|address strong', 'sel|address a[href^="mailto:"]', 'text|InitiaDev', 'text|Paris'],
          { hint: 'address contient les coordonnées de l’auteur ou de l’organisation.' },
        ),
        ex(
          'Boîte de dialogue',
          4,
          'Crée un `dialog` avec un titre, un paragraphe et un bouton de fermeture.',
          `<!-- Ajoute le dialog -->`,
          `<dialog id="confirmation" aria-labelledby="titre-dialog">
  <h2 id="titre-dialog">Confirmer la suppression</h2>
  <p>Cette action est définitive.</p>
  <button type="button">Annuler</button>
</dialog>`,
          ['sel|dialog', 'attrval|dialog|aria-labelledby|titre-dialog', 'sel|dialog h2', 'sel|dialog button', 'text|Confirmer la suppression'],
          { hint: 'aria-labelledby relie le dialogue à son titre.' },
        ),
        ex(
          'Template réutilisable',
          4,
          'Crée un `template` contenant une carte avec un `h3`, un `p` et un bouton.',
          `<!-- Ajoute le template -->`,
          `<template id="carte-modele">
  <article class="carte">
    <h3>Titre de la carte</h3>
    <p>Description de la carte.</p>
    <button type="button">Action</button>
  </article>
</template>`,
          ['sel|template', 'attrval|template|id|carte-modele', 'code|<h3>', 'code|<p>', 'code|<button'],
          { hint: 'Le contenu de template reste inerte jusqu’à son clonage en JavaScript.' },
        ),
        ex(
          'Progression accessible',
          4,
          'Ajoute une barre `progress` à 75 % et un `meter` de 0 à 100 avec la valeur 60.',
          `<!-- Ajoute les indicateurs -->`,
          `<label for="progression">Progression</label>
<progress id="progression" max="100" value="75">75 %</progress>

<label for="stockage">Stockage</label>
<meter id="stockage" min="0" max="100" value="60">60 %</meter>`,
          ['sel|progress', 'attrval|progress|max|100', 'attrval|progress|value|75', 'sel|meter', 'attrval|meter|value|60', 'count|label|2'],
          { hint: 'progress mesure une avancée, meter une valeur dans une plage.' },
        ),
        ex(
          'Formulaire décrit',
          4,
          'Crée un champ avec `aria-describedby` pointant vers un paragraphe d’aide.',
          `<!-- Champ et aide -->`,
          `<label for="pseudo">Pseudo</label>
<input id="pseudo" name="pseudo" type="text" aria-describedby="aide-pseudo">
<p id="aide-pseudo">3 à 20 caractères, lettres et chiffres uniquement.</p>`,
          ['attrval|input|aria-describedby|aide-pseudo', 'attrval|p|id|aide-pseudo', 'text|3 à 20 caractères'],
          { hint: 'aria-describedby relie le champ à une aide lue après le label.' },
        ),
        ex(
          'Iframe avec titre',
          4,
          'Intègre une iframe vers `https://example.com` avec un titre, `loading="lazy"` et une bordure supprimée.',
          `<!-- Iframe accessible -->`,
          `<iframe src="https://example.com" title="Documentation de démonstration" loading="lazy" width="100%" height="320" style="border:0"></iframe>`,
          ['sel|iframe', 'attr|iframe|title', 'attrval|iframe|loading|lazy', 'code|style="border:0"', 'attrval|iframe|width|100%'],
          { hint: 'Un iframe sans title est une barrière pour les lecteurs d’écran.' },
        ),
        ex(
          'JSON-LD de cours',
          4,
          'Ajoute un script JSON-LD de type `Course` avec un nom et un fournisseur.',
          `<!-- Données structurées -->`,
          `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Initiation au développement web",
  "description": "Cours HTML, CSS, JavaScript, Bootstrap et Tailwind.",
  "provider": { "@type": "Organization", "name": "InitiaDev" }
}
</script>`,
          ['sel|script[type="application/ld+json"]', 'code|"@type": "course"', 'code|"name": "initiation au développement web"', 'code|"provider"'],
          { hint: 'Le JSON-LD se place dans le body ou le head.' },
        ),
        ex(
          'Défi : page article complète',
          5,
          'Construis une page article accessible : skip link, header, nav nommée, main, article avec h1 et time, aside, footer, meta description et JSON-LD Article.',
          `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><title>Article</title></head>
<body>
  <!-- Construis la page complète -->
</body>
</html>`,
          `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>InitiaDev — Article</title>
  <meta name="description" content="Un article complet et accessible sur les bonnes pratiques HTML.">
  <script type="application/ld+json">
  {"@context":"https://schema.org","@type":"Article","headline":"Bonnes pratiques HTML"}
  </script>
</head>
<body>
  <a href="#main" class="skip-link">Aller au contenu</a>
  <header>
    <nav aria-label="Navigation principale"><a href="/">Accueil</a></nav>
  </header>
  <main id="main">
    <article>
      <h1>Bonnes pratiques HTML</h1>
      <p>Publié le <time datetime="2026-12-05">5 décembre 2026</time>.</p>
      <section aria-labelledby="s1">
        <h2 id="s1">Structurer</h2>
        <p>Utilise des balises sémantiques.</p>
      </section>
    </article>
    <aside aria-label="À propos"><p>InitiaDev forme les développeurs.</p></aside>
  </main>
  <footer><p>© 2026 InitiaDev</p></footer>
</body>
</html>`,
          ['sel|a[href="#main"]', 'sel|header nav[aria-label]', 'sel|main#main', 'sel|article h1', 'sel|time[datetime]', 'sel|aside[aria-label]', 'sel|meta[name="description"]', 'sel|script[type="application/ld+json"]', 'sel|footer'],
          { hint: 'Combine tout ce que tu as appris dans les exercices précédents.' },
        ),
      ],
      quiz: [
        q('Quelle balise représente le contenu principal unique d’une page ?', ['<section>', '<main>', '<article>', '<div>'], 1, 'main est le contenu principal, unique par page.'),
        q('Que signifie ARIA ?', ['Accessible Rich Internet Applications', 'Advanced Responsive Interface API', 'Automatic Role Interface Access', 'Accessible Rendering Input Attribute'], 0, 'ARIA = Accessible Rich Internet Applications.'),
        q('Quel attribut indique qu’un panneau est replié ?', ['aria-hidden', 'aria-expanded="false"', 'aria-controls', 'hidden'], 1, 'aria-expanded reflète l’état ouvert/fermé d’un contrôle.'),
        q('À quoi sert une URL canonique ?', ['À accélérer le site', 'À éviter le contenu dupliqué', 'À bloquer les robots', 'À créer un sitemap'], 1, 'Elle indique l’URL de référence d’une page.'),
        q('Quelle image doit avoir un alt vide ?', ['Une photo de produit', 'Un graphique de données', 'Une image purement décorative', 'Un portrait'], 2, 'alt="" est réservé aux images décoratives.'),
        q('Où placer les données structurées JSON-LD ?', ['Uniquement dans le CSS', 'Dans un script type application/ld+json', 'Dans un commentaire', 'Dans le title'], 1, 'Le JSON-LD est un script de type application/ld+json.'),
      ],
    }),
  ],
}

export default track
