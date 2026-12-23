// The public guides have stable IDs shared by the two languages.
const guideNames = {
  spordle: {fr:'Spordle ID', en:'Spordle ID'},
  approval:{fr:'Approbation d’équipe', en:'Team approval'},
  sportsai:{fr:'Sports AI · PlayLab', en:'Sports AI · PlayLab'},
  play:    {fr:'Spordle Play', en:'Spordle Play'},
  matchday:{fr:'Jour de match', en:'Match day'},
  discipline:{fr:'Discipline', en:'Discipline'},
  faq:     {fr:'Foire aux questions', en:'FAQ'}
};
Object.assign(resources.fr, {
  approval: ['Demande d’approbation par l’association', spordleHelp + 'SIDFR/pages/4280123393/Demande%2Bd%2Bapprobation%2Bpar%2Bl%2Bassociation'],
  notifications: ['Gestion des notifications', spordleHelp + 'SIDFR/pages/2762735821/Gestion%2Bdes%2Bnotifications'],
  lineup: ['Confirmer un alignement', spordleHelp + 'UGFR/pages/5387649040/Confirmer%2Bl%2Balignement%2Bd%2Bune%2Bquipe%2Bpour%2Bun%2Bmatch%2Bdans%2BSpordle%2BPlay'],
  shortcut: ['Accéder au match depuis Spordle Page', spordleHelp + 'UGFR/pages/5387714570/Acc%2Bder%2Bl%2Balignement%2Bd%2Bun%2Bmatch%2Bdepuis%2BSpordle%2BPage']
});
Object.assign(resources.en, {
  approval: ['Team approval', spordleHelp + 'SIDEN/pages/3583148033/Team%2Bapproval'],
  notifications: ['Manage notifications', spordleHelp + 'SIDEN/pages/2762748315/Notifications%2Bmanagement'],
  lineup: ['Confirm a lineup', spordleHelp + 'UGEN/pages/5400625178/Confirm%2Ba%2Bteam%2Bs%2Blineup%2Bfor%2Ba%2Bgame%2Bin%2BSpordle%2BPlay'],
  shortcut: ['Find a game on Spordle Page', spordleHelp + 'UGEN/pages/5410160730/Access%2Ba%2Bgame%2Blineup%2Bfrom%2BSpordle%2BPage']
});
// These are full-size, flattened screenshots from the Spordle procedure.
// Both languages use the same images and the same progress keys.
for (const [name, w, h] of [
  ['actions',239,252], ['submit',541,421], ['validation',539,892],
  ['cancel-menu',248,292], ['cancel',614,479], ['email',720,497],
  ['bell',641,358], ['status',1783,791]
]) {
  screenshots['approval-' + name] = ['approval/' + name + '.png',w,h,0,0,w,h];
}
function approvalGuide(lang) {
  const fr = lang === 'fr';
  return {
    id:'approval', name:'Spordle ID', links:['approval','notifications','roster'],
    title:fr ? 'Soumettre une équipe pour approbation' : 'Submit a team for approval',
    intro:fr ? 'Votre association demande à son organisation régionale d’approuver le cahier d’équipe. Cette démarche est distincte de l’inscription à une compétition.' : 'Your association asks its regional organization to approve the team roster. This is separate from registering the team for a competition.',
    scope:fr ? 'Association · Approbation du cahier d’équipe' : 'Association · Team roster approval',
    portal:[fr ? 'Ouvrir Spordle ID' : 'Open Spordle ID',portals.spordle],
    hint:fr ? 'Les captures de Spordle montrent où cliquer. Sélectionnez une image pour l’agrandir.' : 'Select a screenshot to enlarge it. The French labels below match the original Spordle screens.',
    finish:fr ? 'Vous avez terminé la vérification. Consultez le statut de l’équipe dans Spordle ID pour connaître la décision.' : 'Checklist complete. Check the team’s status in Spordle ID for the decision.',
    source:fr ? 'Procédure et captures de Spordle ID, « Demande d’approbation par l’association ». Les noms et les numéros d’identification sont masqués.' : 'Adapted from Spordle ID’s instructions for associations requesting team approval. The original French screenshots have names and identification numbers hidden.',
    steps:fr ? [
      {id:'submit', nav:'Soumettre l’équipe', title:'Demander l’approbation du cahier d’équipe',
        intro:'Lorsque votre association a terminé d’ajouter les <a href="?guide=spordle&amp;lang=fr#step-6">joueurs, officiels d’équipe et joueurs affiliés</a>, elle peut soumettre l’équipe à son organisation régionale.',
        items:[
          'Dans le profil de l’équipe concernée, cliquez sur <b>Actions</b>. Vous pouvez aussi ouvrir <b>Gestion → Équipes</b>, cliquer sur la ligne de l’équipe au statut <b>Brouillon</b> pour ouvrir le panneau latéral droit, puis cliquer sur <b>Actions</b>.',
          'Dans les deux cas, sélectionnez <b>Soumettre pour approbation</b>.',
          'Dans la fenêtre de confirmation, vérifiez l’équipe. Vous pouvez ajouter un <b>Commentaire</b> à l’intention de votre registraire régional. Cliquez sur <b>Soumettre pour l’approbation</b>.'
        ],
        photos:[
          ['approval-actions','Dans Actions, choisissez Soumettre pour approbation.'],
          ['approval-submit','Le bouton bleu confirme l’envoi de la demande.']
        ],
        tip:'Vous pouvez soumettre une équipe avant d’ajouter les joueurs et le personnel de banc. Son statut reviendra toutefois à <b>Brouillon</b> dès que vous ajouterez des membres au cahier d’équipe.'
      },
      {id:'check', nav:'Vérifier l’envoi', title:'Vérifier l’envoi et les renseignements manquants',
        intro:'Si tous les joueurs et officiels d’équipe sont conformes, aucune autre fenêtre ne s’affiche. La demande est envoyée directement à votre organisation régionale.',
        items:[
          'Si une fenêtre signale des données incomplètes, cliquez sur la <b>flèche à droite</b> de chaque avertissement. La liste des membres concernés s’affiche et les renseignements manquants sont indiqués en rouge.',
          'Si votre fédération le permet, vous pouvez cliquer sur <b>Contourner et Soumettre pour l’approbation</b>. L’organisation provinciale ou la branche peut aussi le faire.',
          'Les joueurs ou entraîneurs dont le profil est incomplet restent <b>En attente de validation</b>. Ils figurent à la dernière page du cahier d’équipe avec le statut <b>Inactif</b>, mais comptent dans le total des joueurs actifs.'
        ],
        photos:[['approval-validation','Ouvrez chaque avertissement avec la flèche à droite.']],
        tip:'<b>Une fois la demande soumise</b>, le statut de l’équipe passe à <b>En attente d’approbation</b> et celui des membres reste <b>En attente</b>. Si vous avez contourné les validations, <b>soumettez à nouveau l’équipe</b> dès que les renseignements manquants sont ajoutés au profil du membre.'
      },
      {id:'notifications', nav:'Suivre la demande', title:'Suivre la demande par courriel et dans Spordle ID',
        items:[
          'Lorsque votre organisation provinciale ou régionale approuve, refuse ou annule la demande, vous recevez un courriel de changement de statut selon vos paramètres de notification.',
          'La notification apparaît aussi en haut de Spordle ID. Cliquez sur la <b>cloche</b>, puis sur <b>Changement de statut d’équipe</b> pour accéder à l’équipe concernée.'
        ],
        photos:[
          ['approval-email','Le courriel vous avise du changement de statut.'],
          ['approval-bell','La cloche donne accès à la notification de l’équipe.']
        ],
        action:resources.fr.notifications
      },
      {id:'status', nav:'Filtrer les équipes', title:'Afficher le statut de toutes vos équipes',
        intro:'Dans le menu <b>Équipes</b>, ouvrez le filtre <b>Statut</b>. Sélectionnez <b>En attente d’approbation</b>, <b>Brouillon</b>, <b>Approuvé</b>, <b>Refusé</b> ou <b>Annulé</b>, puis cliquez sur <b>Rechercher</b>.',
        photos:[['approval-status','Le filtre Statut et les résultats de la recherche.']],
        tip:'Le <b>X rouge</b> dans la colonne <b>En attente de validation</b> indique que des renseignements manquent pour certains membres de l’équipe. <a href="#step-2">Revoir les avertissements</a>.'
      }
    ] : [
      {id:'submit', nav:'Submit the team', title:'Request roster approval',
        intro:'Once your association has added the <a href="?guide=spordle&amp;lang=en#step-6">players, team officials and affiliated players</a>, it can submit the team to its regional organization.',
        items:[
          'Open the team profile and click <b>Actions</b>. You can also open <b>Manage → Teams</b> (Gestion → Équipes). Click the row for the team in <b>Draft</b> (Brouillon) to open the right-hand panel, then click <b>Actions</b>.',
          'In either place, choose <b>Submit for approval</b> (Soumettre pour approbation).',
          'Check the team in the confirmation window. You can add a <b>Comment</b> (Commentaire) for your regional registrar. Click <b>Submit for approval</b> (Soumettre pour l’approbation).'
        ],
        photos:[
          ['approval-actions','Choose Submit for approval from the Actions menu.'],
          ['approval-submit','The blue button confirms your request.']
        ],
        tip:'You can submit a team before adding players and bench staff. The team will return to <b>Draft</b> (Brouillon) as soon as you add members to the roster.'
      },
      {id:'check', nav:'Check the submission', title:'Check the submission and any missing information',
        intro:'If all players and team officials meet the requirements, no further window appears. Your request goes directly to your regional organization.',
        items:[
          'If a warning appears, click the <b>arrow on the right</b> of each alert. Spordle lists the members concerned and shows missing information in red.',
          'If your federation allows it, you can choose <b>Bypass and submit for approval</b> (Contourner et Soumettre pour l’approbation). The provincial organization or branch can also do this.',
          'Players or coaches with incomplete profiles remain <b>Pending validation</b> (En attente de validation). They appear as <b>Inactive</b> (Inactif) on the last page of the roster but still count toward the active player total.'
        ],
        photos:[['approval-validation','Use the arrow on the right to expand each warning.']],
        tip:'<b>After submission</b>, the team status changes to <b>Pending approval</b> (En attente d’approbation). Members remain <b>Pending</b> (En attente). If you bypassed the checks, <b>resubmit the team for approval</b> once the missing information is added to the member’s profile.'
      },
      {id:'notifications', nav:'Track the request', title:'Follow the request by email and in Spordle ID',
        items:[
          'When your provincial or regional organization approves, refuses or cancels the request, you receive an email about the change in team status according to your notification settings.',
          'The notification also appears at the top of Spordle ID. Click the <b>bell</b>, then <b>Team status change</b> (Changement de statut d’équipe) to open the team.'
        ],
        photos:[
          ['approval-email','The email tells you the team’s status has changed.'],
          ['approval-bell','The bell opens your team notifications.']
        ],
        action:resources.en.notifications
      },
      {id:'status', nav:'Filter teams', title:'View the status of all your teams',
        intro:'In <b>Teams</b> (Équipes), open the <b>Status</b> (Statut) filter. Choose <b>Pending approval</b> (En attente d’approbation), <b>Draft</b> (Brouillon), <b>Approved</b> (Approuvé), <b>Refused</b> (Refusé) or <b>Cancelled</b> (Annulé). Click <b>Search</b> (Rechercher).',
        photos:[['approval-status','The Status filter and the list of matching teams.']],
        tip:'A <b>red X</b> in the <b>Pending validation</b> (En attente de validation) column means information is missing for some team members. <a href="#step-2">Review the warnings</a>.'
      }
    ],
    extra:fr ? {
      anchor:'cancel', nav:'Annuler au besoin', label:'Facultatif', title:'Annuler une demande d’approbation',
      intro:'Pour retirer une demande déjà envoyée à votre organisation régionale ou provinciale, sélectionnez l’équipe au statut <b>En attente d’approbation</b>.',
      items:[
        'Dans le profil de l’équipe ou le panneau latéral de la liste des équipes, cliquez sur <b>Actions</b>, puis sur <b>Annuler l’approbation</b>.',
        'Dans la fenêtre de confirmation, vous pouvez ajouter un commentaire à l’intention de votre registraire régional. Pour confirmer le retrait, cliquez sur <b>Annuler l’approbation</b>.'
      ],
      photos:[
        ['approval-cancel-menu','Dans Actions, choisissez Annuler l’approbation.'],
        ['approval-cancel','Le bouton foncé Annuler l’approbation confirme le retrait.']
      ]
    } : {
      anchor:'cancel', nav:'Cancel if needed', label:'Optional', title:'Cancel an approval request',
      intro:'To withdraw a request sent to your regional or provincial organization, select the team with the status <b>Pending approval</b> (En attente d’approbation).',
      items:[
        'In the team profile or the side panel of the team list, click <b>Actions</b> and choose <b>Cancel approval</b> (Annuler l’approbation).',
        'In the confirmation window, you can add a comment for your regional registrar. To withdraw your request, click <b>Cancel approval</b> (Annuler l’approbation).'
      ],
      photos:[
        ['approval-cancel-menu','Choose Cancel approval from the Actions menu.'],
        ['approval-cancel','The dark Annuler l’approbation button confirms withdrawal.']
      ]
    }
  };
}

function playGuide(lang) {
  const fr = lang === 'fr';
  const account = 'https://myaccount.spordle.com/';
  const page = 'https://page.spordle.com/';
  return {
    id:'play', name:'Spordle Play', links:['lineup','shortcut','roster'],
    title:fr ? 'Confirmer un alignement' : 'Confirm a lineup',
    intro:fr ? 'Retrouvez votre match, choisissez les personnes qui y participent et signez la feuille dans Spordle Play.' : 'Find your game, select the players and bench staff taking part, then sign your lineup in Spordle Play.',
    scope:fr ? 'Pour les entraîneurs et le personnel de banc autorisé.' : 'For coaches and authorized bench staff.',
    portal:[fr ? 'Mon compte Spordle' : 'My Spordle Account',account],
    source:fr ? 'D’après les guides de Spordle sur la confirmation des alignements et l’accès depuis Spordle Page. La démonstration illustre les commandes sans afficher de données de membres.' : 'Based on Spordle’s guides to lineup confirmation and access from Spordle Page. The demonstration illustrates the controls without showing member records.',
    finish:fr ? 'Dernière vérification dans Spordle Play – votre côté de la feuille doit indiquer « Signé » pour ce match.' : 'One last check in Spordle Play — your side of the scoresheet should show “Signed” for this game.',
    steps: fr ? [
      {id:'access',title:'Accéder à Spordle Play',nav:'Accès et rôle',
        items:[
          'Connectez-vous à <b>Mon compte Spordle</b> avec le compte lié à votre équipe.',
          'Dans la section <b>Admin</b>, repérez <b>Spordle Play</b> et cliquez sur <b>Gérer</b>. Choisissez le soccer et la saison de la rencontre.',
          'Si le bouton manque ou si vous ne voyez pas votre équipe, demandez au club de vérifier votre rôle pour cette saison.'
        ],
        movies:['lineup']
      },
      {id:'game',title:'Ouvrir la bonne feuille de match',nav:'Match et feuille',
        items:[
          'Ouvrez <b>Matchs</b>. Filtrez la liste par date, équipe ou numéro de match. Vérifiez l’adversaire, le terrain et l’heure.',
          'Cliquez sur le match. Dans <b>Sommaire</b>, sélectionnez <b>Alignements d’équipe</b> à droite pour ouvrir <b>Feuille de match</b>.',
          'Repérez votre équipe du côté <b>Local</b> ou <b>Visiteur</b>.'
        ],
        tip:'Vous consultez déjà l’horaire dans Spordle Page ? Connectez-vous, ouvrez la rencontre, notez son numéro et cliquez sur <b>Entraîneurs</b>. Si Play ouvre votre profil, recherchez le numéro dans <b>Matchs</b>.',
        action:['Ouvrir Spordle Page',page]
      },
      {id:'selection',title:'Choisir les participants',nav:'Joueurs et personnel',
        items:[
          'Cochez les joueurs et les gardiens qui participeront à la rencontre. Les icônes de présence indiquent la disponibilité. Vérifiez les cases de sélection une à une.',
          'Sélectionnez le personnel de banc présent. Vérifiez l’admissibilité de chaque personne, les positions et les numéros de chandail portés pour ce match.',
          'Consultez les <b>Exigences d’alignement</b> au bas de la liste et corrigez les points signalés. Cliquez sur <b>Sauvegarder</b> pour reprendre le travail plus tard.'
        ],
        tip:'Si une personne manque au cahier d’équipe, demandez au club de vérifier son dossier dans <a href="?guide=spordle&amp;lang=fr#step-6">Spordle ID</a>.'
      },
      {id:'signature',title:'Signer et vérifier la confirmation',nav:'Signature',
        items:[
          'Relisez l’alignement. Lorsque toutes les exigences sont remplies, la personne autorisée clique sur <b>Signer</b>.',
          'Tracez votre signature. Utilisez <b>Effacer</b> pour recommencer au besoin, puis cliquez sur <b>Sauvegarder</b> dans la fenêtre de signature.',
          'Sur la feuille de match, vérifiez la mention <b>Signé</b> et la ligne <b>Alignement approuvé par</b> du côté de votre équipe.'
        ],
        tip:'Cette signature vaut pour ce match seulement. Pour un match de la LS PRO, préparez ensuite les <a href="?guide=matchday&amp;lang=fr#step-1">trois copies de la feuille</a>.'
      }
    ] : [
      {id:'access',title:'Open Spordle Play',nav:'Access and role',
        items:[
          'Sign in to <b>My Spordle Account</b> with the account linked to your team.',
          'Under <b>Admin</b>, find <b>Spordle Play</b> and click <b>Manage</b>. Choose soccer and the season for your game.',
          'If the button or team is missing, ask your club to check the role assigned to you for this season.'
        ],
        movies:['lineup']
      },
      {id:'game',title:'Open the correct scoresheet',nav:'Game and scoresheet',
        items:[
          'Open <b>Games</b>. Filter by date, team or game number. Check the opponent, field and kickoff time.',
          'Open the game. Under <b>Summary</b>, select <b>Team Lineups</b> on the right to open the <b>Scoresheet</b> tab.',
          'Find your team on the <b>Home</b> or <b>Away</b> side.'
        ],
        tip:'Already looking at the schedule on Spordle Page? Sign in, open the game, note its number and click <b>Coaches</b>. If Play opens your profile, search for that number under <b>Games</b>.',
        action:['Open Spordle Page',page]
      },
      {id:'selection',title:'Select the participants',nav:'Players and staff',
        items:[
          'Select the players and goalkeepers who will take part. Attendance icons show availability. Check each selection box yourself.',
          'Select the bench staff attending the game. Confirm eligibility, positions and the jersey numbers worn for this game.',
          'Review <b>Lineup Requirements</b> below the list and resolve any outstanding items. Click <b>Save</b> to keep your selections if you need to return later.'
        ],
        tip:'If someone is missing from the team roster, ask your club to check their record in <a href="?guide=spordle&amp;lang=en#step-6">Spordle ID</a>.'
      },
      {id:'signature',title:'Sign and check the confirmation',nav:'Signature',
        items:[
          'Review your lineup. Once all requirements are met, the authorized signer clicks <b>Sign</b>.',
          'Draw your signature. Use <b>Clear</b> to start again if needed, then click <b>Save</b> in the signature window.',
          'Check your side of the scoresheet for <b>Signed</b> and <b>Lineup approved by</b>.'
        ],
        tip:'Your signature covers this game only. For an LS PRO game, prepare the <a href="?guide=matchday&amp;lang=en#step-1">three copies of the scoresheet</a>.'
      }
    ]
  };
}

// All offsets are in minutes before kickoff. Half-time and post-match use the actual whistle.
const matchTiming = {
  'Ligue 1': {rooms:105, balls:90, count:4, field:60, sheets:60},
  'Ligue 2': {rooms:90, balls:75, count:3, field:45, sheets:45},
  'Ligue 3': {rooms:90, balls:60, count:3, field:30, sheets:45},
  'Espoirs': {rooms:75, balls:45, count:2, field:30, sheets:45}
};
function matchEvents(division) {
  const {rooms,balls,count,field,sheets} = matchTiming[division];
  return [
    [rooms, 'Le club receveur ouvre les trois vestiaires.', 'The host opens all three dressing rooms.'],
    [balls, 'Le club receveur dépose au moins '+count+' ballons officiels de taille 5 au vestiaire des arbitres.', 'The host delivers at least '+count+' official size 5 balls to the referees’ room.'],
    [60, 'Heure limite d’arrivée des équipes, du délégué et des arbitres.', 'Teams, the match delegate and referees must be on site.'],
    [field, 'Le terrain et les buts doivent être accessibles.', 'The full field and goals must be available.'],
    [sheets, 'Les deux équipes remettent leurs feuilles de match aux arbitres.', 'Both teams hand their scoresheets to the referees.'],
    [35, 'Les arbitres vérifient l’équipe visiteuse.', 'Referees check the away team.'],
    [34, 'Échauffement des gardiens si le terrain est prêt.', 'Goalkeepers start warming up if the field is ready.'],
    [30, 'Les arbitres vérifient l’équipe receveuse.', 'Referees check the home team.'],
    [29, 'Échauffement des autres joueurs si le terrain est prêt.', 'Other players warm up if the field is ready.'],
    [20, 'Remettez les feuilles à jour à l’annonceur, s’il y a lieu.', 'Give updated sheets to the announcer, if applicable.'],
    [9, 'Fin de l’échauffement.', 'Warm-up ends.'],
    [8, 'Les officiels font la dernière vérification du terrain.', 'Officials make the final field check.'],
    [7, 'Remplaçants et entraîneurs rejoignent la surface technique.', 'Substitutes and coaches move to the technical area.'],
    [6, 'Les titulaires se placent en rang. Les arbitres assistants vérifient l’équipement.', 'Starters line up for the assistant referees’ equipment check.'],
    [5, division === 'Espoirs' ? 'Entrée des arbitres, puis des joueurs.' : 'Entrée des arbitres et des joueurs. Veo doit déjà filmer.', division === 'Espoirs' ? 'Referees walk out, followed by the players.' : 'Referees and players walk out. Veo should already be recording.'],
    [3.5, 'Poignée de main.', 'Teams shake hands.'],
    [3, 'Tirage au sort avec les capitaines au centre du terrain.', 'Captains meet at midfield for the coin toss.'],
    [2, 'Photo des onze de départ.', 'Starting lineups pose for photos.'],
    [0.5, 'Joueurs et arbitres se préparent au coup d’envoi.', 'Players and referees get ready for kickoff.'],
    [0, 'Coup d’envoi.', 'Kickoff.']
  ].sort((a,b)=>b[0]-a[0]);
}

function matchGuide(lang) {
  const fr = lang === 'fr';
  return {
    id:'matchday', name:fr ? 'Opérations LS PRO' : 'LS PRO operations', links:['lineup','shortcut'],
    title:fr ? 'Jour de match' : 'Match day',
    intro:fr ? 'Préparez vos feuilles de match et calculez les heures à respecter, de l’ouverture des vestiaires au coup d’envoi.' : 'Prepare your scoresheets and calculate key times from the opening of the dressing rooms to kickoff.',
    scope:fr ? 'LS PRO seulement. En Coupe du Québec ou en Coupe des Maîtres, suivez les directives de Soccer Québec pour la rencontre.' : 'LS PRO only. For the Coupe du Québec or Coupe des Maîtres, follow Soccer Québec’s instructions for your game.',
    source:fr ? 'Guide des opérations de la LS PRO 2027, sections 1.7, 2, 4.1 et 6.5 et annexe 1. Le protocole officiel transmis pour le match a priorité.' : 'LS PRO 2027 Operations Guide, sections 1.7, 2, 4.1 and 6.5 and Appendix 1. Follow the official protocol issued for your game if it differs.',
    finish:fr ? 'Vérifications terminées. Conservez les documents de match dans l’espace sécurisé du club.' : 'Checks complete. Store game documents in your club’s secure workspace.',
    steps:fr ? [
      {id:'paper',title:'Préparer les feuilles avant le départ',nav:'Feuilles de match',
        items:[
          'Vérifiez le numéro du match, le lieu, le terrain, l’heure locale et l’adversaire dans l’horaire officiel. Confirmez votre <a href="?guide=play&amp;lang=fr">alignement dans Spordle Play</a>.',
          'Inscrivez au plus <b>18 joueurs</b>. Identifiez le onze de départ et signalez les retards aux arbitres. Tout ajout doit être autorisé avant le coup de sifflet initial et respecter les règles d’admissibilité.',
          'Chaque équipe imprime <b>trois copies identiques</b> de sa feuille officielle à partir de Spordle. Prévoyez une copie pour les arbitres, une pour l’annonceur terrain et une pour la webdiffusion.'
        ],
        tip:'Le bouton « Imprimer / PDF » de ce guide imprime votre aide-mémoire. Imprimez la feuille officielle dans Spordle.'
      },
      {id:'clock',title:'Calculer le décompte d’avant-match',nav:'Décompte horaire',
        intro:'Choisissez votre ligue et entrez l’heure locale prévue du coup d’envoi. Les heures du tableau se mettent à jour sur cet appareil.',
        clock:true,
        tip:'Le club receveur imprime et affiche le décompte officiel dans chaque vestiaire. Confirmez les horaires auprès du délégué en cas de changement.'
      },
      {id:'venue',title:'Accueillir les équipes et les arbitres',nav:'Terrain et vestiaires',
        items:[
          'Le club receveur réserve trois vestiaires privés et distincts aux deux équipes et aux arbitres. Il donne accès au terrain complet, y compris aux buts, aux heures indiquées.',
          'Remettez les ballons officiels aux arbitres dans leur vestiaire. Gardez des ballons distincts pour l’échauffement.',
          'En Ligues 1, 2 et 3, le club receveur démarre la caméra Veo <b>avant l’entrée protocolaire</b>. Vérifiez que la caméra enregistre.'
        ]
      },
      {id:'halftime',title:'Chronométrer la mi-temps',nav:'Mi-temps',
        intro:'Lancez les <b>15 minutes</b> de pause au coup de sifflet réel de fin de première demie. Les joueurs et les arbitres doivent être prêts après 14 minutes. À la reprise, tout joueur absent ou non contrôlé est rayé de la feuille et ne peut plus participer.'
      },
      {id:'after',title:'Clore la rencontre',nav:'Après le match',
        items:[
          'Le club receveur laisse les vestiaires accessibles pendant au moins <b>30 minutes</b> après le match.',
          'En Ligues 1, 2 et 3, filmez encore <b>au moins 5 minutes</b> après le coup de sifflet final. Vérifiez dans les <b>48 heures</b> que le match complet est lisible dans <a href="?guide=sportsai&amp;lang=fr#step-5">PlayLab</a>.',
          'Signalez immédiatement une vidéo absente ou incomplète à <a href="mailto:info@sportsai.ca">Sports AI</a>.'
        ]
      }
    ] : [
      {id:'paper',title:'Prepare the scoresheets before leaving',nav:'Scoresheets',
        items:[
          'Check the official schedule for the game number, venue, field, local time and opponent. Confirm your <a href="?guide=play&amp;lang=en">lineup in Spordle Play</a>.',
          'List a maximum of <b>18 players</b>. Identify the starting eleven and tell the referees about any late arrivals. Additions require approval before the opening whistle and must meet eligibility rules.',
          'Each team prints <b>three identical copies</b> of its official scoresheet from Spordle. Provide one for the referees, one for the stadium announcer and one for the webcast crew.'
        ],
        tip:'The Print / PDF button here prints this checklist. Print the official scoresheet in Spordle.'
      },
      {id:'clock',title:'Calculate the pre-match countdown',nav:'Kickoff countdown',
        intro:'Select your division and enter the scheduled local kickoff time. The table updates on this device.',
        clock:true,
        tip:'The host prints and posts the official countdown in each dressing room. Confirm any changes with the match delegate.'
      },
      {id:'venue',title:'Welcome the teams and referees',nav:'Field and facilities',
        items:[
          'The host provides three separate, private dressing rooms for the two teams and the referees. Make the entire field, including both goals, available at the time shown.',
          'Deliver the official match balls to the referees’ room. Keep separate balls for warm-up.',
          'In Ligues 1, 2 and 3, the host starts the Veo camera <b>before the teams walk out</b>. Check that the camera is recording.'
        ]
      },
      {id:'halftime',title:'Time the half-time break',nav:'Half-time',
        intro:'Start the <b>15-minute</b> break when the referee actually blows the whistle to end the first half. Players and referees must be ready after 14 minutes. At the restart, any player still absent or unchecked is removed from the scoresheet and cannot take part.'
      },
      {id:'after',title:'Wrap up after the final whistle',nav:'After the game',
        items:[
          'The host keeps the dressing rooms open for at least <b>30 minutes</b> after the game.',
          'In Ligues 1, 2 and 3, keep filming for <b>at least 5 minutes</b> after the final whistle. Check within <b>48 hours</b> that the full game plays in <a href="?guide=sportsai&amp;lang=en#step-5">PlayLab</a>.',
          'Report missing or incomplete footage to <a href="mailto:info@sportsai.ca">Sports AI</a> immediately.'
        ]
      }
    ]
  };
}

const statementForm = 'https://form.jotform.com/260494188848271';
Object.assign(resources.fr, {
  statement: ['Version des faits du membre', statementForm],
  clipAccess: ['Vérifier l’accès à la vidéo', veoHelp + 'fr/articles/40035624660113-G%C3%A9rer-les-param%C3%A8tres-de-confidentialit%C3%A9-de-votre-Clubhouse-et-de-vos-enregistrements'],
  createClip: ['Créer un extrait dans Veo', veoHelp + 'fr/articles/4454306853905-Comment-cr%C3%A9er-des-extraits-marquer-des-joueurs-et-ajouter-des-commentaires-dans-le-Veo-Editor'],
  saveClip: ['Télécharger un extrait de Veo', veoHelp + 'fr/articles/4520551312017-Comment-t%C3%A9l%C3%A9charger-des-clips-individuels-depuis-tes-enregistrements-Veo']
});
Object.assign(resources.en, {
  statement: ['Member’s statement form (French)', statementForm],
  clipAccess: ['Check video access', veoHelp + 'en-us/articles/40035624660113-How-to-manage-your-Clubhouse-and-recording-privacy-settings'],
  createClip: ['Create a Veo clip', veoHelp + 'en-us/articles/4454306853905-How-to-create-clips-tag-players-and-add-comments-in-the-Veo-Editor'],
  saveClip: ['Download a Veo clip', veoHelp + 'en-us/articles/4520551312017-How-to-download-individual-clips-from-your-Veo-recordings']
});

function disciplineGuide(lang) {
  const fr = lang === 'fr';
  const form = [fr ? 'Ouvrir le formulaire' : 'Open form in French', statementForm];
  return {
    id:'discipline', name:'Discipline', links:['statement','createClip','saveClip','clipAccess'],
    title:fr ? 'Version des faits du membre' : 'Member’s statement',
    intro:fr ? 'Après un carton rouge direct ou une expulsion pour un deuxième carton jaune, transmettez votre version des faits à votre club. Un dirigeant autorisé signe le formulaire et l’envoie à Soccer Québec.' : 'After a straight red card or a sending-off for a second yellow, give your account to your club. An authorized club official signs the form and submits it to Soccer Québec.',
    scope:fr ? 'Membre expulsé et dirigeant du club' : 'Sent-off member and club official',
    portal:form,
    deadline:fr ? ['24 h', 'après la fin du match', 'Le club a 24 heures pour soumettre le formulaire. Remettez votre récit dès le coup de sifflet final, sans attendre la vidéo.'] : ['24 h', 'after the match ends', 'The club must submit the form within 24 hours. Send your account at the final whistle, even if the video is still pending.'],
    source:fr ? 'Soccer Québec, Procédures relatives aux suspensions additionnelles, avril 2026, art. 5 et 6.1.2. Le comité examine la version du membre et le rapport de l’arbitre.' : 'Soccer Québec, Procédures relatives aux suspensions additionnelles, April 2026, sections 5 and 6.1.2. The committee reviews the member’s statement alongside the referee’s report.',
    finish:fr ? 'Vérifiez que le dirigeant a reçu la confirmation d’envoi du formulaire. Les coches de ce guide ne transmettent rien à Soccer Québec.' : 'Check that the official saw the form’s submission confirmation. Ticking these steps does not send anything to Soccer Québec.',
    steps:fr ? [
      {id:'account',title:'Décrire l’incident',nav:'Récit du membre',
        intro:'Le comité évalue si des matchs de suspension doivent s’ajouter. Le carton et la suspension automatique restent en vigueur.',
        items:[
          'Précisez la minute de jeu, le lieu et les personnes en cause. Décrivez dans l’ordre ce que vous avez vu, entendu et fait.',
          'Transmettez en privé au dirigeant votre récit, votre numéro de membre Spordle ID à huit chiffres et vos coordonnées.'
        ]},
      {id:'footage',title:'Isoler la séquence vidéo',nav:'Extrait vidéo',
        intro:'Repérez l’incident dans l’enregistrement de Veo ou d’une autre caméra. Gardez quelques secondes avant et après le geste. Notez le début et la fin de la séquence sur la vidéo du match.',
        tip:'<b>Exemple</b> · De <b>00:37:12</b> à <b>00:37:34</b> sur la vidéo. Limitez les extraits à l’incident visé par le rapport.',
        qa:[['Comment créer un extrait dans Veo ?', 'Ouvrez le match et placez le curseur au début de la séquence. Cliquez sur <b>+</b>, puis sur <b>Nouveau clip</b> ou <b>Créer un clip</b>. Choisissez une étiquette, ajustez la durée et la visibilité, puis cliquez sur <b>Enregistrer</b>. Dans <b>Clips</b>, ouvrez le menu <b>⋮</b> de l’extrait et choisissez <b>Télécharger</b>.']],
        action:['Ouvrir Veo',portals.veo]},
      {id:'evidence',title:'Remplir le formulaire et joindre la vidéo',nav:'Formulaire et vidéo',
        items:[
          'Sélectionnez le club et la compétition, puis la division si elle apparaît. Inscrivez les renseignements du membre, la date, le numéro du match et l’heure du coup d’envoi.',
          'Dans <b>Version des faits du membre</b>, reproduisez fidèlement le récit du membre.',
          'Collez le lien de la vidéo Veo ou de l’autre caméra dans <b>Hyperlien de la vidéo</b>. Précisez les temps dans <b>Début - fin de l’événement</b> pour chaque séquence (jusqu’à trois).',
          'Cliquez sur <b>Parcourir les fichiers</b> pour joindre l’extrait MP4. Attendez la fin du téléversement.'
        ],
        tip:'<b>Limite par fichier · 10 854 Ko (environ 10,6 Mo).</b> Au-delà, utilisez le lien et les temps précis. Vérifiez l’accès du comité. Si le match est privé, partagez seulement l’extrait par un lien sécurisé.',
        action:form},
      {id:'submit',title:'Signer et soumettre',nav:'Signature et envoi',
        intro:'L’envoi est réservé à la direction générale, technique ou sportive du club ou à une personne déléguée aux compétitions.',
        items:[
          'Relisez les deux déclarations et cochez-les si elles sont exactes. Inscrivez votre nom, votre courriel et votre fonction au club.',
          'Signez, cliquez sur <b>Soumettre</b> et conservez la confirmation d’envoi.'
        ],
        qa:[['Et si le club souhaite faire appel ?', 'L’appel porte sur le nombre de matchs additionnels. Le dirigeant dispose de 48 heures après l’envoi de la décision pour déposer l’appel par courriel auprès du responsable du comité d’appel et acquitter les frais.']]}
    ] : [
      {id:'account',title:'Describe the incident',nav:'Member’s account',
        intro:'The committee decides whether to add games to the suspension. The card and automatic suspension remain in effect.',
        items:[
          'Give the match minute, location and people involved. Describe what you saw, heard and did in the order it happened.',
          'Send your account, eight-digit Spordle ID member number and contact details privately to the club official.'
        ]},
      {id:'footage',title:'Clip the incident',nav:'Video clip',
        intro:'Find the incident in Veo or another camera recording. Include a few seconds before and after the action. Note the start and end times on the original match video.',
        tip:'<b>Example</b> · From <b>00:37:12</b> to <b>00:37:34</b> on the recording. Include only footage of the incident in the report.',
        qa:[['How do I create a Veo clip?', 'Open the match and move the playhead to the start of the sequence. Select <b>+</b>, then <b>New Clip</b> or <b>Create Clip</b>. Choose a tag, adjust the duration and visibility, then select <b>Save</b>. In <b>Clips</b>, open the clip’s <b>⋮</b> menu and select <b>Download</b>.']],
        action:['Open Veo',portals.veo]},
      {id:'evidence',title:'Complete the form and attach the clip',nav:'Form and footage',
        items:[
          'Select the club and competition, then the division if shown. Enter the member’s details, match date, match number and kickoff time.',
          'In <b lang="fr">Version des faits du membre</b>, enter the member’s own account accurately.',
          'Paste the link to the Veo or other camera recording in <b lang="fr">Hyperlien de la vidéo</b>. Enter the start and end times for each sequence under <b lang="fr">Début - fin de l’événement</b> (up to three sequences).',
          'Click <b lang="fr">Parcourir les fichiers</b> to attach the MP4 clip. Wait for the upload to finish.'
        ],
        tip:'<b>File limit · 10,854 KB (about 10.6 MB) each.</b> For larger clips, use the link and timestamps. Check that the committee has access. If the match is private, share only the clip through a secure link.',
        action:form},
      {id:'submit',title:'Sign and submit',nav:'Signature and submission',
        intro:'Only the club’s general manager, technical director, sporting director or competitions delegate may submit the form.',
        items:[
          'Read both declarations and check them if accurate. Enter your name, email and role at the club.',
          'Sign, click <b lang="fr">Soumettre</b> and keep the submission confirmation.'
        ],
        qa:[['What if the club wants to appeal?', 'An appeal concerns the number of additional games. Within 48 hours of the decision being sent, the club official must email the appeal to the appeals committee contact and pay the fee.']]}
    ]
  };
}

function faqGuide(lang) {
  const fr = lang === 'fr';
  const question = (q,a,id,step,label) => [q, a + ' <a href="?guide=' + id + '&amp;lang=' + lang + step + '">' + label + '</a>'];
  const cups = '&amp;competition=cups#step-5';
  return {
    id:'faq', name:fr ? 'Aide aux clubs' : 'Club support', links:['creation','league','roster','lineup','playlab'],
    title:fr ? 'Foire aux questions' : 'Frequently asked questions',
    intro:fr ? 'Sélectionnez une question pour afficher la réponse et le lien vers l’étape correspondante.' : 'Select a question to see the answer and jump to the relevant step.',
    scope:fr ? 'Inscription, alignements, jour de match, vidéos et discipline.' : 'Registration, lineups, match day, video and discipline.',
    source:fr ? 'Consultez les ressources de Spordle et le Guide des opérations de la LS PRO 2027 pour en savoir plus. Si votre question concerne le dossier d’un membre, écrivez en privé au responsable de votre club.' : 'For more detail, see the Spordle resources and the LS PRO 2027 Operations Guide. Contact your club administrator privately about individual membership records.',
    steps:fr ? [
      {id:'registration',title:'Inscription dans Spordle ID',nav:'Inscription',qa:[
        question('Que faut-il inscrire dans Nom d’équipe et Nom court ?', 'Le nom du club seulement, sans aucune modification. Pour AS Laval, écrivez <b>AS Laval</b> dans chacun des deux champs, y compris après un roulement. ' + teamNaming.fr.rule, 'spordle','#step-3','Voir l’exemple'),
        question('Comment distinguer deux équipes si elles ont le même nom ?', teamNaming.fr.display + ' Dans Spordle ID, vérifiez le numéro d’équipe et la catégorie. Sélectionnez la compétition et la division à l’inscription, sans les ajouter au nom.', 'spordle','#step-5','Choisir la compétition'),
        question('Je retrouve mon équipe en 2027. Quelle est la suite ?', 'Ouvrez la fiche avec le numéro bleu. Retirez tout ajout au nom du club dans les deux champs. Vérifiez la catégorie, les couleurs et le statut de la demande pour la compétition visée.', 'spordle','#step-5','Passer à l’inscription'),
        question('Ma Coupe ne figure pas dans le menu. Où chercher ?', 'La Coupe du Québec senior et la Coupe des Maîtres partagent le même guide. Vérifiez que vous avez choisi 2027 dans Spordle ID et que le menu Ligue ou Tournoi correspond à votre invitation. Si la Coupe reste introuvable, confirmez les dates d’inscription avec Soccer Québec.', 'spordle',cups,'Voir l’inscription en Coupe'),
        question('J’ai reçu un accusé de réception. Mon équipe est-elle acceptée ?', 'L’accusé confirme l’envoi. Tant que la demande est en attente, inutile de la renvoyer. Soccer Québec communique sa décision dans les notifications de la fiche.', 'spordle','#step-5','Vérifier l’envoi'),
        question('Quand utiliser Soumettre pour approbation ?', 'Cette commande envoie le cahier d’équipe lorsque la compétition exige son approbation. Pour inscrire l’équipe à une compétition, utilisez d’abord Participer dans un(e) ligue/tournoi, puis Soumettre.', 'approval','#step-1','Soumettre le cahier pour approbation'),
        question('Pourquoi un X rouge apparaît-il à côté de mon équipe ?', 'Des renseignements manquent au profil de certains membres. Si vous avez contourné les validations, soumettez à nouveau l’équipe une fois les profils complétés.', 'approval','#step-2','Vérifier les avertissements'),
        question('Comment retirer ma demande d’approbation ?', 'Dans le menu Actions de l’équipe, sélectionnez Annuler l’approbation. Confirmez le retrait dans la fenêtre qui s’ouvre.', 'approval','#cancel','Voir les deux boutons'),
        question('Un joueur de notre club peut-il figurer sur deux listes actives ?', 'Non. Une seule équipe du club peut l’inscrire comme joueur actif. Pour une deuxième équipe, vérifiez si le règlement permet de l’ajouter comme joueur affilié.', 'spordle','#step-6','Vérifier les listes')
      ]},
      {id:'play',title:'Cahier d’équipe et alignement',nav:'Alignement',qa:[
        question('Quelle est la différence entre ID, Page et Play ?', 'Le club gère les équipes et les membres dans Spordle ID. Spordle Page affiche l’horaire et le classement. Le personnel autorisé confirme l’alignement du match dans Spordle Play.', 'play','#step-1','Accéder à Play'),
        question('Un joueur ou un membre du personnel manque. Que faire ?', 'Vérifiez d’abord la saison, le match et le côté de l’équipe. Demandez ensuite au club de vérifier le cahier d’équipe et l’admissibilité de la personne dans Spordle ID.', 'spordle','#step-6','Vérifier le cahier'),
        question('Pourquoi le bouton Signer est-il grisé ?', 'Consultez les exigences sous la liste. Cochez les participants, y compris les gardiens. Si les exigences sont remplies, demandez au club de vérifier vos droits.', 'play','#step-3','Vérifier les exigences'),
        question('J’ai cliqué sur Sauvegarder. L’alignement est-il signé ?', 'La sauvegarde des choix conserve le travail en cours. Cliquez sur Signer, tracez votre signature et sauvegardez-la. Vérifiez la mention Signé pour votre équipe.', 'play','#step-4','Confirmer la signature')
      ]},
      {id:'day',title:'Le jour du match en LS PRO',nav:'Jour de match',qa:[
        question('Combien de feuilles faut-il imprimer ?', 'Chaque équipe apporte trois copies identiques de la feuille Spordle, destinées aux arbitres, à l’annonceur terrain et à la webdiffusion.', 'matchday','#step-1','Préparer les feuilles'),
        question('À quelle heure remettre les feuilles aux arbitres ?', 'Au plus tard 60 minutes avant le coup d’envoi en Ligue 1 et 45 minutes avant en Ligues 2, 3 et Espoirs.', 'matchday','#step-2','Calculer les heures')
      ]},
      {id:'video',title:'Veo et Sports AI',nav:'Veo et PlayLab',qa:[
        question('Faut-il téléverser la vidéo manuellement ?', 'Le transfert depuis Veo est automatique une fois les bons droits accordés à Sports AI. Vérifiez l’accès pour chaque équipe et complétez la fiche PlayLab.', 'sportsai','#step-1','Configurer Veo'),
        question('Où se trouve la flèche de téléchargement dans PlayLab ?', 'Dans Library → Full Games, ouvrez la vue de l’équipe. La flèche se trouve en haut de la fiche, à droite de la date. Dans la vue de ligue, regardez au bas de la fiche.', 'sportsai','#download','Voir les captures'),
        question('Le match est absent ou la vidéo est incomplète. Qui joindre ?', 'Avisez immédiatement <a href="mailto:info@sportsai.ca">info@sportsai.ca</a>. Indiquez la date, les équipes et le problème. En Ligues 1, 2 et 3, le club receveur doit vérifier la lecture intégrale dans les 48 heures suivant le coup de sifflet final.', 'sportsai','#step-5','Vérifier la lecture')
      ]},
      {id:'discipline',title:'Discipline',nav:'Discipline',qa:[
        question('Qui transmet la version des faits après une expulsion ?', 'Le membre remet son récit à un dirigeant autorisé du club. Le club a <b>24 heures après la fin du match</b> pour soumettre le formulaire, que l’expulsion découle d’un carton rouge direct ou d’un deuxième carton jaune.', 'discipline','#step-1','Préparer la version des faits'),
        question('Quel extrait vidéo transmettre ?', 'Isolez l’incident et les secondes qui le précèdent et le suivent. Joignez l’extrait et indiquez les temps de début et de fin de la séquence sur la vidéo du match.', 'discipline','#step-2','Préparer la vidéo')
      ]}
    ] : [
      {id:'registration',title:'Spordle ID registration',nav:'Registration',qa:[
        question('What belongs in Team name and Short name?', 'Only the club name, exactly as written. For AS Laval, enter <b>AS Laval</b> in both fields, including after a rollover. ' + teamNaming.en.rule, 'spordle','#step-3','See the example'),
        question('How can I tell teams apart if their names are identical?', teamNaming.en.display + ' In Spordle ID, check the team number and category. Select the competition and division when you request entry. Keep both out of the name.', 'spordle','#step-5','Choose the competition'),
        question('I found our team in the 2027 list. What comes next?', 'Open the record using the blue team number. Remove any extra text from both name fields. Check the category, kit colours and entry status for your competition.', 'spordle','#step-5','Go to competition entry'),
        question('My Cup is missing from the menu. Where should I look?', 'The Coupe du Québec senior and Coupe des Maîtres share one guide. Select 2027 in Spordle ID, then check whether your invitation points to League or Tournament. If the Cup is still missing, confirm the registration dates with Soccer Québec.', 'spordle',cups,'See the Cup instructions'),
        question('I received a confirmation. Has my team been accepted?', 'A receipt means the entry reached Soccer Québec. Leave a pending request in place and check the team notifications for the decision.', 'spordle','#step-5','Check your entry'),
        question('When do I use Submit for approval?', 'This sends your roster for review when the competition requires it. To enter the competition itself, choose Participate in a league/tournament and then Submit.', 'approval','#step-1','Submit the roster for approval'),
        question('Why is there a red X next to my team?', 'Some member profiles are missing information. If you bypassed validation, resubmit your team once the profiles are complete.', 'approval','#step-2','Review the warnings'),
        question('How do I withdraw an approval request?', 'Open the team’s Actions menu and select Cancel approval. Confirm the withdrawal in the window that opens.', 'approval','#cancel','See both buttons'),
        question('Can a player be on two active rosters at our club?', 'No. Only one team at your club may list the player as active. Check the competition rules to see whether a second team may add that player as an affiliate.', 'spordle','#step-6','Check the lists')
      ]},
      {id:'play',title:'Rosters and lineups',nav:'Lineups',qa:[
        question('What is the difference between ID, Page and Play?', 'Clubs manage teams and members in Spordle ID. Spordle Page shows schedules and standings. Authorized staff confirm the lineup for each game in Spordle Play.', 'play','#step-1','Open Play'),
        question('What if a player or staff member is missing?', 'Check the season, game and side of the scoresheet. Then ask your club to check the roster and the person’s eligibility in Spordle ID.', 'spordle','#step-6','Check the roster'),
        question('Why is the Sign button disabled?', 'Review the requirements below the list. Select all participants, including goalkeepers. If all requirements are met, ask your club to check your permissions.', 'play','#step-3','Review requirements'),
        question('I clicked Save. Is my lineup signed?', 'Saving your selections keeps your work in progress. Click Sign, draw your signature and save it. Check that your team’s status reads Signed.', 'play','#step-4','Confirm your signature')
      ]},
      {id:'day',title:'LS PRO match day',nav:'Match day',qa:[
        question('How many scoresheets should we print?', 'Each team brings three identical copies of its Spordle scoresheet for the referees, the stadium announcer and the webcast crew.', 'matchday','#step-1','Prepare the sheets'),
        question('When are the scoresheets due?', 'Hand them to the referees at least 60 minutes before kickoff in Ligue 1 and 45 minutes before kickoff in Ligue 2, Ligue 3 and Espoirs.', 'matchday','#step-2','Calculate your times')
      ]},
      {id:'video',title:'Veo and Sports AI',nav:'Veo and PlayLab',qa:[
        question('Do we need to upload the video manually?', 'Veo transfers the recording automatically once Sports AI has the correct permissions. Check access for each team and complete the game details in PlayLab.', 'sportsai','#step-1','Set up Veo'),
        question('Where is the PlayLab download arrow?', 'Under Library → Full Games in the team view, look at the top of the game card to the right of the date. In the league view, look at the bottom of the card.', 'sportsai','#download','See screenshots'),
        question('Who can help with a missing or incomplete video?', 'Contact <a href="mailto:info@sportsai.ca">info@sportsai.ca</a> immediately with the game date, teams and issue. In Ligues 1, 2 and 3, the host must check full playback within 48 hours of the final whistle.', 'sportsai','#step-5','Verify playback')
      ]},
      {id:'discipline',title:'Discipline',nav:'Discipline',qa:[
        question('Who submits the statement after a sending-off?', 'The member gives their account to an authorized club official. The club must submit the form <b>within 24 hours after the match ends</b> for a straight red or a sending-off after a second yellow.', 'discipline','#step-1','Prepare the statement'),
        question('What video should we provide?', 'Clip the incident with a few seconds before and after it. Attach the clip and give the start and end times on the match recording.', 'discipline','#step-2','Prepare the clip')
      ]}
    ]
  };
}
