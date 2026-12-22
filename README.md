# LS PRO · Soccer Québec

Guides des clubs / Club guides · 2027

Dans GitHub, ouvrez **Deployments → github-pages** puis le dernier déploiement réussi. Choisissez votre guide et la langue sur la page d’accueil.

In GitHub, open **Deployments → github-pages** and select the latest successful deployment. Pick a guide and language on the home page.

Pour un lien direct, ajoutez le suffixe indiqué à l’adresse du site. To link directly, append the listed suffix to the site address.

| Guide | Français | English |
| --- | --- | --- |
| Spordle ID | Inscrire une équipe · `?guide=spordle&lang=fr` | Register a team · `?guide=spordle&lang=en` |
| Sports AI | Vidéos de match dans PlayLab · `?guide=sportsai&lang=fr` | Match videos in PlayLab · `?guide=sportsai&lang=en` |

## Utilisation

Dans Spordle ID, le sélecteur permet de passer de la LS PRO aux Coupes du Québec. Pour ouvrir les Coupes directement, ajoutez `?guide=spordle&lang=fr&competition=cups` ou `?guide=spordle&lang=en&competition=cups` à l’adresse du site. Soccer Québec valide les demandes de participation.

Pour les matchs des Ligues 1, 2 et 3, le guide Sports AI explique l’importation automatique de Veo vers PlayLab, la saisie des renseignements et la vérification de la vidéo dans les 48 heures. La copie MP4 facultative provient de Veo.

Les coches sont conservées dans le navigateur, séparément pour chaque compétition et pour les vidéos. Une même liste est partagée entre les deux langues. Effectuez les démarches dans le portail concerné.

## Sources

- Soccer Québec, guide rapide Spordle ID 2027, adapté aux clubs de la LS PRO et aux Coupes. Les trois vues de l’interface proviennent de l’annexe 2 du cahier des charges LDP et PLSJQ de 2025.
- Guide des opérations de la LS PRO 2027, section 6.5, pages 41 à 43.
- Les guides renvoient aux ressources de Spordle, de Sports AI et de Veo, y compris les [instructions de téléchargement de Veo](https://support.veo.com/hc/fr/articles/4451733961361).
- Les polices Poppins et Saira Condensed sont fournies avec leurs licences SIL Open Font License dans `assets/fonts/`.

## Maintenance

Update the two languages together in `guide-data.js`. Keep the same step IDs in French and English. Bump the storage version in `app.js` when the meaning of a step changes. Bump the asset versions in `index.html` when updating CSS or JavaScript.

Serve the repository root over HTTP to preview locally. Test the four links, the Cups selector, language switching, saved progress, screenshots, mobile navigation and print styles. Legacy links using the `lang` and `competition` parameters still open Spordle ID. The optional video section is available at `#download`.

The existing GitHub Pages workflow publishes the static site on pushes to `main`. Keep original documents, account information, private videos and test files out of this public repository.
