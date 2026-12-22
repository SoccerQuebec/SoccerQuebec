# LS PRO · Soccer Québec

Guides des clubs / Club guides · 2027

Dans GitHub, ouvrez **Deployments → github-pages** puis le dernier déploiement réussi. Choisissez votre guide et la langue sur la page d’accueil.

In GitHub, open **Deployments → github-pages** and select the latest successful deployment. Pick a guide and language on the home page.

Pour un lien direct, ajoutez le suffixe indiqué à l’adresse du site. To link directly, append the listed suffix to the site address.

| Guide | Français | English |
| --- | --- | --- |
| Spordle ID | Inscrire une équipe · `?guide=spordle&lang=fr` | Register a team · `?guide=spordle&lang=en` |
| Sports AI | Vidéos de match dans PlayLab · `?guide=sportsai&lang=fr` | Match videos in PlayLab · `?guide=sportsai&lang=en` |
| Spordle Play | Confirmer un alignement · `?guide=play&lang=fr` | Confirm a lineup · `?guide=play&lang=en` |
| LS PRO | Jour de match · `?guide=matchday&lang=fr` | Match day · `?guide=matchday&lang=en` |
| FAQ | Foire aux questions · `?guide=faq&lang=fr` | Frequently asked questions · `?guide=faq&lang=en` |

## Utilisation

Dans Spordle ID, le sélecteur permet de passer de la LS PRO aux Coupes du Québec. Pour ouvrir les Coupes directement, ajoutez `?guide=spordle&lang=fr&competition=cups` ou `?guide=spordle&lang=en&competition=cups` à l’adresse du site. Soccer Québec valide les demandes de participation.

Le guide Sports AI explique comment vérifier la vidéo dans les 48 heures pour les Ligues 1, 2 et 3. Pour accéder directement au téléchargement, ajoutez `?guide=sportsai&lang=fr#download` ou `?guide=sportsai&lang=en#download` à l’adresse du site.

Le guide Spordle Play présente la signature d’un alignement. Le guide Jour de match calcule les heures d’avant-match en fonction de la ligue et du coup d’envoi officiel. Utilisez le protocole transmis pour la rencontre. Les coches sont conservées dans le navigateur, séparément pour chaque guide et pour chaque parcours d’inscription. Les deux langues partagent la même progression. Effectuez les démarches dans les portails concernés.

## Sources

- Soccer Québec, guide rapide Spordle ID 2027. Les trois extraits de l’interface proviennent de l’annexe 2 du cahier des charges LDP et PLSJQ de 2025.
- Guide des opérations de la LS PRO 2027, sections 1.7, 2, 4.1 et 6.5 et annexe 1.
- Les pages renvoient aux ressources de Spordle, de Sports AI et de Veo. Les démonstrations du cahier d’équipe et de l’alignement utilisent des illustrations sans dossiers de membres.
- Les polices Poppins et Saira Condensed sont fournies avec leurs licences SIL Open Font License dans `assets/fonts/`.

## Maintenance

Keep step IDs in sync across languages in `guide-data.js` and `topics.js`. The screenshot callouts, localized video titles and transcripts are in `media.js`. Each clip uses a text play button with no poster image. Keep private source recordings, roster information, account details, test files and original documents out of this public repository.

Serve the repository root over HTTP and test all ten guide links, both competition paths, language switching, saved progress, video playback and full screen, screenshots, the countdown, FAQ, mobile layout and printing. Legacy links with just `lang` and `competition` open Spordle ID. Update CSS and JavaScript versions in `index.html` when changing those files. Pushes to `main` deploy the site through the GitHub Pages workflow.
