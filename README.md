# LS PRO · Soccer Québec

[Guides des clubs / Club guides · 2027](https://soccerquebec.github.io/SoccerQuebec/)

Choisissez votre guide et votre langue. Pour l’inscription, les Ligues 1, 2, 3 et Espoirs partagent un parcours. La Coupe du Québec senior et la Coupe des Maîtres en partagent un autre.

Choose a guide in either language. All LS PRO divisions follow one registration process. Both Québec Cups share a second one.

| Guide | Français | English |
| --- | --- | --- |
| Spordle ID · LS PRO | [Inscrire une équipe](https://soccerquebec.github.io/SoccerQuebec/?guide=spordle&lang=fr) | [Register a team](https://soccerquebec.github.io/SoccerQuebec/?guide=spordle&lang=en) |
| Spordle ID · Coupes | [Inscrire une équipe en Coupe](https://soccerquebec.github.io/SoccerQuebec/?guide=spordle&lang=fr&competition=cups) | [Enter a Québec Cup](https://soccerquebec.github.io/SoccerQuebec/?guide=spordle&lang=en&competition=cups) |
| Spordle Play | [Confirmer un alignement](https://soccerquebec.github.io/SoccerQuebec/?guide=play&lang=fr) | [Confirm a lineup](https://soccerquebec.github.io/SoccerQuebec/?guide=play&lang=en) |
| LS PRO | [Préparer le jour de match](https://soccerquebec.github.io/SoccerQuebec/?guide=matchday&lang=fr) | [Plan match day](https://soccerquebec.github.io/SoccerQuebec/?guide=matchday&lang=en) |
| Sports AI | [Gérer les vidéos dans PlayLab](https://soccerquebec.github.io/SoccerQuebec/?guide=sportsai&lang=fr) | [Manage videos in PlayLab](https://soccerquebec.github.io/SoccerQuebec/?guide=sportsai&lang=en) |
| FAQ | [Foire aux questions](https://soccerquebec.github.io/SoccerQuebec/?guide=faq&lang=fr) | [Frequently asked questions](https://soccerquebec.github.io/SoccerQuebec/?guide=faq&lang=en) |

## Utilisation / Using the guides

- Les coches sont enregistrées dans votre navigateur. Vous pouvez changer de langue sans perdre votre progression. Chaque guide et chaque parcours d’inscription conserve sa propre liste. Effectuez les démarches dans le portail indiqué.
- Checkmarks stay in this browser and carry over when you switch languages. Each guide and registration path has its own checklist. Complete your submissions in the linked portal.
- [Télécharger un match dans PlayLab](https://soccerquebec.github.io/SoccerQuebec/?guide=sportsai&lang=fr#download) · [Download a game from PlayLab](https://soccerquebec.github.io/SoccerQuebec/?guide=sportsai&lang=en#download)

## Références / References

- Soccer Québec, consignes d’inscription 2027. Les trois extraits d’interface en français proviennent de l’annexe 2 du cahier des charges LDP et PLSJQ de 2025. Les exemples d’uniformes et du FC Exemple sont fictifs.
- Guide des opérations de la LS PRO 2027, sections 1.7, 2, 4.1 et 6.5 et annexe 1.
- Les pages renvoient aux ressources de Spordle, de Sports AI et de Veo. Les démonstrations du cahier d’équipe et de l’alignement utilisent des illustrations sans dossiers de membres.
- Les polices Poppins et Saira Condensed sont fournies avec leurs licences SIL Open Font License dans `assets/fonts/`.

## Maintenance

Keep step IDs in sync across languages in `guide-data.js` and `topics.js`. The screenshot callouts, localized video titles and transcripts are in `media.js`. Each clip uses a text play button with no poster image. Keep private source recordings, roster information, account details, test files and original documents out of this public repository.

Serve the repository root over HTTP and test all ten guide links, both competition paths, language switching, saved progress, video playback and full screen, screenshots, the countdown, FAQ, mobile layout and printing. Legacy links with just `lang` and `competition` open Spordle ID. Update CSS and JavaScript versions in `index.html` when changing those files. Pushes to `main` deploy the site through the GitHub Pages workflow.
