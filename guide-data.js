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
    download: 'Télécharger le match', shortcut: 'Télécharger un match dans PlayLab',
    play: 'Lire la vidéo', full: 'Plein écran', textVersion: 'Lire les étapes de la vidéo',
    annex: 'Voir la capture de l’annexe 2', openClip: 'Ouvrir la vidéo MP4', error: 'Si le lecteur ne fonctionne pas, ouvrez le fichier directement.',
    screenHelp: 'Les captures montrent les menus en anglais. Les cadres dorés indiquent où cliquer. Touchez une image pour l’agrandir.',
    videoHelp: 'Lancez chaque courte vidéo à votre rythme ou passez en plein écran. Les exemples montrent les menus de Spordle ID en français.'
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
    download: 'Download the match', shortcut: 'Download a match from PlayLab',
    play: 'Play video', full: 'Full screen', textVersion: 'Read the video steps',
    annex: 'View the Annex 2 screenshot', openClip: 'Open the MP4 video', error: 'If the player is unavailable, open the file directly.',
    screenHelp: 'Gold outlines show where to click. Select any screenshot to enlarge it.',
    videoHelp: 'Play each video here or in full screen. English instructions guide you through the French Spordle ID menus.'
  }
};

const competitions = {
  lspro: {
    label: {fr: 'LS PRO', en: 'LS PRO'},
    scope: {fr: 'Ligues 1, 2, 3 et Espoirs', en: 'Ligue 1, Ligue 2, Ligue 3 and Espoirs'},
    example: 'CS Soccer Québec Senior Ligue 1 F',
    request: {
      fr: 'Choisissez <b>Ligue</b>. Dans le premier menu, sélectionnez <b>LS PRO QC</b>. Dans <b>Compétition</b>, choisissez la division et le genre de votre équipe.',
      en: 'Choose <b>League</b> (Ligue). Select <b>LS PRO QC</b> in the first menu. Under <b>Competition</b> (Compétition), select the division and gender for your team.'
    }
  },
  cups: {
    label: {fr: 'Coupes du Québec', en: 'Québec Cups'},
    scope: {fr: 'Coupe du Québec senior et Coupe des Maîtres', en: 'Coupe du Québec senior and Coupe des Maîtres'},
    example: 'CS Soccer Québec Senior Coupe du Québec F',
    request: {
      fr: 'Suivez l’invitation de Soccer Québec pour choisir <b>Ligue</b> ou <b>Tournoi</b>. Recherchez la <b>Coupe du Québec senior</b> ou la <b>Coupe des Maîtres</b> et vérifiez la division. Si la Coupe n’apparaît pas, vérifiez la saison et l’ouverture des inscriptions auprès de Soccer Québec avant de continuer.',
      en: 'Follow your Soccer Québec invitation to choose <b>League</b> (Ligue) or <b>Tournament</b> (Tournoi). Find <b>Coupe du Québec senior</b> or <b>Coupe des Maîtres</b> and check the division. If your Cup is missing, verify the season and check with Soccer Québec that registration is open before continuing.'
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
  const requestClip = key === 'cups' ? 'cups' : 'league';
  const shortName = 'CS Soccer Québec';
  const links = ['creation', 'league', ...(key === 'cups' ? ['tournament'] : []), 'roster'];
  const fields = fr ? [
    ['Nom court', shortName, 'Inscrivez uniquement le nom du club. C’est le nom qui apparaît au calendrier et au classement sur Spordle Page.'],
    ['Nom d’équipe', c.example, 'Inscrivez le club, la catégorie, la compétition et le genre, dans cet ordre. La vidéo montre où saisir le nom. Pour l’ordre des éléments, suivez cet exemple.'],
    ['Catégorie', 'Menu déroulant', 'Choisissez la catégorie qui correspond à votre équipe.'],
    ['Couleur à domicile', 'Bleu-Blanc-Noir', 'Indiquez les couleurs de votre uniforme dans l’ordre chandail, short, bas.'],
    ['Couleur à l’étranger', 'Rouge-Gris-Noir', 'Respectez le même ordre pour l’uniforme de visite.'],
    ['Saison d’activité', 'Ligue d’été', 'Vérifiez que vous êtes dans la saison 2027.']
  ] : [
    ['Short name · Nom court', shortName, 'Use the club name only. This is what appears in schedules and standings on Spordle Page.'],
    ['Team name · Nom d’équipe', c.example, 'Enter the club, category, competition and gender, in that order. The video shows where to type the name. Use the order shown in this example.'],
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
    source: fr ? 'Guide rapide de Soccer Québec pour 2027. Les premières vidéos montrent des extraits de Spordle ID. Les exemples du cahier d’équipe sont des démonstrations illustrées sans données personnelles. Les images de l’annexe 2 du cahier des charges LDP et PLSJQ de 2025 restent disponibles à titre de référence. Les menus varient selon les droits du club.' : 'Based on Soccer Québec’s 2027 quick guide. The first videos use cropped Spordle ID screens. Roster demonstrations use illustrations without personal information. Cropped French screenshots from Annex 2 of the 2025 LDP and PLSJQ requirements remain available for reference. Menus depend on your club permissions.',
    steps: fr ? [
      { id: 'teams', movies: ['teams'], title: 'Trouver votre équipe', nav: 'Équipes du club',
        items: [
          'Connectez-vous à <b>Spordle ID</b> avec le compte du club. Ouvrez <b>Gestion → Équipes</b>. Si le menu est réduit, ouvrez d’abord <b>Plus</b>.',
          'Cliquez sur l’année au-dessus du titre <b>Équipes</b> et choisissez <b>2027</b>. Vérifiez l’organisation, puis cherchez votre équipe pour éviter de la créer en double.'
        ],
        figure: ['teams', 'Dans le menu Gestion, l’option Équipes est encadrée en rouge.'],
        jump: ['L’équipe existe déjà en 2027 ?', 'Ouvrez sa fiche et vérifiez les renseignements. Si tout est exact, vous pouvez cocher les quatre premières étapes et passer à la', 'demande de participation', 5]
      },
      { id: 'add', movies: ['add'], title: 'Ajouter une équipe', nav: 'Ajout de l’équipe',
        items: [
          'En haut à droite, cliquez sur <b>+ Ajouter équipe</b>, puis sur <b>Créer une équipe</b>.',
          'Si vous reprenez une équipe de la saison précédente, choisissez <b>Roulement</b>. Pour en créer plusieurs à la fois, choisissez <b>Créer plusieurs équipes</b>.'
        ],
        figure: ['add', 'Le menu Ajouter équipe propose trois façons de créer une équipe.'],
        tip: 'Les prochaines étapes illustrent la création d’une seule équipe. Appliquez les mêmes règles de nommage à chaque équipe, quelle que soit la méthode.'
      },
      { id: 'details', movies: ['details'], title: 'Remplir les informations générales', nav: 'Nom et uniforme',
        intro: 'Dans <b>Info générale</b>, remplissez les champs obligatoires marqués d’un astérisque. Voici comment remplir les champs propres à votre équipe.',
        fields, headings: ['Champ', 'Exemple ou sélection'],
        figure: ['names', 'Le champ Nom court est encadré en rouge. L’exemple U15 LDP F est tiré d’une ancienne saison.'],
        tip: 'N’ajoutez ni catégorie, ni ligue, ni genre, ni initiales supplémentaires au nom court. Vérifiez l’adresse, le <b>Type d’adresse</b> et les autres champs obligatoires, puis cliquez sur <b>Suivant</b>.'
      },
      { id: 'create', movies: ['review'], title: 'Vérifier et créer l’équipe', nav: 'Contact et sommaire',
        items: [
          'À l’étape <b>Contact d’équipe</b>, indiquez les coordonnées du contact et cliquez sur <b>Suivant</b>. Si le contact est facultatif, vous pouvez cliquer sur <b>Sauter cette étape</b>.',
          'Dans <b>Sommaire</b>, vérifiez les deux noms, la catégorie, les couleurs et la saison. Cliquez sur <b>Modifier</b> au besoin, puis sur <b>Créer</b>.',
          'Vérifiez que le profil de l’équipe s’ouvre et que l’équipe apparaît dans la liste du club.'
        ],
        tip: 'Il reste à soumettre une demande de participation pour la compétition choisie.'
      },
      { id: 'request', movies: [requestClip], title: 'Soumettre la demande de participation', nav: 'Demande de participation',
        items: [
          'Dans <b>Gestion → Équipes</b>, cliquez sur le numéro bleu de l’équipe pour ouvrir son profil.',
          'En haut à droite, ouvrez <b>Actions → Participer dans un(e) ligue/tournoi</b>.',
          c.request.fr,
          'Vérifiez l’équipe, la division et la date limite affichée. Ajoutez une note au besoin, puis cliquez sur <b>Soumettre</b>. L’option <b>Soumettre pour approbation</b> du menu Actions concerne le cahier d’équipe.'
        ],
        tip: 'Le message de réception confirme l’envoi de la demande. Tant que son statut est en attente, ne la soumettez pas de nouveau. Consultez la notification dans le profil de l’équipe pour connaître la décision de Soccer Québec.'
      },
      { id: 'roster', movies: ['players', 'staff', 'roster'], title: 'Compléter le cahier d’équipe', nav: 'Joueurs et personnel',
        intro: 'Dans le profil de l’équipe, ouvrez l’onglet <b>Cahier d’équipe</b>.',
        items: [
          'Dépliez <b>Liste de joueurs actifs → + Ajouter Joueur</b>. Saisissez le prénom et le nom, cliquez sur <b>Rechercher</b> et vérifiez l’identité. Sélectionnez le joueur, cliquez sur <b>Suivant</b>, précisez sa position, puis cliquez sur <b>Ajouter</b>.',
          'Un joueur ne doit figurer que sur une seule liste active du club. Pour une deuxième équipe, utilisez la <b>Liste de joueurs affiliés</b> si les règles de la compétition le permettent.',
          'Ouvrez <b>Personnel de l’équipe → + Ajouter du personnel</b>. Recherchez et sélectionnez le membre, puis cliquez sur <b>Suivant</b>. Choisissez son rôle (entraîneur, adjoint, gérant ou physio) et cliquez sur <b>Ajouter</b>. Désignez un seul entraîneur-chef.',
          'Au besoin, ouvrez <b>Actions → Modifier le cahier d’équipe</b> pour vérifier les positions et les numéros de chandail à domicile et à l’étranger. Cliquez sur <b>Enregistrer</b> en bas de page.',
          'Vérifiez les listes et corrigez les alertes. Si la compétition exige l’approbation du cahier, choisissez <b>Actions → Soumettre pour approbation</b> une fois le cahier complet.'
        ]
      }
    ] : [
      { id: 'teams', movies: ['teams'], title: 'Find your team', nav: 'Club teams',
        items: [
          'Sign in to <b>Spordle ID</b> with your club account. Go to <b>Manage → Teams</b> (Gestion → Équipes). If the menu is collapsed, open <b>More</b> (Plus) first.',
          'Select the year above <b>Teams</b> and choose <b>2027</b>. Check the organization and search for your team to avoid creating a duplicate.'
        ],
        figure: ['teams', 'The red box highlights Équipes (Teams) under Gestion (Manage).'],
        jump: ['Already have a 2027 team?', 'Open its profile and check the details. If they are correct, you can check off the first four steps and go to the', 'entry request', 5]
      },
      { id: 'add', movies: ['add'], title: 'Add a team', nav: 'Add a team',
        items: [
          'At the top right, select <b>+ Add Team → Create a Team</b> (Ajouter équipe → Créer une équipe).',
          'To carry a team over from the previous season, select <b>Rollover</b> (Roulement). To add several at once, select <b>Create Multiple Teams</b>.'
        ],
        figure: ['add', 'The Ajouter équipe menu shows the three ways to add a team.'],
        tip: 'The next steps show how to create one team. Use the same naming rules for each team, regardless of how you add it.'
      },
      { id: 'details', movies: ['details'], title: 'Enter the team details', nav: 'Name and kit',
        intro: 'In <b>General information</b>, fill in the fields marked with an asterisk. Use the examples below to complete your team’s details.',
        fields, headings: ['Field', 'Example or selection'],
        figure: ['names', 'The red box highlights Nom court (Short name). The U15 LDP F example is from an earlier season.'],
        tip: 'Leave categories, leagues, gender and extra initials out of the short name. Check the address, <b>Address type</b> (Type d’adresse) and other required fields, then select <b>Next</b> (Suivant).'
      },
      { id: 'create', movies: ['review'], title: 'Review and create the team', nav: 'Contact and summary',
        items: [
          'Under <b>Team Contacts</b> (Contact d’équipe), enter the contact details and select <b>Next</b>. If a contact is optional, you can select <b>Skip this step</b> (Sauter cette étape).',
          'On the <b>Summary</b> screen, check both names, category, colours and season. Use <b>Modifier</b> to correct errors, then select <b>Create</b> (Créer).',
          'Check that the team profile opens and the team appears in the club’s list.'
        ],
        tip: 'You still need to submit an entry request for your chosen competition.'
      },
      { id: 'request', movies: [requestClip], title: 'Submit the entry request', nav: 'Entry request',
        items: [
          'In <b>Manage → Teams</b>, select the blue team number to open its profile.',
          'At the top right, open <b>Actions → Participate in a league/tournament</b> (Participer dans un(e) ligue/tournoi).',
          c.request.en,
          'Check the team, division and registration deadline. Add a note if needed and select <b>Submit</b> (Soumettre). The separate <b>Submit for approval</b> (Soumettre pour approbation) action is for the roster.'
        ],
        tip: 'The confirmation message means your request was received. Avoid submitting it again while it is pending. Check the notification in the team profile for Soccer Québec’s decision.'
      },
      { id: 'roster', movies: ['players', 'staff', 'roster'], title: 'Complete the team roster', nav: 'Players and staff',
        intro: 'Open the <b>Roster</b> tab (Cahier d’équipe) in the team profile.',
        items: [
          'Expand the <b>Active player list</b> (Liste de joueurs actifs) and select <b>+ Add player</b> (Ajouter Joueur). Enter the first and last names, click <b>Search</b> (Rechercher) and check the identity. Select the player, choose <b>Next</b> (Suivant), set their position and click <b>Add</b> (Ajouter).',
          'A player should be on only one active roster at the club. For a second team, use the <b>Affiliated player list</b> if the competition rules allow it.',
          'Under <b>Team staff</b>, select <b>+ Add staff</b> (Ajouter du personnel). Search for and select the member, then choose <b>Next</b>. Assign a role such as coach, assistant, manager or physio, and select <b>Add</b>. Designate one head coach.',
          'If needed, open <b>Actions → Edit roster</b> (Modifier le cahier d’équipe). Check positions and home and away jersey numbers. Select <b>Save</b> (Enregistrer) at the bottom.',
          'Review the lists and resolve any alerts. If your competition requires roster approval, choose <b>Actions → Submit for approval</b> (Soumettre pour approbation) once the roster is complete.'
        ]
      }
    ]
  };
}


function sportsGuide(lang) {
  const fr = lang === 'fr';
  const openLibrary = [fr ? 'Ouvrir la bibliothèque PlayLab' : 'Open the PlayLab library', 'https://www.playlab.sportsai.ca/library'];
  return {
    id: 'sportsai', name: 'Sports AI · PlayLab', links: ['invite', 'file', 'playlab'],
    title: fr ? 'Vidéos de match dans PlayLab' : 'Match videos in PlayLab',
    scope: fr ? 'Club à domicile · Ligues 1, 2 et 3' : 'Home club · Ligue 1, Ligue 2 and Ligue 3',
    intro: fr ? 'Sports AI récupère la vidéo dans Veo. Votre club complète la fiche du match, vérifie la lecture dans PlayLab et peut télécharger une copie.' : 'Sports AI imports the recording from Veo. Your club completes the match details, checks playback in PlayLab and can download a copy.',
    portal: [fr ? 'Ouvrir PlayLab' : 'Open PlayLab', portals.playlab],
    finish: fr ? 'Liste terminée. Vérifiez une dernière fois que la vidéo complète est accessible dans PlayLab.' : 'Checklist complete. Double-check that the entire recording is available in PlayLab.',
    source: fr ? 'Guide des opérations de la LS PRO 2027, section 6.5, pages 41 à 43. Les captures de Veo et de PlayLab montrent des exemples de la saison 2026. Les menus varient selon les droits d’accès et la vue choisie.' : 'LS PRO 2027 Operations Guide, section 6.5, pages 41–43. Veo and PlayLab screenshots use examples from the 2026 season. Menus vary by account permissions and view.',
    deadline: fr ? ['48 h', 'après le coup de sifflet final', 'Le club à domicile doit rendre la vidéo complète accessible et lisible dans la bibliothèque de l’équipe dans ce délai.'] : ['48 h', 'after the final whistle', 'The full video must be available and playable in the team library by this deadline.'],
    steps: fr ? [
      { id: 'access', nav: 'Accès de Sports AI', title: 'Donner accès à Sports AI',
        intro: 'Avant le premier match, demandez à l’administrateur du club ou de l’équipe de vérifier l’accès de Sports AI pour chaque équipe dans Veo.',
        items: [
          'Ouvrez <b>Teams</b> (Équipes), choisissez votre équipe, puis ouvrez <b>Members</b> (Membres). Vérifiez si Sports AI figure déjà dans la liste ou si une invitation est en attente.',
          'Si vous devez l’inviter, cliquez sur <b>+ Invite members</b> (Inviter des membres). Saisissez l’adresse ci-dessous dans <b>Email address</b>.',
          'Dans la liste des droits, remplacez <b>Team Contributor</b> par <b>Team Editor</b> (Éditeur). Si Veo demande un rôle, choisissez <b>Other</b> (Autre). Ce choix peut apparaître à l’acceptation.',
          'Vérifiez l’adresse et les droits, puis cliquez sur <b>Send invites</b>. Revenez dans <b>Members</b> pour vérifier l’acceptation et les droits.'
        ],
        access: ['Adresse à inviter', 'Rôle, si demandé', 'Autre (Other)', 'Autorisation', 'Éditeur (Team Editor)'],
        screens: ['invitation'], paired: ['permission','editor'],
        action: ['Ouvrir Veo', portals.veo]
      },
      { id: 'record', nav: 'Enregistrement Veo', title: 'Filmer le match au complet',
        items: [
          'Démarrez la caméra <b>Veo avant l’entrée protocolaire</b> des équipes. Filmez toute la rencontre.',
          'Continuez à filmer <b>au moins 5 minutes après le coup de sifflet final</b>.',
          'Rendez la vidéo disponible dans Veo pour la bonne équipe. Dans <b>Recordings</b> (Enregistrements), ouvrez le match et vérifiez le début et la fin de la vidéo.',
          'Copiez l’URL de la page du match dans la barre d’adresse du navigateur. Conservez-la pour la fiche PlayLab.'
        ],
        screens: ['recordings'],
        tip: 'Sports AI récupère automatiquement la vidéo dès qu’elle est disponible dans Veo. N’utilisez jamais YouTube ou une autre plateforme publique pour le transfert, même temporairement.'
      },
      { id: 'match', nav: 'Fiche dans PlayLab', title: 'Retrouver le match dans PlayLab',
        items: [
          'Connectez-vous avec les identifiants du club fournis par Sports AI en début de saison. Vérifiez l’équipe et la saison sélectionnées.',
          'Dans <b>Games</b> (MATCHS), recherchez l’adversaire ou la compétition. Vérifiez la date avant d’ouvrir la fiche existante.',
          'Si la rencontre manque et que votre club a accès à <b>MATCHS → AJOUTER MATCH</b>, utilisez cette option. Si elle n’apparaît pas, communiquez avec <a href="mailto:info@sportsai.ca">Sports AI</a> pour vérifier l’accès. Évitez de créer une deuxième fiche.'
        ],
        screens: ['matches'],
        action: ['Ouvrir PlayLab', portals.playlab]
      },
      { id: 'data', nav: 'Détails du match', title: 'Saisir les renseignements du match',
        items: [
          'Dans la fiche, indiquez la <b>date et l’heure</b> ainsi que les équipes locale et visiteuse.',
          'Sélectionnez la bonne ligue (<b>Ligue 1, Ligue 2 ou Ligue 3</b>) et collez le <b>lien de la vidéo Veo</b> du match.',
          'Saisissez le <b>onze de départ</b>, la <b>liste des remplacements</b> et les <b>formations tactiques</b>.',
          'Relisez les renseignements et enregistrez la fiche. Vérifiez que la rencontre figure dans <b>Games</b> (MATCHS).'
        ]
      },
      { id: 'check', nav: 'Vérification et aide', title: 'Vérifier la vidéo dans les 48 heures',
        items: [
          'Ouvrez <b>Library → Full Games</b> (Bibliothèque → Matchs complets). Cherchez l’adversaire et vérifiez la date.',
          'Cliquez sur la fiche du match pour lancer la lecture. Vérifiez que la vidéo couvre l’entrée protocolaire, les deux demies et les cinq minutes qui suivent le coup de sifflet final.',
          'Si le match manque, si la vidéo est incomplète ou si elle ne démarre pas, <b>avisez immédiatement Sports AI</b>. Indiquez les équipes, la date et le problème. Fournissez les pièces justificatives demandées.'
        ],
        screens: ['library'],
        action: ['Joindre Sports AI', portals.help],
        tip: 'L’échéance de 48 heures commence au coup de sifflet final. Signalez tout problème dès que vous le constatez.'
      }
    ] : [
      { id: 'access', nav: 'Sports AI access', title: 'Give Sports AI access',
        intro: 'Before the first match, have your team or club administrator check Sports AI access in Veo for each team.',
        items: [
          'Open <b>Teams</b>, select your team and open <b>Members</b>. Check whether Sports AI is already a member or has a pending invitation.',
          'If an invitation is needed, click <b>+ Invite members</b>. Enter the address below in <b>Email address</b>.',
          'Change the permission from <b>Team Contributor</b> to <b>Team Editor</b>. If Veo asks for a role, choose <b>Other</b>. Veo may ask the recipient to select the role when accepting.',
          'Check the address and permissions, then click <b>Send invites</b>. Return to <b>Members</b> to check acceptance and permissions.'
        ],
        access: ['Invitation email', 'Role, if requested', 'Other', 'Permission', 'Team Editor'],
        screens: ['invitation'], paired: ['permission','editor'],
        action: ['Open Veo', portals.veo]
      },
      { id: 'record', nav: 'Veo recording', title: 'Record the entire match',
        items: [
          'Start the <b>Veo</b> camera <b>before the teams walk out</b> for the pre-match ceremony. Record the entire match.',
          'Keep recording for <b>at least 5 minutes after the final whistle</b>.',
          'Make the recording available to the correct team in Veo. In <b>Recordings</b>, open the match and check the start and end of the video.',
          'Copy the match page URL from your browser’s address bar for the PlayLab match entry.'
        ],
        screens: ['recordings'],
        tip: 'Sports AI retrieves the recording automatically once it is available in Veo. Never use YouTube or another public platform to transfer the video, even temporarily.'
      },
      { id: 'match', nav: 'Match in PlayLab', title: 'Find the match in PlayLab',
        items: [
          'Sign in with the club credentials Sports AI provided at the start of the season. Check your team and season.',
          'In <b>Games</b> (MATCHS), search by opponent or competition. Verify the date before opening an existing match.',
          'If the fixture is missing and your club has <b>Matches → Add match</b> (MATCHS → AJOUTER MATCH), use it. If that option is missing, contact <a href="mailto:info@sportsai.ca">Sports AI</a> to check access. Avoid duplicate entries.'
        ],
        screens: ['matches'],
        action: ['Open PlayLab', portals.playlab]
      },
      { id: 'data', nav: 'Match details', title: 'Enter the match details',
        items: [
          'Enter the <b>date and time</b> and identify the home and away teams.',
          'Choose <b>Ligue 1, Ligue 2 or Ligue 3</b> and paste the <b>Veo video URL</b> for this match.',
          'Enter the <b>starting eleven</b>, the <b>list of substitutions</b> and the <b>tactical formations</b>.',
          'Check the details, save the match entry and verify that the fixture appears in <b>Games</b> (MATCHS).'
        ]
      },
      { id: 'check', nav: 'Playback and help', title: 'Check playback within 48 hours',
        items: [
          'Open <b>Library → Full Games</b>. Search for the opponent and verify the match date.',
          'Select the match card to play the video. Check that it includes the walkout, both halves and at least five minutes after the final whistle.',
          'If the match is missing, incomplete or won’t play, <b>notify Sports AI immediately</b>. Include the teams, date and issue. Provide any supporting evidence requested.'
        ],
        screens: ['library'],
        action: ['Contact Sports AI', portals.help],
        tip: 'The 48-hour window starts at the final whistle. Report any issue as soon as you discover it.'
      }
    ],
    extra: fr ? {
      label: 'Facultatif', title: 'Télécharger un match dans PlayLab',
      intro: 'Le transfert de Veo à Sports AI est automatique. Téléchargez une copie si votre club en a besoin.',
      items: [
        'Dans la vue de votre équipe, ouvrez <b>Library → Full Games</b>. Cherchez l’adversaire, puis vérifiez la date et le logo.',
        'Cliquez sur la petite <b>flèche vers le bas</b> à droite de la date, en haut de la fiche. La commande <b>Download full game</b> télécharge le match complet.',
        'Ouvrez le fichier dans les téléchargements du navigateur. Vérifiez la lecture du début à la fin et gardez la copie dans un espace autorisé du club.'
      ],
      paired: ['library','card'],
      more: [
        ['Votre écran affiche les matchs de toute la ligue ?', 'Dans Library → Full Games, choisissez la saison et la compétition. Recherchez l’équipe et cliquez sur la flèche au bas de la fiche du match.', 'leagueLibrary','leagueDownload'],
        ['Télécharger une copie depuis Veo', 'Sur ordinateur, ouvrez le match dans Veo. Quand la vue Follow Cam est prête, choisissez Download → Full recording. Si le choix apparaît, sélectionnez Entire video pour conserver la mi-temps et les arrêts de jeu. Réglez le son si possible, cliquez sur Download et vérifiez le MP4.', 'veoDownload','audio']
      ],
      tip: 'Si la flèche manque, vérifiez la saison, la disponibilité de la vidéo et les droits du compte auprès de <a href="mailto:info@sportsai.ca">Sports AI</a>.',
      action: openLibrary
    } : {
      label: 'Optional', title: 'Download a match from PlayLab',
      intro: 'Sports AI imports the recording from Veo automatically. Download a copy if your club needs one.',
      items: [
        'In your team view, open <b>Library → Full Games</b>. Search for the opponent, then check the date and crest.',
        'Click the small <b>down arrow</b> beside the date at the top right of the match card. The <b>Download full game</b> control saves the entire match.',
        'Open the file from your browser’s downloads. Check the start and end of the video and keep the copy in an approved club location.'
      ],
      paired: ['library','card'],
      more: [
        ['Seeing matches for the entire league?', 'In Library → Full Games, choose the season and competition. Search for the team, then use the arrow at the bottom right of the match card.', 'leagueLibrary','leagueDownload'],
        ['Download a copy from Veo', 'On a computer, open the match in Veo. When Follow Cam is ready, choose Download → Full recording. If offered, choose Entire video to keep stoppages and half-time. Set the audio if available, click Download and check the MP4.', 'veoDownload','audio']
      ],
      tip: 'If the arrow is missing, check the season and video availability. Contact <a href="mailto:info@sportsai.ca">Sports AI</a> to confirm your account permissions.',
      action: openLibrary
    }
  };
}
