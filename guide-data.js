// Only editorial content lives here. Keep step IDs stable across translations.
const portals = {
  spordle: 'https://id.soccer.spordle.com/',
  playlab: 'https://www.playlab.sportsai.ca/',
  veo: 'https://app.veo.co/',
  help: 'mailto:info@sportsai.ca'
};

const spordleHelp = 'https://spordle.atlassian.net/wiki/spaces/';
const veoHelp = 'https://support.veo.com/hc/';
const resources = {
  fr: {
    creation: ['Créer une équipe', spordleHelp + 'SIDFR/pages/2762741143/Cr%2Bation%2Bdes%2Bquipes'],
    league: ['Inscrire une équipe en ligue', spordleHelp + 'SIDFR/pages/3580985345/Organisations%2B-%2BInscrire%2Bune%2Bquipe%2Ben%2Bligue'],
    tournament: ['Inscrire une équipe à un tournoi', spordleHelp + 'SIDFR/pages/2876934453/Organisations%2B-%2BInscrire%2Bune%2Bquipe'],
    roster: ['Consulter le cahier d’équipe', spordleHelp + 'SIDFR/pages/2762741226/Profil%2Bde%2Bl%2Bquipe'],
    invite: ['Gérer les membres dans Veo', veoHelp + 'fr/articles/4464816878481'],
    file: ['Télécharger un match depuis Veo', veoHelp + 'fr/articles/4451733961361-Comment-t%C3%A9l%C3%A9charger-vos-matchs-Veo'],
    playlab: ['Découvrir PlayLab', 'https://www.sportsai.ca/fr/playlab']
  },
  en: {
    creation: ['Create a team', spordleHelp + 'SIDEN/pages/2762753295/Creating%2BTeams'],
    league: ['Register for a league', spordleHelp + 'SIDEN/pages/3580854296/Organizations%2B-%2BRegister%2Ba%2Bteam%2Bin%2Ban%2Bleague'],
    tournament: ['Register for a tournament', spordleHelp + 'SIDEN/pages/3157655553/Organizations%2B-%2BRegister%2Ba%2Bteam'],
    roster: ['Manage your roster', spordleHelp + 'SIDEN/pages/2762753553/Rostering%2BTeams%2Bplayers%2Band%2Bstaff'],
    invite: ['Manage members in Veo', veoHelp + 'en-us/articles/4464816878481-How-to-manage-team-members-in-your-Clubhouse'],
    file: ['Download a match from Veo', veoHelp + 'en-us/articles/4451733961361-How-to-download-your-Veo-recordings'],
    playlab: ['Explore PlayLab', 'https://www.sportsai.ca/playlab']
  }
};

const interfaceText = {
  fr: {
    skip: 'Aller aux étapes', home: 'Tous les guides', season: 'Saison 2027',
    competition: 'Compétition', nav: 'Étapes', complete: 'Étape terminée',
    reset: 'Réinitialiser', resetAsk: 'Effacer les coches de ce guide dans ce navigateur ?',
    print: 'Imprimer / PDF', help: 'Liens utiles', top: 'Haut de page', expand: 'Agrandir', close: 'Fermer',
    yourProgress: 'Ma progression', progress: 'Les coches restent dans ce navigateur. Elles ne transmettent aucune demande.',
    failed: 'Le navigateur ne peut pas enregistrer les coches. Elles resteront visibles sur cette page.',
    jump: 'Aller à une étape',
    copy: 'Copier', copied: 'Copié', copyFail: 'Sélectionnez l’adresse pour la copier.',
    related: 'Autre guide', switchVideo: 'Vidéos de match dans PlayLab', switchTeam: 'Inscription dans Spordle ID',
    download: 'Copie sur ordinateur', shortcut: 'Télécharger une copie depuis Veo'
  },
  en: {
    skip: 'Skip to the steps', home: 'All guides', season: '2027 season',
    competition: 'Competition', nav: 'Steps', complete: 'Mark complete',
    reset: 'Reset', resetAsk: 'Clear the checkmarks for this guide in this browser?',
    print: 'Print / save PDF', help: 'Useful links', top: 'Back to top', expand: 'Enlarge', close: 'Close',
    yourProgress: 'My progress', progress: 'Checkmarks stay in this browser. They do not submit anything.',
    failed: 'This browser cannot save progress. Checkmarks will stay on the current page.',
    jump: 'Jump to a step',
    copy: 'Copy', copied: 'Copied', copyFail: 'Select the address to copy it.',
    related: 'Other guide', switchVideo: 'Match videos in PlayLab', switchTeam: 'Spordle ID registration',
    download: 'Computer download', shortcut: 'Download a copy from Veo'
  }
};

const competitions = {
  lspro: {
    label: {fr: 'LS PRO', en: 'LS PRO'},
    scope: {fr: 'Ligues 1, 2, 3 et Espoirs', en: 'Ligue 1, Ligue 2, Ligue 3 and Espoirs'},
    example: 'CS Soccer Québec Senior F Ligue 1',
    request: {
      fr: 'Choisissez <b>Ligue</b>. Recherchez la ligue de votre équipe, puis sélectionnez la compétition ou la division qui correspond à sa catégorie.',
      en: 'Choose <b>League</b>. Find your team’s league and select the competition or division that matches its category.'
    }
  },
  cups: {
    label: {fr: 'Coupes du Québec', en: 'Québec Cups'},
    scope: {fr: 'Coupe du Québec senior et Coupe des Maîtres', en: 'Coupe du Québec senior and Coupe des Maîtres'},
    example: 'CS Soccer Québec Senior F Coupe du Québec',
    request: {
      fr: 'Recherchez la <b>Coupe du Québec senior</b> ou la <b>Coupe des Maîtres</b> selon les indications de Soccer Québec. Choisissez le type proposé pour cette coupe (ligue ou tournoi), puis la division de votre équipe.',
      en: 'Look for <b>Coupe du Québec senior</b> or <b>Coupe des Maîtres</b> as directed by Soccer Québec. Use the type listed for that cup (league or tournament), then select your team’s division.'
    }
  }
};

const screenshots = {
  teams: ['screens/annex-manage.jpg', 242, 294, 0, 0, 242, 294],
  add: ['screens/annex-add.jpg', 277, 271, 0, 0, 277, 271],
  names: ['screens/annex-name.jpg', 1197, 284, 0, 0, 1197, 284]
};

function spordleGuide(lang, key) {
  const c = competitions[key];
  const fr = lang === 'fr';
  const scope = c.scope[lang];
  const shortName = 'CS Soccer Québec';
  const links = ['creation', 'league', ...(key === 'cups' ? ['tournament'] : []), 'roster'];
  const fields = fr ? [
    ['Nom court', shortName, 'Inscrivez uniquement le nom du club. C’est le nom qui apparaît au calendrier et au classement sur Spordle Page.'],
    ['Nom d’équipe', c.example, 'Indiquez le club, la catégorie (y compris le genre) et la compétition. Adaptez cet exemple à votre équipe.'],
    ['Catégorie', 'Menu déroulant', 'Choisissez la catégorie qui correspond à votre équipe.'],
    ['Couleur à domicile', 'Bleu-Blanc-Noir', 'Indiquez les couleurs de votre uniforme dans l’ordre chandail, short, bas.'],
    ['Couleur à l’étranger', 'Rouge-Gris-Noir', 'Respectez le même ordre pour l’uniforme de visite.'],
    ['Saison d’activité', 'Ligue d’été', 'Vérifiez que vous êtes dans la saison 2027.']
  ] : [
    ['Short name · Nom court', shortName, 'Use the club name only. This is what appears in schedules and standings on Spordle Page.'],
    ['Team name · Nom d’équipe', c.example, 'Include the club, category (including gender) and competition. Adapt this example to your team.'],
    ['Category', 'Drop-down menu', 'Choose your team’s category.'],
    ['Home colours', 'Blue-White-Black', 'List the colours of the home jersey, shorts and socks, in that order.'],
    ['Away colours', 'Red-Grey-Black', 'Use the same order for the away kit.'],
    ['Activity period', 'Summer league', 'Look for “Ligue d’été” in French. Check that the season is 2027.']
  ];
  return {
    id: 'spordle', name: 'Spordle ID', links, scope,
    title: fr ? 'Inscrire une équipe' : 'Register a team',
    intro: fr ? 'Créez votre équipe, soumettez sa demande de participation et complétez le cahier d’équipe.' : 'Create your team, submit its entry request and complete the roster.',
    portal: [fr ? 'Ouvrir Spordle ID' : 'Open Spordle ID', portals.spordle],
    finish: fr ? 'Liste terminée. Consultez le profil de l’équipe dans Spordle ID pour connaître la décision de Soccer Québec.' : 'Checklist complete. Check the team profile in Spordle ID for Soccer Québec’s decision.',
    source: fr ? 'Procédure Spordle ID de Soccer Québec, saison 2027. Les captures en français proviennent de l’annexe 2 du cahier des charges LDP et PLSJQ de 2025. Les champs et l’année peuvent avoir changé.' : 'Soccer Québec’s 2027 Spordle ID procedure. French screenshots are from Annex 2 of the 2025 LDP and PLSJQ requirements. Fields and season labels may have changed.',
    steps: fr ? [
      { id: 'teams', title: 'Trouver votre équipe', nav: 'Équipes du club',
        items: [
          'Connectez-vous à <b>Spordle ID</b> avec le compte de votre club et sélectionnez la saison <b>2027</b>.',
          'Ouvrez <b>Gestion → Équipes</b>. Recherchez votre équipe dans la liste.'
        ],
        figure: ['teams', 'Dans le menu Gestion, l’option Équipes est encadrée en rouge.'],
        jump: ['L’équipe existe déjà en 2027 ?', 'Ouvrez sa fiche et vérifiez les renseignements. Si tout est exact, vous pouvez cocher les quatre premières étapes et passer à la', 'demande de participation', 5]
      },
      { id: 'add', title: 'Ajouter une équipe', nav: 'Ajout de l’équipe',
        items: [
          'En haut à droite, cliquez sur <b>+ Ajouter équipe</b>, puis sur <b>Créer une équipe</b>.',
          'Si vous reprenez une équipe de la saison précédente, choisissez <b>Roulement</b>. Pour en créer plusieurs à la fois, choisissez <b>Créer plusieurs équipes</b>.'
        ],
        figure: ['add', 'Le menu Ajouter équipe propose trois façons de créer une équipe.'],
        tip: 'Les prochaines étapes illustrent la création d’une seule équipe. Appliquez les mêmes règles de nommage à chaque équipe, quelle que soit la méthode.'
      },
      { id: 'details', title: 'Remplir les informations générales', nav: 'Nom et uniforme',
        intro: 'Dans <b>Info générale</b>, remplissez les champs obligatoires marqués d’un astérisque. Voici comment remplir les champs propres à votre équipe.',
        fields, headings: ['Champ', 'Exemple ou sélection'],
        figure: ['names', 'Le champ Nom court est encadré en rouge. L’exemple U15 LDP F est tiré d’une ancienne saison.'],
        tip: 'N’ajoutez ni catégorie, ni ligue, ni genre, ni initiales supplémentaires au nom court. Vérifiez l’adresse et les autres champs obligatoires, puis cliquez sur <b>Suivant</b>.'
      },
      { id: 'create', title: 'Vérifier et créer l’équipe', nav: 'Contact et sommaire',
        items: [
          'À l’étape <b>Contact d’équipe</b>, ajoutez les coordonnées du contact ou cliquez sur <b>Sauter cette étape</b>.',
          'Dans <b>Sommaire</b>, vérifiez les deux noms, la catégorie, les couleurs et la saison. Corrigez les erreurs avant de cliquer sur <b>Créer</b>.',
          'Vérifiez que le profil de l’équipe s’ouvre et que l’équipe apparaît dans la liste du club.'
        ],
        tip: 'Il reste à soumettre une demande de participation pour la compétition choisie.'
      },
      { id: 'request', title: 'Soumettre la demande de participation', nav: 'Demande de participation',
        items: [
          'Dans <b>Gestion → Équipes</b>, cliquez sur le numéro bleu de l’équipe pour ouvrir son profil.',
          'En haut à droite, ouvrez <b>Actions → Participer dans un(e) ligue/tournoi</b>.',
          c.request.fr,
          'Vérifiez l’équipe et la division, ajoutez une note au besoin, puis cliquez sur <b>Soumettre</b>.'
        ],
        tip: 'Le message de réception confirme l’envoi de la demande. Tant que son statut est en attente, ne la soumettez pas de nouveau. Consultez la notification dans le profil de l’équipe pour connaître la décision de Soccer Québec.'
      },
      { id: 'roster', title: 'Compléter le cahier d’équipe', nav: 'Joueurs et personnel',
        intro: 'Dans le profil de l’équipe, ouvrez l’onglet <b>Cahier d’équipe</b>.',
        items: [
          'Dans <b>Liste de joueurs actifs</b>, cliquez sur <b>+ Ajouter joueur</b>. Recherchez chaque membre et vérifiez son identité avant de l’ajouter.',
          'Un joueur ne doit figurer que sur une seule liste active du club. Pour une deuxième équipe, utilisez la <b>Liste de joueurs affiliés</b> si les règles de la compétition le permettent.',
          'Ouvrez <b>Personnel de l’équipe → + Ajouter du personnel</b>. Sélectionnez le rôle de chaque membre (entraîneur, adjoint, gérant ou physio). Désignez un seul entraîneur-chef.',
          'Vérifiez les listes et les rôles, puis corrigez les alertes de Spordle ID avant de terminer.'
        ]
      }
    ] : [
      { id: 'teams', title: 'Find your team', nav: 'Club teams',
        items: [
          'Sign in to <b>Spordle ID</b> with your club account and select the <b>2027</b> season.',
          'Go to <b>Manage → Teams</b> (Gestion → Équipes). Search for your team in the list.'
        ],
        figure: ['teams', 'The red box highlights Équipes (Teams) under Gestion (Manage).'],
        jump: ['Already have a 2027 team?', 'Open its profile and check the details. If they are correct, you can check off the first four steps and go to the', 'entry request', 5]
      },
      { id: 'add', title: 'Add a team', nav: 'Add a team',
        items: [
          'At the top right, select <b>+ Add Team → Create a Team</b> (Ajouter équipe → Créer une équipe).',
          'To carry a team over from the previous season, select <b>Rollover</b> (Roulement). To add several at once, select <b>Create Multiple Teams</b>.'
        ],
        figure: ['add', 'The Ajouter équipe menu shows the three ways to add a team.'],
        tip: 'The next steps show how to create one team. Use the same naming rules for each team, regardless of how you add it.'
      },
      { id: 'details', title: 'Enter the team details', nav: 'Name and kit',
        intro: 'In <b>General information</b>, fill in the fields marked with an asterisk. Use the examples below to complete your team’s details.',
        fields, headings: ['Field', 'Example or selection'],
        figure: ['names', 'The red box highlights Nom court (Short name). The U15 LDP F example is from an earlier season.'],
        tip: 'Leave categories, leagues, gender and extra initials out of the short name. Check the address and any other required fields, then select <b>Next</b>.'
      },
      { id: 'create', title: 'Review and create the team', nav: 'Contact and summary',
        items: [
          'Under <b>Team Contacts</b>, enter a contact or select <b>Skip this step</b>.',
          'On the <b>Summary</b> screen, check both names, category, colours and season. Correct any errors, then select <b>Create</b>.',
          'Check that the team profile opens and the team appears in the club’s list.'
        ],
        tip: 'You still need to submit an entry request for your chosen competition.'
      },
      { id: 'request', title: 'Submit the entry request', nav: 'Entry request',
        items: [
          'In <b>Manage → Teams</b>, select the blue team number to open its profile.',
          'At the top right, open <b>Actions → Participate in a league/tournament</b> (Participer dans un(e) ligue/tournoi).',
          c.request.en,
          'Check the team and division, add a note if needed and select <b>Submit</b> (Soumettre).'
        ],
        tip: 'The confirmation message means your request was received. Avoid submitting it again while it is pending. Check the notification in the team profile for Soccer Québec’s decision.'
      },
      { id: 'roster', title: 'Complete the team roster', nav: 'Players and staff',
        intro: 'Open the <b>Roster</b> tab (Cahier d’équipe) in the team profile.',
        items: [
          'In the <b>Active player list</b>, select <b>+ Add player</b> (Ajouter joueur). Search for each player and verify their identity before adding them.',
          'A player should be on only one active roster at the club. For a second team, use the <b>Affiliated player list</b> if the competition rules allow it.',
          'Under <b>Team staff</b>, select <b>+ Add staff</b> (Ajouter du personnel). Assign each person a role such as coach, assistant, manager or physio. Designate only one head coach.',
          'Review the lists and roles, and resolve any Spordle ID alerts before finishing.'
        ]
      }
    ]
  };
}


function sportsGuide(lang) {
  const fr = lang === 'fr';
  return {
    id: 'sportsai', name: 'Sports AI · PlayLab', links: ['invite', 'file', 'playlab'],
    title: fr ? 'Vidéos de match dans PlayLab' : 'Match videos in PlayLab',
    scope: fr ? 'Club à domicile · Ligues 1, 2 et 3' : 'Home club · Ligue 1, Ligue 2 and Ligue 3',
    intro: fr ? 'Sports AI récupère la vidéo dans Veo. Votre club ajoute les renseignements du match et vérifie la lecture dans PlayLab.' : 'Sports AI imports the video from Veo. Your club enters the match details and checks playback in PlayLab.',
    portal: [fr ? 'Ouvrir PlayLab' : 'Open PlayLab', portals.playlab],
    finish: fr ? 'Liste terminée. Vérifiez une dernière fois que la vidéo complète est accessible dans PlayLab.' : 'Checklist complete. Double-check that the entire recording is available in PlayLab.',
    source: fr ? 'Guide des opérations de la LS PRO 2027, section 6.5, pages 41 à 43. La copie facultative sur ordinateur suit les instructions du centre d’aide Veo.' : 'LS PRO 2027 Operations Guide, section 6.5, pages 41–43. The optional computer download follows Veo Help Center instructions.',
    deadline: fr ? ['48 h', 'après le coup de sifflet final', 'Le club à domicile doit rendre la vidéo complète accessible et lisible dans la bibliothèque de l’équipe dans ce délai.'] : ['48 h', 'after the final whistle', 'The full video must be available and playable in the team library by this deadline.'],
    steps: fr ? [
      { id: 'access', nav: 'Accès de Sports AI', title: 'Donner accès à Sports AI',
        intro: 'Avant le premier match, vérifiez l’accès de Sports AI pour chaque équipe. Demandez à l’administrateur de l’équipe ou du club de faire cette vérification dans Veo.',
        items: [
          'Dans Veo, ouvrez <b>Équipes</b>, choisissez votre équipe, puis ouvrez <b>Membres</b>.',
          'Si Sports AI ne figure pas dans la liste, cliquez sur <b>+ Inviter des membres</b> et choisissez l’invitation par courriel.',
          'Utilisez l’adresse et les droits ci-dessous. Envoyez l’invitation, puis vérifiez son acceptation et les droits dans la liste des membres.'
        ],
        access: ['Adresse à inviter', 'Rôle', 'Autre', 'Autorisation', 'Éditeur'],
        action: ['Ouvrir Veo', portals.veo]
      },
      { id: 'record', nav: 'Enregistrement Veo', title: 'Filmer le match au complet',
        items: [
          'Démarrez la caméra <b>Veo avant l’entrée protocolaire</b> des équipes. Filmez toute la rencontre.',
          'Continuez à filmer <b>au moins 5 minutes après le coup de sifflet final</b>.',
          'Rendez l’enregistrement disponible dans Veo pour la bonne équipe. Ouvrez la vidéo, vérifiez le début et la fin, puis copiez son adresse URL pour PlayLab.'
        ],
        tip: 'Sports AI récupère automatiquement la vidéo dès qu’elle est disponible dans Veo. N’utilisez jamais YouTube ou une autre plateforme publique pour le transfert, même temporairement.'
      },
      { id: 'match', nav: 'Ajout dans PlayLab', title: 'Ouvrir la fiche de match',
        items: [
          'Connectez-vous à <b>PlayLab</b> avec les identifiants du club remis par Sports AI en début de saison.',
          'Dans l’onglet <b>MATCHS</b>, vérifiez si la rencontre est déjà inscrite. Pour ajouter une nouvelle rencontre, choisissez <b>AJOUTER MATCH</b>.'
        ],
        action: ['Ouvrir PlayLab', portals.playlab]
      },
      { id: 'data', nav: 'Détails du match', title: 'Saisir les renseignements du match',
        items: [
          'Indiquez la <b>date et l’heure</b> de la rencontre ainsi que les équipes locale et visiteuse.',
          'Sélectionnez la bonne ligue (<b>Ligue 1, Ligue 2 ou Ligue 3</b>) et collez le <b>lien de la vidéo Veo</b> du match.',
          'Saisissez le <b>onze de départ</b>, la <b>liste des remplacements</b> et les <b>formations tactiques</b>.',
          'Relisez les renseignements et enregistrez la fiche dans PlayLab.'
        ]
      },
      { id: 'check', nav: 'Vérification et aide', title: 'Vérifier la vidéo dans les 48 heures',
        items: [
          'Revenez à <b>MATCHS</b>. Repérez la rencontre à l’aide de la date et des deux équipes.',
          'Dans la <b>bibliothèque de l’équipe</b>, ouvrez la vidéo et lancez la lecture. Vérifiez que le début et la fin du match figurent dans l’enregistrement.',
          'Si le match manque, si la vidéo est incomplète ou si elle ne démarre pas, <b>avisez immédiatement Sports AI</b>. Indiquez les équipes, la date et le problème. Fournissez les pièces justificatives demandées.'
        ],
        action: ['Joindre Sports AI', portals.help],
        tip: 'L’échéance de 48 heures commence au coup de sifflet final. Signalez tout problème dès que vous le constatez.'
      }
    ] : [
      { id: 'access', nav: 'Sports AI access', title: 'Give Sports AI access',
        intro: 'Before the first match, have your team or club administrator check access in Veo for each team.',
        items: [
          'In Veo, open <b>Teams</b>, select your team, then open <b>Members</b>.',
          'If Sports AI is missing, select <b>+ Invite members</b> and choose the email option.',
          'Use the address and settings below. Send the invitation, then check the member list for acceptance and the correct permissions.'
        ],
        access: ['Invitation email', 'Role', 'Other', 'Permission', 'Team Editor'],
        action: ['Open Veo', portals.veo]
      },
      { id: 'record', nav: 'Veo recording', title: 'Record the entire match',
        items: [
          'Start the <b>Veo</b> camera <b>before the teams walk out</b> for the pre-match ceremony. Record the entire match.',
          'Keep recording for <b>at least 5 minutes after the final whistle</b>.',
          'Make the recording available to the correct team in Veo. Play the beginning and end, then copy the video URL for PlayLab.'
        ],
        tip: 'Sports AI retrieves the recording automatically once it is available in Veo. Never use YouTube or another public platform to transfer the video, even temporarily.'
      },
      { id: 'match', nav: 'Add a match', title: 'Open the match form',
        items: [
          'Sign in to <b>PlayLab</b> with the club credentials Sports AI provided at the start of the season.',
          'In the <b>Matches</b> tab (MATCHS), check whether the fixture is already listed. For a new entry, select <b>Add match</b> (AJOUTER MATCH).'
        ],
        action: ['Open PlayLab', portals.playlab]
      },
      { id: 'data', nav: 'Match details', title: 'Enter the match details',
        items: [
          'Enter the <b>date and time</b> and identify the home and away teams.',
          'Choose <b>Ligue 1, Ligue 2 or Ligue 3</b> and paste the <b>Veo video URL</b> for this match.',
          'Enter the <b>starting eleven</b>, the <b>list of substitutions</b> and the <b>tactical formations</b>.',
          'Check the details and save the match entry in PlayLab.'
        ]
      },
      { id: 'check', nav: 'Playback and help', title: 'Check playback within 48 hours',
        items: [
          'Return to <b>Matches</b> (MATCHS). Find the fixture by date and team names.',
          'Open the video in the <b>team library</b> and press play. Check that the recording includes the beginning and end of the match.',
          'If the match is missing, incomplete or won’t play, <b>notify Sports AI immediately</b>. Include the teams, date and issue. Provide any supporting evidence requested.'
        ],
        action: ['Contact Sports AI', portals.help],
        tip: 'The 48-hour window starts at the final whistle. Report any issue as soon as you discover it.'
      }
    ],
    extra: fr ? {
      label: 'Facultatif', title: 'Télécharger une copie sur ordinateur',
      intro: 'Pour conserver une copie du match de votre équipe, utilisez <b>Veo</b>. Cette étape est facultative pour l’importation dans PlayLab.',
      items: [
        'Sur un ordinateur, ouvrez la rencontre dans votre compte Veo. Attendez que la vue <b>Follow Cam</b> soit prête.',
        'En haut à droite, cliquez sur <b>Télécharger → Enregistrement complet</b>. Sélectionnez <b>Vidéo entière</b> pour conserver les arrêts de jeu et la mi-temps.',
        'Choisissez le réglage audio, puis cliquez sur <b>Télécharger</b>. Ouvrez le fichier MP4 pour vérifier la lecture.'
      ],
      tip: 'Pour télécharger un match directement depuis PlayLab, demandez à <a href="mailto:info@sportsai.ca">Sports AI</a> quelles options sont disponibles pour votre compte.',
      action: resources.fr.file
    } : {
      label: 'Optional', title: 'Download a copy to your computer',
      intro: 'To keep a copy of your team’s match, use <b>Veo</b>. This download is optional for the PlayLab import.',
      items: [
        'On a computer, open the match in your Veo account. Wait until the <b>Follow Cam</b> view is ready.',
        'At the top right, choose <b>Download → Full recording</b>. Select <b>Entire video</b> to keep stoppages and half-time.',
        'Choose your audio setting and select <b>Download</b>. Open the MP4 to check that it plays.'
      ],
      tip: 'To download a match directly from PlayLab, ask <a href="mailto:info@sportsai.ca">Sports AI</a> which options are available for your account.',
      action: resources.en.file
    }
  };
}

