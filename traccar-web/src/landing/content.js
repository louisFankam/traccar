const fr = {
  nav: {
    features: 'Fonctionnalités',
    how: 'Comment ça marche',
    supported: 'Boîtiers compatibles',
    faq: 'Questions',
  },
  login: 'Se connecter',
  register: 'Créer un compte gratuit',
  hero: {
    title: 'Suivez toute votre flotte en direct. Gratuitement.',
    text: "SoamTrack localise vos véhicules sur la carte, garde l'historique de leurs trajets et vous prévient quand l'un d'eux sort d'une zone. Il fonctionne avec la plupart des boîtiers GPS du marché.",
    note: 'Sans abonnement, sans carte bancaire, nombre de véhicules illimité.',
  },
  preview: {
    vehicles: 'Véhicules',
    online: 'En ligne',
    offline: 'Hors ligne',
    moving: 'En mouvement',
    speed: 'Vitesse',
    names: ['Camion 04', 'Moto TA 382', 'Pick-up 11', 'Livraison 07'],
    selected: 'Livraison 07',
    place: 'Conakry, Kaloum',
  },
  features: {
    title: 'Tout ce qu’il faut pour savoir où sont vos véhicules',
    items: [
      {
        title: 'Position en direct',
        text: 'Voyez où se trouve chaque véhicule, à quelle vitesse il roule et s’il est en ligne, mis à jour en temps réel.',
      },
      {
        title: 'Historique des trajets',
        text: 'Rejouez un trajet sur la carte et consultez les arrêts, les distances et les durées.',
      },
      {
        title: 'Zones et alertes',
        text: 'Dessinez une zone et recevez une alerte à chaque entrée ou sortie, dans l’application ou par e-mail.',
      },
      {
        title: 'Rapports',
        text: 'Trajets, arrêts, résumés et événements pour chaque véhicule, exportables en tableur.',
      },
      {
        title: 'Équipe et droits',
        text: 'Invitez vos collègues, regroupez les véhicules par flotte et choisissez ce que chacun peut faire.',
      },
      {
        title: 'Tous les boîtiers',
        text: 'Plus de 200 protocoles GPS sont pris en charge : Teltonika, Concox, Queclink, JT808 et bien d’autres.',
      },
    ],
  },
  how: {
    title: 'En route en trois étapes',
    items: [
      {
        title: 'Créez votre compte',
        text: 'Nom de votre société, e-mail et mot de passe. Il faut deux minutes.',
      },
      {
        title: 'Ajoutez vos véhicules',
        text: 'Saisissez le nom et l’IMEI du boîtier, puis faites-le pointer vers SoamTrack avec l’adresse et le port indiqués.',
      },
      {
        title: 'Suivez-les sur la carte',
        text: 'Les positions apparaissent dès que le boîtier se connecte. Aucune installation côté ordinateur.',
      },
    ],
  },
  free: {
    title: 'Gratuit, sans conditions cachées',
    text: 'Pas d’essai qui expire, pas de carte bancaire demandée, pas de limite sur le nombre de véhicules. Vous payez seulement la carte SIM de vos boîtiers.',
  },
  faq: {
    title: 'Questions fréquentes',
    items: [
      {
        q: 'Est-ce vraiment gratuit ?',
        a: 'Oui. Il n’y a ni abonnement, ni carte bancaire, ni limite sur le nombre de véhicules.',
      },
      {
        q: 'Quels boîtiers GPS fonctionnent ?',
        a: 'La plupart. Plus de 200 protocoles sont reconnus, dont Teltonika, Concox et GT06, Queclink et JT808. Si votre boîtier envoie ses positions par internet avec une SIM data, il peut se connecter.',
      },
      {
        q: 'Comment connecter mon boîtier ?',
        a: 'Ajoutez le véhicule avec l’IMEI du boîtier, puis envoyez au boîtier la commande SMS de changement de serveur avec l’adresse de SoamTrack et le port de son protocole. Le manuel du boîtier donne la syntaxe exacte.',
      },
      {
        q: 'Mes véhicules sont-ils visibles par d’autres sociétés ?',
        a: 'Non. Chaque compte ne voit que les véhicules qui lui sont rattachés.',
      },
      {
        q: 'Y a-t-il une application mobile ?',
        a: 'Le site fonctionne sur téléphone et peut être installé sur l’écran d’accueil comme une application.',
      },
    ],
  },
  cta: {
    title: 'Prêt à voir vos véhicules sur la carte ?',
    text: 'Créez votre compte et ajoutez votre premier véhicule en quelques minutes.',
  },
  supported: {
    title: 'Boîtiers GPS compatibles',
    intro: (models, protocols) =>
      `SoamTrack reconnaît ${protocols} protocoles et ${models} modèles de boîtiers. Cherchez le vôtre par marque, modèle ou protocole.`,
    search: 'Rechercher une marque, un modèle ou un protocole',
    tabs: { models: 'Modèles', protocols: 'Protocoles' },
    columns: { model: 'Modèle', protocol: 'Protocole', port: 'Port', devices: 'Modèles' },
    results: (count) => `${count} ${count > 1 ? 'résultats' : 'résultat'}`,
    empty:
      'Aucun résultat. Beaucoup de boîtiers vendus sous une autre marque utilisent un protocole de la liste : essayez de chercher par protocole.',
    range: (from, to, total) => `${from} à ${to} sur ${total}`,
    perPage: 'Par page',
    all: 'Tous',
    page: 'Page',
    howTitle: 'Pour connecter votre boîtier',
    howText: (host) =>
      `Réglez le serveur du boîtier sur ${host} et le port indiqué dans la colonne Port. Le manuel du boîtier donne la commande SMS pour le faire.`,
    source: 'Liste établie à partir du projet open source Traccar (traccar.org/devices).',
    back: 'Retour à l’accueil',
  },
  footer: { rights: 'Tous droits réservés.' },
  auth: {
    panelTitle: 'Tous vos véhicules, sur une seule carte.',
    panelPoints: ['Position en direct', 'Historique des trajets', 'Alertes de zone'],
    loginTitle: 'Content de vous revoir',
    loginSubtitle: 'Connectez-vous pour suivre vos véhicules.',
    forgot: 'Mot de passe oublié ?',
    noAccount: 'Pas encore de compte ?',
    createAccount: 'Créer un compte',
    haveAccount: 'Déjà un compte ?',
    back: 'Retour à la connexion',
    invalid: 'E-mail ou mot de passe incorrect',
    registerTitle: 'Créez votre compte gratuit',
    registerSubtitle: 'Il faut deux minutes. Aucune carte bancaire demandée.',
    adminTitle: 'Créez le compte administrateur',
    adminSubtitle: 'Ce premier compte gère tout le serveur.',
    company: 'Nom de la société',
    phone: 'Téléphone',
    fleetSize: 'Nombre de véhicules',
    fleetOptions: ['1 à 5', '6 à 20', '21 à 50', 'Plus de 50'],
    passwordHint: '8 caractères minimum',
    resetTitle: 'Mot de passe oublié',
    resetSubtitle: 'Indiquez votre e-mail, nous vous envoyons un lien de réinitialisation.',
    newPasswordTitle: 'Choisissez un nouveau mot de passe',
    newPasswordSubtitle: 'Il remplace l’ancien immédiatement.',
    send: 'Envoyer le lien',
    update: 'Enregistrer le mot de passe',
  },
};

const en = {
  nav: { features: 'Features', how: 'How it works', supported: 'Supported trackers', faq: 'FAQ' },
  login: 'Sign in',
  register: 'Create a free account',
  hero: {
    title: 'Track your whole fleet live. For free.',
    text: 'SoamTrack shows your vehicles on a map, keeps the history of their trips and alerts you when one leaves a zone. It works with most GPS trackers on the market.',
    note: 'No subscription, no credit card, unlimited vehicles.',
  },
  preview: {
    vehicles: 'Vehicles',
    online: 'Online',
    offline: 'Offline',
    moving: 'Moving',
    speed: 'Speed',
    names: ['Truck 04', 'Moto TA 382', 'Pickup 11', 'Delivery 07'],
    selected: 'Delivery 07',
    place: 'Conakry, Kaloum',
  },
  features: {
    title: 'Everything you need to know where your vehicles are',
    items: [
      {
        title: 'Live position',
        text: 'See where each vehicle is, how fast it is going and whether it is online, updated in real time.',
      },
      {
        title: 'Trip history',
        text: 'Replay a trip on the map and review stops, distances and durations.',
      },
      {
        title: 'Zones and alerts',
        text: 'Draw a zone and get an alert each time a vehicle enters or leaves, in the app or by email.',
      },
      {
        title: 'Reports',
        text: 'Trips, stops, summaries and events for each vehicle, exportable to a spreadsheet.',
      },
      {
        title: 'Team and permissions',
        text: 'Invite colleagues, group vehicles into fleets and choose what each person can do.',
      },
      {
        title: 'Any tracker',
        text: 'Over 200 GPS protocols are supported: Teltonika, Concox, Queclink, JT808 and many more.',
      },
    ],
  },
  how: {
    title: 'Up and running in three steps',
    items: [
      {
        title: 'Create your account',
        text: 'Your company name, email and a password. It takes two minutes.',
      },
      {
        title: 'Add your vehicles',
        text: 'Enter the name and the IMEI of the tracker, then point it at SoamTrack using the address and port provided.',
      },
      {
        title: 'Follow them on the map',
        text: 'Positions show up as soon as the tracker connects. Nothing to install on a computer.',
      },
    ],
  },
  free: {
    title: 'Free, with no catch',
    text: 'No trial that expires, no credit card, no limit on the number of vehicles. You only pay for the SIM cards in your trackers.',
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Is it really free?',
        a: 'Yes. There is no subscription, no credit card and no limit on the number of vehicles.',
      },
      {
        q: 'Which GPS trackers work?',
        a: 'Most of them. Over 200 protocols are recognised, including Teltonika, Concox and GT06, Queclink and JT808. If your tracker sends its positions over the internet with a data SIM, it can connect.',
      },
      {
        q: 'How do I connect my tracker?',
        a: 'Add the vehicle with the tracker’s IMEI, then send the tracker the SMS command that changes its server, using the SoamTrack address and the port of its protocol. The tracker manual gives the exact syntax.',
      },
      {
        q: 'Can other companies see my vehicles?',
        a: 'No. Each account only sees the vehicles attached to it.',
      },
      {
        q: 'Is there a mobile app?',
        a: 'The site works on a phone and can be installed on the home screen like an app.',
      },
    ],
  },
  cta: {
    title: 'Ready to see your vehicles on the map?',
    text: 'Create your account and add your first vehicle in a few minutes.',
  },
  supported: {
    title: 'Supported GPS trackers',
    intro: (models, protocols) =>
      `SoamTrack recognises ${protocols} protocols and ${models} tracker models. Search for yours by brand, model or protocol.`,
    search: 'Search a brand, a model or a protocol',
    tabs: { models: 'Models', protocols: 'Protocols' },
    columns: { model: 'Model', protocol: 'Protocol', port: 'Port', devices: 'Models' },
    results: (count) => `${count} ${count > 1 ? 'results' : 'result'}`,
    empty:
      'No result. Many trackers sold under another brand use a protocol from the list: try searching by protocol.',
    range: (from, to, total) => `${from} to ${to} of ${total}`,
    perPage: 'Per page',
    all: 'All',
    page: 'Page',
    howTitle: 'To connect your tracker',
    howText: (host) =>
      `Set the tracker server to ${host} and the port shown in the Port column. The tracker manual gives the SMS command to do it.`,
    source: 'List built from the open source Traccar project (traccar.org/devices).',
    back: 'Back to home',
  },
  footer: { rights: 'All rights reserved.' },
  auth: {
    panelTitle: 'All your vehicles on a single map.',
    panelPoints: ['Live position', 'Trip history', 'Zone alerts'],
    loginTitle: 'Welcome back',
    loginSubtitle: 'Sign in to follow your vehicles.',
    forgot: 'Forgot your password?',
    noAccount: 'No account yet?',
    createAccount: 'Create an account',
    haveAccount: 'Already have an account?',
    back: 'Back to sign in',
    invalid: 'Incorrect email or password',
    registerTitle: 'Create your free account',
    registerSubtitle: 'It takes two minutes. No credit card required.',
    adminTitle: 'Create the administrator account',
    adminSubtitle: 'This first account manages the whole server.',
    company: 'Company name',
    phone: 'Phone',
    fleetSize: 'Number of vehicles',
    fleetOptions: ['1 to 5', '6 to 20', '21 to 50', 'More than 50'],
    passwordHint: 'At least 8 characters',
    resetTitle: 'Forgot your password',
    resetSubtitle: 'Enter your email and we will send you a reset link.',
    newPasswordTitle: 'Choose a new password',
    newPasswordSubtitle: 'It replaces the old one right away.',
    send: 'Send the link',
    update: 'Save the password',
  },
};

export default (language) => (language === 'fr' ? fr : en);
