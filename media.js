// Screen captures come from the club workflow. Coordinates frame the visible controls.
// [file stem, width, height, x, y, [gold outline rectangles in screenshot coordinates]]
const examples = {
  validateMember: {
    size: [348, 366],
    parts: [['id-validate',324,342,12,12,[[216,18,93,42],[39,193,145,42]]]],
    fr: 'Dans la fiche d’équipe, ouvrez Actions et choisissez Valider un membre.',
    en: 'On the team record, open Actions and select Validate a member (Valider un membre).'
  },
  searchFilter: {
    size: [1165, 301],
    parts: [['id-search',1141,277,12,12,[[9,214,352,38],[575,222,550,38]]]],
    fr: 'Décochez le filtre en bas à gauche, puis cliquez sur Rechercher.',
    en: 'Clear the checkbox at the bottom left, then click Search (Rechercher).'
  },
  invitation: {
    size: [786, 326],
    parts: [
      ['veo-menu', 268, 302, 12, 12, [[19,199,207,45]]],
      ['veo-members', 468, 74, 305, 56, [[144,8,112,55]]],
      ['veo-invite-button', 236, 75, 420, 192, [[73,13,156,48]]]
    ],
    fr: 'Ouvrez Teams, choisissez votre équipe, puis cliquez sur Members et sur Invite members.',
    en: 'Go to Teams, select your team, then choose Members and Invite members.'
  },
  permission: {
    size: [579, 318],
    parts: [['veo-invite',555,294,12,12,[[23,85,325,44],[354,84,166,45],[249,220,263,63]]]],
    fr: 'Saisissez le courriel. Ouvrez la liste Team Contributor et choisissez Team Editor.',
    en: 'Enter the email address. Open the Team Contributor menu and select Team Editor.'
  },
  editor: {
    size: [562, 245],
    parts: [['veo-editor',538,221,12,12,[[388,86,123,43],[17,163,147,51]]]],
    fr: 'Vérifiez l’adresse et le droit Team Editor avant de cliquer sur Send invites.',
    en: 'Check the address and Team Editor permission before clicking Send invites.'
  },
  recordings: {
    size: [492, 219],
    parts: [
      ['veo-rec',468,84,12,12,[[10,9,124,53]]],
      ['veo-recfinder',369,97,61,110,[[23,25,324,46]]]
    ],
    fr: 'Dans Recordings, utilisez la loupe à droite pour retrouver le match de votre équipe.',
    en: 'In Recordings, use the search field on the right to find your team’s match.'
  },
  matches: {
    size: [789, 327],
    parts: [
      ['pl-team-games',256,303,12,12,[[6,162,243,46]]],
      ['pl-game-query',495,113,282,106,[[19,9,308,44]]]
    ],
    fr: 'Dans Games, cherchez le nom de l’adversaire ou de la compétition et vérifiez la date.',
    en: 'In Games, search by opponent or competition and check the date.'
  },
  library: {
    size: [697, 327],
    parts: [
      ['pl-team-sidebar',256,303,12,12,[[6,250,243,46]]],
      ['pl-team-full',403,56,282,73,[[128,11,269,36]]],
      ['pl-team-query',363,58,302,186,[[11,9,328,40]]]
    ],
    fr: 'Dans la vue de l’équipe, ouvrez Library puis Full Games. Tapez le nom de l’adversaire.',
    en: 'In the team view, open Library and choose Full Games. Type the opponent’s name.'
  },
  card: {
    size: [310, 241],
    parts: [['pl-card',286,217,12,12,[[233,20,31,34]]]],
    fr: 'Vue de l’équipe. La flèche de téléchargement se trouve en haut à droite, à côté de la date.',
    en: 'Team view. The download arrow is at the top right, next to the match date.'
  },
  leagueLibrary: {
    size: [968,316],
    parts: [['pl-library',944,292,12,12,[[6,207,243,45],[281,10,111,44],[362,72,325,38]]]],
    fr: 'Vue de la ligue. Sous Library et Full Games, cherchez l’équipe ou la compétition et vérifiez la saison.',
    en: 'League view. In Library and Full Games, search by team or competition and check the season.'
  },
  leagueDownload: {
    size: [474,312],
    parts: [['pl-download',450,288,12,12,[[187,234,29,33],[407,234,29,33]]]],
    fr: 'Vue de la ligue. La flèche se trouve en bas à droite de chaque fiche, près de la date.',
    en: 'League view. Look for the arrow on the bottom right of each card, next to the date.'
  },
  veoDownload: {
    size: [520,296],
    parts: [
      ['veo-actions',219,60,289,12,[[107,8,107,44]]],
      ['veo-full',496,198,12,86,[[13,61,227,128]]]
    ],
    fr: 'Dans Veo, ouvrez Download en haut à droite, puis choisissez Full recording.',
    en: 'In Veo, open Download at the top right and select Full recording.'
  },
  audio: {
    size: [518,209],
    parts: [['veo-last',494,185,12,12,[[13,118,468,53]]]],
    fr: 'Choisissez le son si l’option est disponible, puis cliquez sur Download.',
    en: 'Choose an audio setting if available, then select Download.'
  }
};

// The localized text also serves as the transcript for each silent video.
const walkthroughs = {
  "teams": {
    "time": {
      "fr": 19,
      "en": 19
    },
    "demo": false,
    "fr": [
      "Équipes et saison",
      "Si Gestion est masqué, ouvrez Plus.",
      "Ouvrez Gestion.",
      "Sélectionnez Équipes.",
      "Cliquez sur l’année au-dessus de la liste.",
      "Choisissez la saison 2027.",
      "Vérifiez la saison et votre organisation.",
      "Cherchez d’abord votre équipe dans la liste."
    ],
    "en": [
      "Teams and season",
      "Open Plus if Gestion is hidden.",
      "Open Gestion (Manage).",
      "Select Équipes (Teams).",
      "Click the year above the team list.",
      "Select the 2027 season.",
      "Check the season and your organization.",
      "Search the list before creating a team."
    ]
  },
  "add": {
    "time": {
      "fr": 10,
      "en": 10
    },
    "demo": false,
    "fr": [
      "Ajouter une équipe",
      "En haut à droite, cliquez sur Ajouter équipe.",
      "Pour une seule équipe, cliquez sur Créer une équipe.",
      "Le formulaire Info générale s’ouvre."
    ],
    "en": [
      "Add a team",
      "At the top right, click Ajouter équipe.",
      "For one new team, choose Créer une équipe.",
      "The Info générale form opens."
    ]
  },
  "details": {
    "time": {
      "fr": 30,
      "en": 30
    },
    "demo": false,
    "fr": [
      "Noms et uniforme",
      "Dans Nom d’équipe, inscrivez le nom du club seulement.",
      "Recopiez le nom du club tel quel dans Nom court.",
      "Choisissez la catégorie dans son propre menu.",
      "Vérifiez le genre avant de choisir la catégorie.",
      "Indiquez les couleurs du chandail, du short et des bas.",
      "Suivez cet ordre pour la tenue à l’étranger.",
      "Confirmez l’adresse et sélectionnez le type.",
      "Réglez Saison d’activité sur Ligue d’été.",
      "Remplissez les champs requis et sélectionnez Suivant."
    ],
    "en": [
      "Names and kit",
      "Enter only the club name in Nom d’équipe (Team name).",
      "Repeat the exact club name in Nom court (Short name).",
      "Use the separate Catégorie menu for the category.",
      "Check the gender before picking the category.",
      "List the home jersey, shorts and socks in that order.",
      "Repeat for the away colours.",
      "Choose the type that matches the address.",
      "Set Saison d’activité to Ligue d’été.",
      "Complete all required fields and select Suivant."
    ]
  },
  "review": {
    "time": {
      "fr": 17,
      "en": 17
    },
    "demo": false,
    "fr": [
      "Contact et sommaire",
      "Indiquez qui joindre au club.",
      "Contact facultatif ? Utilisez Sauter cette étape.",
      "Les deux champs affichent seulement le nom du club.",
      "Utilisez Modifier pour retirer tout ajout au nom du club.",
      "Sélectionnez Créer. L’inscription suit à l’étape 5."
    ],
    "en": [
      "Contact and review",
      "Enter the details of your club contact.",
      "If optional, use Sauter cette étape to skip the contact.",
      "Both fields must show just the club name.",
      "Use Modifier to remove any extras from either name.",
      "Click Créer. Request entry in step 5."
    ]
  },
  "league": {
    "time": {
      "fr": 29,
      "en": 29
    },
    "demo": false,
    "fr": [
      "Demande LS PRO",
      "Recherchez l’équipe de votre club.",
      "Cliquez sur le numéro bleu sous le nom de l’équipe.",
      "En haut à droite, ouvrez Actions.",
      "Choisissez Participer dans un(e) ligue/tournoi.",
      "Pour la LS PRO, sélectionnez Ligue.",
      "Dans le champ Ligue, sélectionnez LS PRO QC.",
      "Choisissez votre division, ici la Ligue 1 féminine.",
      "Relisez la division et le genre. Ajoutez une note au besoin.",
      "Vérifiez la date limite avant de cliquer sur Soumettre."
    ],
    "en": [
      "LS PRO entry",
      "Search for your club’s team.",
      "Click the blue number below the team name.",
      "At the top right, open Actions.",
      "Select Participer dans un(e) ligue/tournoi.",
      "For LS PRO, choose Ligue (League).",
      "Under Ligue, select LS PRO QC.",
      "Select your division. This example shows Ligue 1 Féminin.",
      "Check the division and gender. Add a note if needed.",
      "Check the deadline and your selection before submitting."
    ]
  },
  "cups": {
    "time": {
      "fr": 30,
      "en": 30
    },
    "demo": false,
    "fr": [
      "Coupe du Québec",
      "Recherchez l’équipe de votre club.",
      "Cliquez sur le numéro bleu sous le nom de l’équipe.",
      "En haut à droite, ouvrez Actions.",
      "Choisissez Participer dans un(e) ligue/tournoi.",
      "Vérifiez le type indiqué dans l’invitation de la Coupe.",
      "Pour une ligue, ouvrez le menu Ligue.",
      "Pour un tournoi, ouvrez plutôt le menu Tournoi.",
      "Sélectionnez la Coupe et la bonne division.",
      "Soumettez la demande seulement si la bonne Coupe est affichée."
    ],
    "en": [
      "Coupe du Québec",
      "Search for your club’s team.",
      "Click the blue number below the team name.",
      "At the top right, open Actions.",
      "Select Participer dans un(e) ligue/tournoi.",
      "Use the entry type in the Cup invitation.",
      "If the invitation says Ligue, find the specified league.",
      "If it says Tournoi, find the specified tournament.",
      "Choose the correct Cup and division.",
      "Submit only when the correct Cup is displayed."
    ]
  },
  "players": {
    "time": {
      "fr": 37,
      "en": 37
    },
    "demo": false,
    "fr": [
      "Ajouter un joueur",
      "Dans la fiche de l’équipe, ouvrez Cahier d’équipe.",
      "Dépliez la section Liste de joueurs actifs.",
      "Cliquez sur + Ajouter Joueur.",
      "Dans Rechercher par nom, repérez le champ Prénom.",
      "Entrez le prénom et le nom du joueur.",
      "Cliquez sur Rechercher.",
      "Vérifiez l’identité du membre. Cochez la case à gauche.",
      "Vérifiez le nombre de membres sélectionnés.",
      "Au bas de la fenêtre, cliquez sur Suivant.",
      "Pour chaque membre, vérifiez la position Joueur.",
      "Cliquez sur Ajouter.",
      "Une fois l’ajout confirmé, cliquez sur J’ai compris!"
    ],
    "en": [
      "Add a player",
      "In the team profile, open Cahier d’équipe (Roster).",
      "Expand Liste de joueurs actifs (Active players).",
      "Click + Ajouter Joueur (Add player).",
      "In Rechercher par nom (Search by name), find Prénom.",
      "Enter the player’s first and last names.",
      "Click Rechercher (Search).",
      "Check the member’s identity. Tick the box on the left.",
      "Check the number of selected members.",
      "Click Suivant (Next) at the bottom of the window.",
      "Check that each player’s position is Joueur (Player).",
      "Click Ajouter (Add).",
      "When Spordle confirms the addition, click J’ai compris! (Got it)."
    ]
  },
  "staff": {
    "time": {
      "fr": 40,
      "en": 40
    },
    "demo": false,
    "fr": [
      "Ajouter du personnel",
      "Dans la fiche de l’équipe, ouvrez Cahier d’équipe.",
      "Dépliez la section Personnel de l’équipe.",
      "Cliquez sur + Ajouter du personnel.",
      "Dans Rechercher par nom, repérez le champ Prénom.",
      "Entrez le prénom et le nom de la personne.",
      "Cliquez sur Rechercher.",
      "Vérifiez l’identité du membre. Cochez la case à gauche.",
      "Vérifiez le nombre de membres sélectionnés.",
      "Au bas de la fenêtre, cliquez sur Suivant.",
      "Ouvrez le menu de la position.",
      "Choisissez le rôle du membre, ici Entraîneur Adjoint.",
      "Vérifiez le rôle de chaque personne.",
      "Cliquez sur Ajouter pour inscrire le personnel."
    ],
    "en": [
      "Add team staff",
      "In the team profile, open Cahier d’équipe (Roster).",
      "Expand Personnel de l’équipe (Team staff).",
      "Click + Ajouter du personnel (Add staff).",
      "In Rechercher par nom (Search by name), find Prénom.",
      "Enter the staff member’s first and last names.",
      "Click Rechercher (Search).",
      "Check the member’s identity. Tick the box on the left.",
      "Check the number of selected members.",
      "Click Suivant (Next) at the bottom of the window.",
      "Open the position menu.",
      "Choose a role, here Entraîneur Adjoint (Assistant coach).",
      "Check each person’s role.",
      "Click Ajouter (Add) to add the staff to the roster."
    ]
  },
  "roster": {
    "time": {
      "fr": 42,
      "en": 42
    },
    "demo": false,
    "fr": [
      "Vérifier le cahier",
      "Dans la fiche de l’équipe, ouvrez Actions.",
      "Cliquez sur Modifier le cahier d’équipe.",
      "Repérez la Liste de joueurs actifs dans cet onglet.",
      "Vérifiez la position de chaque joueur.",
      "Dans # Domicile, inscrivez le numéro de chandail.",
      "Dans # Visiteur, inscrivez le numéro du chandail de visite.",
      "Au bas de la page, cliquez sur Enregistrer.",
      "Dans Cahier d’équipe, revérifiez les deux listes.",
      "Si le cahier doit être approuvé, rouvrez Actions.",
      "Choisissez Soumettre pour approbation.",
      "Vérifiez l’équipe avant d’envoyer la demande.",
      "Confirmez avec Soumettre pour l’approbation.",
      "Si une alerte s’affiche, ouvrez-la avec la flèche."
    ],
    "en": [
      "Review the roster",
      "In the team profile, open Actions.",
      "Select Modifier le cahier d’équipe (Edit roster).",
      "Find Liste de joueurs actifs (Active players) in this tab.",
      "Check each player’s position.",
      "Under # Domicile, enter the home jersey number.",
      "Under # Visiteur, enter the away jersey number.",
      "Click Enregistrer (Save) at the bottom of the page.",
      "Return to Cahier d’équipe and review both lists.",
      "If roster approval is required, reopen Actions.",
      "Select Soumettre pour approbation (Submit for approval).",
      "Check the team before sending the request.",
      "Confirm with Soumettre pour l’approbation.",
      "If a warning appears, click its arrow to see the details."
    ]
  },
  "lineup": {
    "time": {
      "fr": 26,
      "en": 25
    },
    "demo": true,
    "fr": [
      "Signer l’alignement",
      "Dans votre compte, ouvrez Spordle Play.",
      "Retrouvez la rencontre par sa date ou son numéro.",
      "Dans le sommaire, ouvrez les alignements.",
      "Choisissez votre côté et cochez les participants.",
      "Vérifiez les exigences, puis sauvegardez la sélection.",
      "Quand la liste est complète, cliquez sur Signer.",
      "Tracez votre signature et sauvegardez.",
      "Vérifiez la mention Signé pour cette rencontre."
    ],
    "en": [
      "Sign the lineup",
      "Open Spordle Play in your account.",
      "Find your game by date or number.",
      "Open Team Lineups from the game summary.",
      "Find your side and select the participants.",
      "Check lineup requirements and save your selections.",
      "When the lineup is complete, click Sign.",
      "Draw your signature and save it.",
      "Check the Signed status for this game."
    ]
  }
};
