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
    members: ['Ajouter les joueurs et le personnel', spordleHelp + 'SIDFR/pages/2762741386/Enregistrement%2Bdes%2Bmembres%2Bet%2Bdu%2Bpersonnel'],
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

// The two registration paths and both languages share one club-only example.
const teamNaming = {
  example: 'AS Laval',
  fr: {
    title: 'Le nom du club seulement, dans les deux champs',
    fields: ['Nom d’équipe', 'Nom court'],
    display: 'Spordle Page affiche le nom long (Nom d’équipe). La ligue et la division sont déjà indiquées sur la page.',
    rule: 'N’ajoutez rien au nom du club. Omettez le nom et les initiales de l’entraîneur, même entre parenthèses, ainsi que la catégorie d’âge (U19, U21), le genre, la division (Division 1), la ligue et la coupe. N’utilisez ni tiret ni trait de soulignement.',
    sample: 'Exemple pour le club AS Laval', link: 'Voir les deux champs',
    reminder: 'Dans Spordle ID, inscrivez uniquement le nom du club dans Nom d’équipe et Nom court.'
  },
  en: {
    title: 'Only the club name in both fields',
    fields: ['Team name', 'Short name'],
    display: 'Spordle Page displays the full team name. The league and division already appear on the page.',
    rule: 'Leave out all extra information. No coach names or initials, even in parentheses. No age group (U19, U21), gender, division (Division 1), league or cup. Do not use dashes or underscores.',
    sample: 'Example for AS Laval', link: 'See both fields',
    reminder: 'In Spordle ID, use only the club name for both Team name and Short name.'
  }
};

const competitions = {
  lspro: {
    label: {fr: 'LS PRO', en: 'LS PRO'},
    scope: {fr: 'Ligues 1, 2, 3 et Espoirs', en: 'Ligue 1, Ligue 2, Ligue 3 and Espoirs'},
    intro: {
      fr: 'Pour les Ligues 1, 2, 3 et Espoirs, consultez d’abord la liste des équipes de votre club en 2027. Vous choisirez la division de votre équipe à l’étape 5.',
      en: 'For Ligue 1, Ligue 2, Ligue 3 and Espoirs, start with your club’s 2027 team list. You’ll choose your division in step 5.'
    },
    request: {
      fr: 'Sélectionnez <b>Ligue</b> et cherchez <b>LS PRO QC</b>. Dans <b>Compétition</b>, repérez la ligne qui correspond à la division et au genre de votre équipe. La vidéo illustre le choix de la Ligue 1 féminine.',
      en: 'Choose <b>League</b> (Ligue) and look up <b>LS PRO QC</b>. In <b>Competition</b> (Compétition), match both the division and gender to your team. The video uses the women’s Ligue 1 division as an example.'
    }
  },
  cups: {
    label: {fr: 'Coupe du Québec', en: 'Coupe du Québec'},
    scope: {fr: 'Coupe du Québec senior et Coupe des Maîtres', en: 'Coupe du Québec senior and Coupe des Maîtres'},
    intro: {
      fr: 'Gardez l’invitation de Soccer Québec à portée de main. Elle vous aidera à trouver la Coupe du Québec senior ou la Coupe des Maîtres à l’étape 5.',
      en: 'Keep your Soccer Québec invitation handy. You’ll use it in step 5 to find the Coupe du Québec senior or the Coupe des Maîtres.'
    },
    request: {
      fr: 'Selon l’invitation, ouvrez <b>Ligue</b> ou <b>Tournoi</b>. Recherchez la <b>Coupe du Québec senior</b> ou la <b>Coupe des Maîtres</b>. Si la Coupe est absente, vérifiez l’année et confirmez la période d’inscription avec Soccer Québec avant de poursuivre.',
      en: 'Use the option named in your invitation, <b>League</b> (Ligue) or <b>Tournament</b> (Tournoi). Look for <b>Coupe du Québec senior</b> or <b>Coupe des Maîtres</b>. If your Cup is missing, check the year and confirm the registration window with Soccer Québec before continuing.'
    }
  }
};

const screenshots = {
  teams: ['screens/annex-manage.jpg', 242, 294, 0, 0, 242, 294],
  add: ['screens/annex-add.jpg', 277, 271, 0, 0, 277, 271],
  names: ['screens/annex-name.jpg', 1172, 234, 0, 0, 1172, 234]
};

function spordleGuide(lang, key) {
  const c = competitions[key];
  const fr = lang === 'fr';
  const cups = key === 'cups';
  const scope = c.scope[lang];
  const requestClip = cups ? 'cups' : 'league';
  const club = teamNaming.example;
  const naming = teamNaming[lang];
  const links = ['creation', 'league', ...(cups ? ['tournament'] : []), 'roster', ...(fr ? ['members'] : [])];
  const fields = fr ? [
    ['Nom d’équipe (nom long)', club, 'Utilisez le nom du club tel quel. Si Spordle suggère un nom plus long, gardez seulement le nom du club.'],
    ['Nom court', club, 'Recopiez exactement le même nom, sans ajout ni abréviation supplémentaire.'],
    ['Catégorie', 'Choix dans le menu', 'Sélectionnez la catégorie et le genre dans ce menu. Gardez les deux champs de nom tels quels.'],
    ['Couleur à domicile', 'Marine-Blanc-Marine', 'Dans cet exemple, le chandail et les bas sont bleu marine et le short est blanc. Gardez l’ordre chandail, short, bas.'],
    ['Couleur à l’étranger', 'Blanc-Marine-Blanc', 'Pour la tenue de visite, indiquez les trois couleurs dans le même ordre.'],
    ['Saison d’activité', 'Ligue d’été', 'Assurez-vous que la fiche est bien rattachée à 2027.']
  ] : [
    ['Team name · Nom d’équipe', club, 'Use the club name as it stands. If Spordle suggests a longer name, keep only the club name.'],
    ['Short name · Nom court', club, 'Repeat the exact same club name. Do not shorten it or add anything.'],
    ['Category · Catégorie', 'Choose from the list', 'Select the category and gender here. Keep both name fields unchanged.'],
    ['Home colours', 'Navy-White-Navy', 'The example team wears a navy jersey, white shorts and navy socks. List the three colours in that order.'],
    ['Away colours', 'White-Navy-White', 'Follow the same order for the kit your team wears away from home.'],
    ['Activity period', 'Summer league · Ligue d’été', 'Check that the team record is for 2027.']
  ];
  return {
    id: 'spordle', name: 'Spordle ID', links, scope,
    title: fr ? 'Inscrire une équipe' : 'Register a team',
    intro: c.intro[lang],
    portal: [fr ? 'Ouvrir Spordle ID' : 'Open Spordle ID', portals.spordle],
    finish: fr ? 'Vous avez terminé la liste de vérification. Pour suivre votre inscription, consultez les notifications de Soccer Québec dans la fiche de votre équipe.' : 'Checklist complete. Check your team’s notifications in Spordle ID for Soccer Québec’s decision on your entry.',
    source: fr ? 'AS Laval sert d’exemple pour les deux champs de nom. Deux captures de l’annexe 2 du cahier des charges LDP et PLSJQ de 2025 montrent les menus. Les vidéos du cahier d’équipe combinent des captures de Spordle ID et des extraits de la documentation et de la formation de Spordle. Les renseignements personnels sont masqués. Les menus varient selon vos droits au club.' : 'AS Laval is the example for both name fields. Two screenshots from Annex 2 of the 2025 LDP and PLSJQ requirements show the menus. The roster videos use Spordle ID screens and excerpts from Spordle’s help and training materials. Personal details are hidden. Available menus depend on your club permissions.',
    steps: fr ? [
      { id: 'teams', help: ['password','id-access'], movies: ['teams'], title: 'Votre équipe a-t-elle déjà une fiche pour 2027 ?', nav: 'Vérifier la saison',
        items: [
          'Connectez-vous à <b>Spordle ID</b> et vérifiez que le club affiché est le vôtre. Accédez à <b>Gestion → Équipes</b>. Si vous ne voyez pas <b>Gestion</b>, ouvrez <b>Plus</b>.',
          'Au-dessus de la liste, sélectionnez l’année <b>2027</b>. Recherchez le nom du club. Lorsque plusieurs équipes portent ce nom, utilisez la catégorie, le genre et le numéro d’équipe pour repérer la bonne fiche.'
        ],
        figure: ['teams', 'Le cadre rouge indique où trouver Équipes sous Gestion.'],
        jump: ['Vous avez trouvé la bonne fiche ?', 'Vérifiez que <b>Nom d’équipe</b> et <b>Nom court</b> contiennent uniquement le même nom de club. Vérifiez la catégorie et les couleurs, puis passez à', 'l’inscription à la compétition', 5]
      },
      { id: 'add', movies: ['add'], title: 'Choisir comment ajouter l’équipe', nav: 'Créer ou reprendre',
        intro: 'Si l’équipe est absente de la liste de 2027, ouvrez <b>+ Ajouter équipe</b>. Choisissez l’option qui convient à votre club.',
        items: [
          'Pour ajouter une nouvelle équipe, utilisez <b>Créer une équipe</b>.',
          'Pour reprendre une équipe de la saison passée, utilisez <b>Roulement</b>.',
          'Pour traiter plusieurs nouvelles équipes ensemble, utilisez <b>Créer plusieurs équipes</b>.'
        ],
        figure: ['add', 'Les trois options se trouvent sous le bouton bleu Ajouter équipe.'],
        tip: 'Même règle pour le roulement et les créations multiples. Pour chaque équipe, retirez des deux champs de nom tout ajout hérité de la saison précédente. Vérifiez aussi les couleurs.'
      },
      { id: 'details', movies: ['details'], title: 'Saisir le même nom dans les deux champs', nav: 'Noms et uniformes',
        intro: 'Dans <b>Info générale</b>, saisissez le nom de votre club à l’identique dans <b>Nom d’équipe</b> (nom long) et <b>Nom court</b>. ' + naming.display + ' ' + naming.rule,
        fields, headings: ['Champ', 'Exemple et consigne'],
        figure: ['names', 'Exemple pour le club AS Laval. Les deux champs affichent exactement AS Laval.'],
        tip: 'Vérifiez l’adresse et le <b>Type d’adresse</b>. Une fois tous les champs marqués d’un astérisque remplis, sélectionnez <b>Suivant</b>.'
      },
      { id: 'create', movies: ['review'], title: 'Relire la fiche avant de la créer', nav: 'Contact et fiche',
        items: [
          'Sous <b>Contacts d’équipe</b>, indiquez la personne à joindre au club et choisissez <b>Suivant</b>. Si le contact est facultatif, vous pouvez choisir <b>Sauter cette étape</b>.',
          'Au <b>Sommaire</b>, vérifiez que les deux noms sont identiques et qu’ils contiennent seulement le nom du club. Si le nom proposé contient un ajout, choisissez <b>Modifier</b> pour le retirer. Vérifiez la catégorie, les deux uniformes et la saison séparément.',
          'Choisissez <b>Créer</b> et retrouvez la nouvelle fiche parmi les équipes du club.'
        ],
        tip: 'La fiche de 2027 est créée. À l’étape 5, vous enverrez votre demande à Soccer Québec.'
      },
      { id: 'request', help: cups ? ['cup','receipt'] : ['receipt','submit'], movies: [requestClip], title: cups ? 'Demander une place dans la Coupe choisie' : 'Inscrire l’équipe à la LS PRO', nav: cups ? 'Inscription en Coupe' : 'Inscription LS PRO',
        items: [
          'Revenez à <b>Gestion → Équipes</b>. Le numéro bleu sous le nom ouvre la fiche. Si votre demande est déjà en attente pour cette compétition, <a href="#step-6">passez à l’étape 6</a>.',
          'Dans le menu <b>Actions</b>, choisissez <b>Participer dans un(e) ligue/tournoi</b>.',
          c.request.fr,
          'Vérifiez la compétition, la division et la date limite d’inscription. Le nom de l’équipe doit rester celui du club seul. Ajoutez une note si nécessaire et sélectionnez <b>Soumettre</b>.'
        ],
        tip: 'Le message de réception confirme l’envoi. Attendez la décision de Soccer Québec dans les notifications de la fiche. Évitez de renvoyer une demande en attente. Le bouton <b>Soumettre pour approbation</b> sert au cahier d’équipe.'
      },
      { id: 'roster', help: ['member','filter','draft'], movies: ['players', 'staff', 'roster'], title: 'Qui figurera au cahier d’équipe ?', nav: 'Joueurs et personnel',
        intro: 'Ouvrez <b>Cahier d’équipe</b> dans la fiche de 2027. Avant chaque ajout, vérifiez l’identité du membre pour éviter de sélectionner un homonyme.',
        items: [
          'Sous <b>Liste de joueurs actifs</b>, cliquez sur <b>+ Ajouter Joueur</b>. Dans <b>Rechercher par nom</b>, entrez le prénom et le nom, puis cliquez sur <b>Rechercher</b>. Cochez la case à gauche de la bonne personne. Vérifiez le nombre de membres sélectionnés et cliquez sur <b>Suivant</b>. Vérifiez la position <b>Joueur</b> et cliquez sur <b>Ajouter</b>. Quand Spordle confirme l’ajout, cliquez sur <b>J’ai compris!</b>',
          'Chaque joueur peut figurer sur une seule liste active au sein du club. Pour l’ajouter à une deuxième équipe, utilisez <b>Liste de joueurs affiliés</b> si le règlement de la compétition le permet.',
          'Sous <b>Personnel de l’équipe</b>, ouvrez <b>+ Ajouter du personnel</b>. Recherchez le membre, cochez son nom et sélectionnez <b>Suivant</b>. Choisissez son rôle, par exemple adjoint, gérant ou physio, puis <b>Ajouter</b>. Une équipe peut compter au plus un entraîneur-chef.',
          'Ouvrez <b>Actions → Modifier le cahier d’équipe</b>. Dans la liste des joueurs actifs, vérifiez la <b>Position</b> et les numéros de chandail <b># Domicile</b> et <b># Visiteur</b>. Cliquez sur <b>Enregistrer</b> au bas de la page.',
          'Dans <b>Cahier d’équipe</b>, revérifiez les joueurs et le personnel. Si la compétition exige une approbation, ouvrez <b>Actions → Soumettre pour approbation</b>. Vérifiez l’équipe, puis cliquez sur <b>Soumettre pour l’approbation</b>. Si une alerte apparaît, cliquez sur la flèche à droite pour voir les renseignements à corriger. <a href="?guide=approval&amp;lang=fr">Voir la demande d’approbation et le suivi en images</a>.'
        ]
      }
    ] : [
      { id: 'teams', help: ['password','id-access'], movies: ['teams'], title: 'Is your team already on the 2027 list?', nav: 'Check the season',
        items: [
          'Sign in to <b>Spordle ID</b> and check that you’re viewing your club. Open <b>Manage → Teams</b> (Gestion → Équipes). If Manage is hidden, look under <b>More</b> (Plus).',
          'Use the year above the list to switch to <b>2027</b>. Search by club name. If several teams share that name, use the category, gender and team number to find the right record.'
        ],
        figure: ['teams', 'The red outline marks Teams (Équipes) in the Manage (Gestion) menu.'],
        jump: ['Found the right team?', 'Make sure <b>Team name</b> and <b>Short name</b> both contain only the club name. Check the category and kit colours, then go to', 'competition entry', 5]
      },
      { id: 'add', movies: ['add'], title: 'Choose how to add the team', nav: 'Create or roll over',
        intro: 'If your team is missing from the 2027 list, open <b>+ Add Team</b> (Ajouter équipe). Pick the option that fits your situation.',
        items: [
          'For one new team, use <b>Create a Team</b> (Créer une équipe).',
          'For a team returning from last season, use <b>Rollover</b> (Roulement).',
          'For several new teams at once, use <b>Create Multiple Teams</b> (Créer plusieurs équipes).'
        ],
        figure: ['add', 'The blue Ajouter équipe button opens a menu with all three options.'],
        tip: 'The same naming rule applies to rollovers and bulk creation. Remove any extras carried over from last season in both fields for each team. Check the kit colours too.'
      },
      { id: 'details', movies: ['details'], title: 'Use the same club name twice', nav: 'Names and kit',
        intro: 'In <b>General information</b> (Info générale), enter your club name exactly as it is in <b>Team name</b> and <b>Short name</b>. ' + naming.display + ' ' + naming.rule,
        fields, headings: ['Field', 'Example and instructions'],
        figure: ['names', 'For AS Laval, both fields show exactly AS Laval. The French fields are Nom d’équipe and Nom court.'],
        tip: 'Check the address and <b>Address type</b> (Type d’adresse). Complete every field marked with an asterisk, then choose <b>Next</b> (Suivant).'
      },
      { id: 'create', movies: ['review'], title: 'Review the team before you create it', nav: 'Contact and review',
        items: [
          'Under <b>Team Contacts</b> (Contacts d’équipe), enter your club contact’s details and choose <b>Next</b>. If the contact is optional, <b>Skip this step</b> (Sauter cette étape) takes you to the summary.',
          'On the <b>Summary</b> (Sommaire), check that both fields show the same club name and nothing else. Use <b>Edit</b> (Modifier) to remove any extra text. Check the category, both kits and season separately.',
          'Choose <b>Create</b> (Créer) and locate the new team in your club’s list.'
        ],
        tip: 'Your club now has a 2027 team record. Send Soccer Québec the competition entry in step 5.'
      },
      { id: 'request', help: cups ? ['cup','receipt'] : ['receipt','submit'], movies: [requestClip], title: cups ? 'Enter the Cup named in your invitation' : 'Request entry in LS PRO', nav: cups ? 'Cup entry' : 'LS PRO entry',
        items: [
          'Return to <b>Manage → Teams</b>. The blue number under the team name opens its record. If an entry is already pending for this competition, <a href="#step-6">go to step 6</a>.',
          'Open <b>Actions</b> and choose <b>Participate in a league/tournament</b> (Participer dans un(e) ligue/tournoi).',
          c.request.en,
          'Check the competition, division and deadline. The team name must still show only the club name. Add a note if needed, then choose <b>Submit</b> (Soumettre).'
        ],
        tip: 'The receipt confirms that your request went through. Wait for Soccer Québec’s decision in the team notifications. Leave pending requests in place. <b>Submit for approval</b> (Soumettre pour approbation) is for the roster.'
      },
      { id: 'roster', help: ['member','filter','draft'], movies: ['players', 'staff', 'roster'], title: 'Who goes on the roster?', nav: 'Players and staff',
        intro: 'Open <b>Roster</b> (Cahier d’équipe) on the 2027 team record. Check each person’s identity before adding them, especially when two members share a name.',
        items: [
          'Under <b>Active players</b> (Liste de joueurs actifs), choose <b>+ Add player</b> (Ajouter Joueur). In <b>Search by name</b> (Rechercher par nom), enter the player’s first and last names and click <b>Search</b> (Rechercher). Tick the box to the left of the correct name. Check the number of selected members and choose <b>Next</b> (Suivant). Check that the position is <b>Player</b> (Joueur) and click <b>Add</b> (Ajouter). When Spordle confirms the addition, click <b>J’ai compris!</b> (Got it).',
          'A player can be active on only one roster at your club. If the player already has an active spot, check the competition’s rules before using the <b>Affiliated player list</b> (Liste de joueurs affiliés) for a second team.',
          'Under <b>Team staff</b> (Personnel de l’équipe), choose <b>+ Add staff</b> (Ajouter du personnel). Find and select the member, then choose <b>Next</b>. Assign their role, such as assistant coach, manager or physio, and select <b>Add</b>. Each team may have at most one head coach.',
          'Open <b>Actions → Edit roster</b> (Modifier le cahier d’équipe). In the active player list, check each player’s <b>Position</b> and jersey numbers for home games (<b># Domicile</b>) and away games (<b># Visiteur</b>). Click <b>Save</b> (Enregistrer) at the bottom of the page.',
          'Return to <b>Roster</b> (Cahier d’équipe) and review both lists. If your competition requires roster approval, choose <b>Actions → Submit for approval</b> (Soumettre pour approbation). Check the team and confirm with <b>Soumettre pour l’approbation</b>. If a warning appears, click the arrow on the right to see what needs correcting. <a href="?guide=approval&amp;lang=en">See how to submit and track the request with screenshots</a>.'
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
    deadline: fr ? ['48 h', 'après le coup de sifflet final', 'Le club à domicile doit s’assurer que la vidéo est accessible et qu’on peut la visionner en entier dans la bibliothèque de son équipe.'] : ['48 h', 'after the final whistle', 'The full video must be available and playable in the team library by this deadline.'],
    steps: fr ? [
      { id: 'access', nav: 'Accès de Sports AI', title: 'Donner accès à Sports AI',
        intro: 'Avant le premier match, demandez à l’administrateur du club ou de l’équipe de vérifier l’accès de Sports AI pour chaque équipe dans Veo.',
        items: [
          'Ouvrez <b>Teams</b> (Équipes), choisissez votre équipe, puis ouvrez <b>Members</b> (Membres). Vérifiez si Sports AI figure déjà dans la liste ou si une invitation est en attente.',
          'Si vous devez l’inviter, cliquez sur <b>+ Invite members</b> (Inviter des membres). Saisissez l’adresse ci-dessous dans <b>Email address</b>.',
          'Dans le menu des droits d’accès, remplacez <b>Team Contributor</b> par <b>Team Editor</b> (Éditeur). Si Veo demande un rôle, choisissez <b>Other</b> (Autre). Ce choix peut apparaître à l’acceptation.',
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
