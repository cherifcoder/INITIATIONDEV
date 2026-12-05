# InitiaDev

**Apprends le développement web en construisant, du premier `<div>` au projet final.**

🌐 **Démo en ligne : [https://initiationdev.vercel.app](https://initiationdev.vercel.app)**

InitiaDev est une plateforme d'apprentissage francophone et 100 % front-end qui couvre HTML, CSS, JavaScript, Bootstrap et Tailwind. Chaque notion s'apprend dans une leçon courte, se pratique dans un exercice corrigé automatiquement, puis se consolide dans un projet concret.

## Chiffres clés

| Contenu | Volume |
| --- | --- |
| Parcours | 5 (HTML, CSS, JavaScript, Bootstrap, Tailwind) |
| Modules | 15 (3 par parcours) |
| Leçons | 45 |
| Exercices | 313, classés du plus simple au plus difficile |
| Questions de quiz | 90, toutes expliquées |
| Projets guidés | 30 |
| XP à gagner | 12 775 |

Chaque module contient au moins 20 exercices, une leçon progressive, un quiz de 6 questions et un projet associé.

## Fonctionnalités

- **Parcours progressifs** débutant → expert, avec objectifs, durée et projet final par module.
- **Éditeur de code intégré** (CodeMirror) avec coloration syntaxique HTML, CSS et JavaScript.
- **Aperçu live** du code, console intégrée et onglet « Cible » pour comparer le résultat attendu.
- **Correction automatique** dans un iframe isolé : vérification du DOM, du CSS calculé, des attributs, du code et des valeurs JavaScript.
- **Progression sauvegardée** en local : leçons, exercices, quiz, projets, XP, série de jours et badges.
- **Quiz interactifs** avec correction immédiate, explication et bilan détaillé.
- **30 projets** avec brief, étapes, conseils, solution de référence et validation.
- **Playground** multi-fichiers HTML/CSS/JS avec Bootstrap et Tailwind disponibles.
- **Recherche globale** (`Ctrl + K` ou `/`) sur les cours, leçons, exercices et projets.
- **Thème sombre / clair**, interface responsive et certificat imprimable avec filigrane tant que le parcours n'est pas terminé.
- **100 % statique** : aucun compte, aucun serveur, aucune donnée envoyée.

## Les parcours

| Parcours | Modules | Exemples de projets |
| --- | --- | --- |
| HTML | Fondations, formulaires, HTML sémantique | Page profil, portfolio, blog |
| CSS | Bases, layout, CSS avancé | Carte produit, landing page, dashboard |
| JavaScript | Bases, DOM, JavaScript moderne | Calculatrice, todo, morpion, chatbot |
| Bootstrap | Grille, formulaires, personnalisation | Dashboard admin, login, pricing |
| Tailwind | Utilitaires, responsive, avancé | Portfolio, blog, landing page |

## Stack technique

- [React 19](https://react.dev/) + [Vite 7](https://vite.dev/)
- [CodeMirror 6](https://codemirror.net/) via `@uiw/react-codemirror`
- [lucide-react](https://lucide.dev/) pour les icônes
- Routage par hash, sans dépendance de routage externe
- Progression stockée dans `localStorage`
- CSS écrit à la main, thèmes sombre et clair via variables CSS

## Démarrer en local

Prérequis : Node.js 20 ou supérieur.

```bash
npm install
npm run dev
```

L'application est disponible sur [http://localhost:5173](http://localhost:5173).

Pour vérifier le build de production :

```bash
npm run build
npm run preview
```

## Structure du projet

```text
src/
├── components/      # Layout, éditeur, aperçu, vérification, cartes, recherche…
├── context/         # Progression, XP, thème, profil
├── data/            # Cours, exercices, quiz et projets des 5 parcours
├── lib/             # Routeur, vérificateur, aperçu, statistiques, brouillons
├── pages/           # Accueil, cours, module, leçon, exercice, quiz, projets…
├── App.jsx          # Correspondance des routes
├── main.jsx         # Point d'entrée React
└── styles.css       # Design system et styles de l'interface
```

Les données pédagogiques sont séparées de l'interface : `src/data/html.js`, `css.js`, `javascript.js`, `bootstrap.js` et `tailwind.js`. Les 30 projets sont répartis dans `src/data/projects-*.js`.

## Comment fonctionne la correction

1. Le code de l'apprenant est injecté dans un document HTML complet.
2. Ce document est chargé dans un iframe isolé (`sandbox="allow-scripts"`).
3. Un harnais exécute chaque règle : présence d'un élément, texte, attribut, style calculé, classe, sortie console ou test JavaScript.
4. Les résultats sont renvoyés à l'interface par `postMessage`.
5. Si toutes les règles passent, l'exercice ou le projet est marqué comme validé et les XP sont attribués.

Les solutions de référence et les codes de départ sont vérifiés : chaque solution valide ses propres règles, et aucun code de départ ne valide un exercice sans travail.

## Déploiement

Le projet est déployé sur Vercel :

- **Production :** [https://initiationdev.vercel.app](https://initiationdev.vercel.app)
- **Build :** `npm run build`
- **Dossier de sortie :** `dist`

Le routage par hash permet de recharger n'importe quelle page sans règle de réécriture côté serveur.

## Licence

Projet pédagogique. Le code est libre d'utilisation pour apprendre, enseigner et créer vos propres parcours.
