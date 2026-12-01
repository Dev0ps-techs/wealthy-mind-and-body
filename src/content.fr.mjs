// Version française de tout le contenu du site (même structure que content.mjs).
// Modifiez le texte ici, puis lancez `npm run build` pour régénérer /docs/fr.

export const site = {
  name: 'Wealthy Mind and Body',
  short: 'WMB',
  brand: 'Wealthy Mind and Body',
  domain: 'WealthyMindAndBody.com',
  url: 'https://wealthymindandbody.com',
  tagline: 'Élevez votre esprit. Renforcez votre corps. Éveillez votre âme.',
  positioning: 'Là où le bien-être moderne rencontre la transformation du corps, de l’esprit et de l’âme.',
  formEndpoint: '',
  audience: 'Femmes 30+',
  audienceLine: 'Aider les femmes à devenir la version la plus confiante, saine et alignée d’elles-mêmes.',
  shopifyUrl: '',
  digistoreUrl: '',
  owner: 'Letchance Ngassa',
  location: 'Dubaï, Émirats arabes unis',
  locationNote:
    'Disponible pour des cours privés ou en groupe à domicile, dans les écoles, les entreprises ou les hôpitaux',
  phone: '+971552630650',
  phoneDisplay: '(+971) 55 263 0650',
  whatsapp: '971552630650',
  emails: ['letchancengassa@gmail.com', 'info@mbm.tips'],
  description:
    'Pour les femmes de 30 ans et plus : là où le bien-être moderne rencontre la transformation du corps, de l’esprit et de l’âme. Maîtrise de l’état d’esprit, mouvement conscient et vie épanouie avec Letchance Ngassa — en direct chaque jour, en ligne partout dans le monde et en présentiel à Dubaï. Coaching de l’état d’esprit, YogaFit, Hatha, yoga prénatal, Yin yoga et yoga pour enfants, respiration consciente et méditation — en présentiel aux Émirats et en ligne dans le monde entier, y compris en Afrique et au Cameroun.',
  about:
    'Dans notre centre de bien-être, nous favorisons une croissance globale en associant le coaching de l’état d’esprit aux séances de yoga. Notre approche vise à développer à la fois la souplesse et la force, pour un bien-être général et un épanouissement personnel.',
  social: [
    { name: 'Instagram', handle: '@mindsetwith_letchance', icon: 'instagram', url: 'https://www.instagram.com/mindsetwith_letchance/' },
    { name: 'YouTube', handle: '@mindandbodymovement', icon: 'youtube', url: 'https://www.youtube.com/@mindandbodymovement' },
    { name: 'Facebook', handle: 'Letchance Ngassa', icon: 'facebook', url: 'https://www.facebook.com/Mindsetwith.letchance' },
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/lee-chance-yoga-8363981aa/' },
    { name: 'X (Twitter)', icon: 'x', url: 'https://twitter.com/LeeChance77' },
  ],
  youtube: {
    main: 'https://www.youtube.com/c/LeeChanceYoga',
    mindset: 'https://www.youtube.com/@Mindsetwith_leechance',
    kids: 'https://www.youtube.com/@leechancekidsyoga4170',
    daily: 'https://www.youtube.com/@Letchance_Ngassa/videos',
  },
  facebookAbout: 'https://www.facebook.com/leechance.ngassa/about',
  facebookShare: 'https://www.facebook.com/share/197TY5Ug8i/?mibextid=wwXIfr',
  introVideo: 'Ej4V2iTvoOc',
  aboutTikTok: '7687105797901372690',
  aboutYouTube: 'https://youtu.be/Ej4V2iTvoOc',
  empowerVideo: 'MDYtyErvpEY',
};

export const hero = {
  overline: 'Le bien-être du corps et de l’esprit par le mouvement, la respiration et le coaching',
  slides: [
    {
      align: 'right',
      title: 'Trouvez l’équilibre grâce à l’état d’esprit et au mouvement',
      text: 'Nos séances de coaching de l’état d’esprit vous aident à développer une vision plus résiliente et positive, pour traverser les défis de la vie avec plus de sérénité.',
      img: 'sunset-tree-pose',
      cta: { label: 'En savoir plus', href: 'about/' },
    },
    {
      title: 'Renforcez votre esprit et votre corps',
      text: 'Libérez votre esprit, relevez les défis et lancez-vous dans un voyage exaltant vers une vie vibrante et joyeuse',
      img: 'skydive-palm',
      cta: { label: 'Voir le film', video: 'MDYtyErvpEY' },
    },
    {
      title: 'Rester en forme dès le plus jeune âge',
      text: 'Faites découvrir à votre enfant les bienfaits du yoga et mettez-le sur la voie d’une vie saine et active.',
      img: 'kids-beach-yoga',
      cta: { label: 'En savoir plus', href: '#kids' },
    },
  ],
  tagline:
    'Atteignez l’équilibre et le bien-être grâce à nos mouvements du corps et de l’esprit. Par des pratiques comme le yoga et la pleine conscience, nous vous aidons à renforcer votre corps, apaiser votre esprit et améliorer votre santé pour une vie harmonieuse.',
};

export const kids = {
  title: 'Rester en forme dès le plus jeune âge',
  text: 'Faites découvrir à votre enfant les bienfaits du yoga et mettez-le sur la voie d’une vie saine et active. Nos cours de yoga pour enfants améliorent la souplesse, la force et la coordination tout en favorisant la pleine conscience et l’équilibre émotionnel. Grâce à des activités ludiques et stimulantes, les enfants développent la conscience de leur corps, renforcent leur concentration et réduisent leur stress, tout en restant en forme. Aidez votre enfant à bâtir dès son plus jeune âge des bases solides pour son bien-être physique et mental.',
};

export const aboutMBM = {
  title: 'À propos de Wealthy Mind and Body',
  text: 'Notre approche associe le coaching de l’état d’esprit, le Mind & Body Movement et des séances de respiration, pour que vous puissiez gagner en confiance, retrouver le calme et vous sentir de nouveau bien dans votre corps.',
  missionLabel: 'Notre mission',
  mission: 'Transformez votre esprit. Renforcez votre corps. Exploitez la puissance de votre respiration.',
  belief:
    'Chez Wealthy Mind and Body, nous croyons que lorsqu’une femme fait de son bien-être une priorité et investit en elle-même, elle ne transforme pas seulement sa propre vie : elle devient mieux armée pour s’épanouir, poursuivre ses objectifs avec confiance et avoir un impact positif sur sa famille, ses relations, sa carrière et sa communauté.',
  wellness:
    'Chez Wealthy Mind and Body, nous croyons que le vrai bien-être ne se limite pas à la santé physique : c’est un équilibre harmonieux entre l’esprit, le corps et l’âme. Notre équipe dévouée s’engage à vous accompagner dans un parcours de transformation vers un bien-être optimal.',
  approachTitle: 'Notre approche holistique',
  approach:
    'Notre approche holistique associe pratiques conscientes, mouvement physique, techniques de respiration, coaching de l’état d’esprit et bien-être émotionnel pour harmoniser votre monde intérieur et votre monde extérieur. Embrassez un parcours d’équilibre, de vitalité et d’autonomie pour une vie plus saine et plus heureuse',
  pillars: [
    {
      title: 'Services personnalisés',
      img: 'dancer-sky',
      text: 'Nos praticiens hautement qualifiés travaillent étroitement avec chaque cliente pour élaborer des programmes de bien-être adaptés à ses besoins uniques. Que vous cherchiez à soulager le stress, à gérer la douleur ou à approfondir votre pleine conscience, nous avons l’expertise pour vous accompagner à chaque étape.',
    },
    {
      title: 'Ateliers transformateurs',
      img: 'workshop-evening',
      text: 'Plongez dans nos ateliers transformateurs et explorez diverses pratiques, de la méditation et du yoga à la nutrition et aux soins de soi. Ces expériences enrichissantes vous donneront les moyens d’ancrer des changements durables dans votre vie.',
    },
    {
      title: 'Retraites ressourçantes',
      img: 'retreat-heart-sunset',
      text: 'Échappez aux exigences du quotidien et rejoignez-nous lors de l’une de nos retraites bien-être. Entourée de paysages naturels paisibles, vous aurez l’occasion de vous ressourcer, de vous reconnecter et de retrouver votre harmonie intérieure.',
    },
  ],
  closing: 'Embrassez votre parcours de bien-être',
  closingImg: 'workshop-nutrition',
};

export const offer = {
  eyebrow: 'Ce que nous proposons',
  title: 'Des services qui transforment vraiment',
  text: 'Libérez tout le potentiel de votre esprit et de votre corps grâce à nos services. Réservez dès aujourd’hui : vous vous remercierez, maintenant et dans les jours à venir !',
  items: [
    {
      icon: 'coachMind',
      title: 'Coaching de l’état d’esprit et du bien-être',
      text: 'Travaillez avec votre esprit conscient et subconscient pour dépasser vos croyances limitantes, gagner en confiance et développer un état d’esprit de croissance. Nous intégrons le corps, l’esprit et l’âme avec un accompagnement personnalisé sur le mode de vie, la nutrition, la gestion du stress et le développement personnel.',
    },
    {
      icon: 'movePose',
      title: 'Séquences Mind & Body Movement',
      text: 'Le yoga et le fitness réunis pour renforcer le corps et améliorer la souplesse : Hatha, Yin, prénatal, Vinyasa, étirements, callisthénie, Wall Pilates et yoga pour enfants.',
    },
    {
      icon: 'lungs',
      title: 'Respiration consciente',
      text: 'Respiration guidée, méditation de pleine conscience, travail sur les chakras et l’énergie pour améliorer la concentration, réduire le stress, augmenter la capacité pulmonaire, équilibrer les émotions, réguler le système nerveux et retrouver la paix intérieure.',
    },
    {
      icon: 'easel',
      title: 'Ateliers, formations, séminaires et événements',
      text: 'Des ateliers interactifs, formations, séminaires et événements bien-être qui inspirent la croissance, enseignent des compétences pratiques et partagent des connaissances précieuses dans un cadre bienveillant, pour les écoles, les entreprises et les communautés.',
    },
    {
      icon: 'people',
      title: 'Séances privées et en groupe',
      text: 'Des séances individuelles ou en groupe sur mesure, où que vous soyez. Nous apportons notre coaching chez vous, à l’école, au bureau, à l’hôpital ou même dans un parc, en présentiel aux Émirats et en ligne partout dans le monde.',
    },
  ],
};

export const benefits = {
  title: 'Les bienfaits de Wealthy Mind and Body',
  items: [
    { icon: 'stretch', title: 'Plus de souplesse et de force' },
    { icon: 'clarity', title: 'Une meilleure clarté mentale' },
    { icon: 'bulb', title: 'Mémoire et créativité aiguisées' },
    { icon: 'calm', title: 'Moins de stress et d’anxiété' },
    { icon: 'star', title: 'Confiance en soi' },
    { icon: 'link', title: 'Une connexion corps-esprit renforcée' },
  ],
};

export const classes = {
  title: 'Nos cours',
  text: 'Découvrez une grande variété de cours de mouvement du corps et de l’esprit, conçus pour vous accompagner dans votre parcours de bien-être : des séances de yoga dynamisantes aux pratiques de pleine conscience transformatrices. Chaque cours est pensé pour améliorer votre santé physique et votre clarté mentale. Rejoignez-nous pour cultiver l’équilibre, la force et la paix intérieure au sein d’une communauté bienveillante.',
  items: [
    {
      title: 'Coaching de l’état d’esprit',
      days: 'Du mardi au samedi',
      hours: '8h30 – 17h00',
      img: 'letchance-ngassa',
      text: 'Chez Wealthy Mind and Body, nous aidons chacun à changer de perspective, à surmonter les obstacles et à cultiver un état d’esprit positif. Nos séances sur mesure associent des stratégies éprouvées et un accompagnement personnalisé pour vous aider à atteindre vos objectifs, renforcer votre résilience et améliorer votre bien-être.',
    },
    {
      title: 'Séances Mind & Body Movement',
      days: '',
      hours: '8h30 – 17h00',
      img: 'yogafit-collage',
      text: 'Découvrez l’alliance parfaite de force, de souplesse et de sérénité avec nos cours Yoga Fit chez Wealthy Mind and Body : Hatha yoga pour la force, yoga prénatal, Yin yoga pour une souplesse profonde, yoga ludique pour enfants et méditation de pleine conscience pour cultiver la paix et la clarté intérieures.',
    },
    {
      title: 'Cours privés et en groupe',
      days: '',
      hours: '8h30 – 17h00',
      img: 'group-lessons',
      text: 'Profitez de séances privées et en groupe sur mesure, où que vous soyez ! Chez Wealthy Mind and Body, nous apportons notre coaching chez vous, à l’école, au bureau, à l’hôpital ou même dans un parc. Rejoignez-nous et apprenez à votre rythme, dans l’environnement qui vous convient !',
    },
  ],
};

export const features = {
  title: 'Nos points forts',
  quote:
    'Votre corps est un temple vivant. Votre esprit façonne votre vision, vos pensées construisent votre système de croyances et vos émotions donnent vie à votre monde intérieur. Le mouvement garde votre corps actif, l’énergie nourrit votre vitalité, tandis qu’une alimentation saine et une respiration consciente l’entretiennent. Lorsque l’esprit, le corps, les émotions et l’énergie travaillent en harmonie, votre temple devient une puissante source d’équilibre, de force et de bien-être global.',
  img: 'stretch-mat',
  items: [
    {
      icon: 'mind',
      title: 'Coaching de l’état d’esprit',
      text: 'Le coaching de l’état d’esprit vous aide à dépasser vos croyances limitantes et à développer un état d’esprit tourné vers la croissance. Libérez votre potentiel, renforcez votre résilience et atteignez vos objectifs grâce à un accompagnement personnalisé.',
    },
    {
      icon: 'meditate',
      title: 'Méditation de pleine conscience',
      text: 'La méditation de pleine conscience vous aide à rester dans le moment présent, à réduire le stress et à améliorer votre équilibre émotionnel. Elle favorise la clarté et une connexion plus profonde avec vous-même et le monde.',
    },
    {
      icon: 'lotus',
      title: 'Hatha yoga',
      text: 'Le Hatha yoga équilibre le corps et l’esprit par les postures et la respiration. Il améliore la souplesse et la force, et favorise la paix intérieure et la détente.',
    },
  ],
};

export const practice = {
  title: 'Le yoga, c’est 99 % de pratique et 1 % de théorie',
  text: 'Le yoga n’est pas seulement une philosophie, c’est un voyage. C’est à travers chaque mouvement, chaque respiration et chaque instant sur le tapis que l’on découvre vraiment la puissance du yoga, et une connexion plus profonde avec son esprit, son corps et son âme.',
  cta: 'Commencer',
};

export const services = {
  intro:
    'Chez Wealthy Mind and Body, nous savons combien le bien-être global est important. Notre mission est d’offrir un espace sûr et bienveillant où vous pouvez explorer et cultiver la connexion entre votre corps et votre esprit.',
  items: [
    {
      title: 'Séances privées et en groupe',
      img: 'prenatal-yoga',
      text: 'Que vous préfériez un coaching individuel personnalisé ou la motivation des séances de yoga et de respiration en groupe, Wealthy Mind and Body propose des programmes de bien-être global pour gagner en souplesse, soulager le stress et améliorer la clarté mentale. Nos cours de méditation et de yoga, en ligne et en présentiel, s’adressent aux adultes actifs en quête de soin de soi, de développement personnel et de bien-être.',
    },
    {
      title: 'Mind and Body Fit',
      img: 'family-yoga-park',
      text: 'Nos programmes Mind and Body Fit pour les familles et les enfants favorisent le mouvement sain, la pleine conscience et l’équilibre émotionnel à tout âge. Grâce au yoga ludique pour enfants, à la respiration en famille et au coaching de l’état d’esprit, nous soutenons un bien-être global qui développe la souplesse, soulage le stress et encourage une croissance positive, en présentiel aux Émirats et en ligne partout dans le monde.',
    },
    {
      title: 'Coaching de l’état d’esprit',
      img: 'mindset-event',
      text: 'Nos programmes de coaching de l’état d’esprit aident les adultes, les familles et les enfants à dépasser leurs croyances limitantes, à prendre confiance en eux et à cultiver un état d’esprit de croissance positif. Associés au yoga pour enfants et à la respiration en famille, ils offrent des solutions de bien-être global qui favorisent la clarté mentale, l’équilibre émotionnel et la résilience, en présentiel aux Émirats et en ligne partout dans le monde.',
    },
  ],
  list: ['Coaching de l’état d’esprit', 'Méditation de pleine conscience', 'Hatha yoga et yoga prénatal', 'Yin yoga', 'Yoga pour enfants'],
  solutionsTitle: 'Découvrez nos solutions bien-être',
  solutions: [
    { title: 'Prenez soin de vous avec nos cours en ligne', cta: 'Rejoindre', href: 'shop/#digital', img: 'yoga-childs-pose' },
    { title: 'Détendez-vous et ressourcez-vous lors de nos retraites', cta: 'Réserver votre séjour', href: 'booking/', img: 'retreat-roadtrip' },
    { title: 'Un coaching bien-être personnalisé pour votre transformation', cta: 'Planifier une consultation', href: 'booking/', img: 'mindset-coaching-class' },
  ],
  youtube: 'Cliquez sur l’icône pour vous abonner à ma chaîne YouTube : au moins 15 minutes par jour avec Wealthy Mind and Body',
  youtubeImg: 'mindset-coaching-class',
  community: 'Nous accompagnons votre parcours de bien-être',
};

export const booking = {
  title: 'Réservations',
  paragraphs: [
    'Découvrez le chemin vers la paix intérieure et l’harmonie physique avec Wealthy Mind and Body. Nos experts du bien-être vous accompagnent dans un parcours de transformation adapté à vos besoins uniques.',
    'Que vous recherchiez des soins ressourçants, une méditation réparatrice ou des cours de fitness stimulants, notre approche holistique vous aidera à trouver un équilibre et un bien-être plus profonds. Laissez-nous être vos partenaires de confiance pour prendre soin de votre esprit, de votre corps et de votre âme.',
    'Plongez dans une oasis de calme, déconnectez-vous du stress du quotidien et reconnectez-vous à vous-même. Notre espace accueillant et notre équipe bienveillante sont là pour vous soutenir à chaque étape de votre parcours de bien-être.',
  ],
  times: ['Matin', 'Après-midi', 'Soir'],
};

export const contactPage = {
  text: 'Rejoignez-nous dès aujourd’hui pour renforcer votre esprit et votre corps. Réservez un rendez-vous ou faites vos achats sur notre site. Vous pouvez aussi nous contacter au',
};

export const faq = {
  title: 'Questions fréquentes',
  items: [
    {
      q: 'Comment prendre rendez-vous avec Wealthy Mind and Body ?',
      a: 'Chez Wealthy Mind and Body, nous savons combien il est important que les services de bien-être soient pratiques et accessibles. Vous pouvez facilement réserver en ligne : rendez-vous sur notre site, choisissez le service qui vous intéresse et le créneau qui vous convient. Notre équipe est là pour vous guider et faire en sorte que votre réservation se passe sans difficulté.',
    },
    {
      q: 'Quels types de produits numériques proposez-vous ?',
      a: 'Wealthy Mind and Body propose une large gamme de produits bien-être numériques : méditations guidées, séances de yoga, programmes nutritionnels, ateliers bien-être… de quoi soutenir votre bien-être global. Tous nos produits numériques sont accessibles sur une plateforme sécurisée, à tout moment et où que vous soyez.',
    },
    {
      q: 'Comment acheter des produits physiques chez Wealthy Mind and Body ?',
      a: 'Nos produits physiques comprennent une sélection soignée d’outils de bien-être, de compléments et d’articles de style de vie pour enrichir votre quotidien. Vous pouvez les découvrir et les acheter directement sur notre site. Une fois votre commande passée, nous l’emballons avec soin et la livrons chez vous. Pour toute question ou aide concernant votre achat, notre service client est à votre écoute.',
    },
  ],
  cta: 'Découvrir nos services',
};

export const shop = {
  title: 'De belles choses se préparent',
  text: 'Quelque chose de grand se prépare ! Notre boutique est en cours de création et ouvrira bientôt !',
  img: 'shop-collage',
  categories: [
    { id: 'ebooks', title: 'Livres numériques', img: 'daily-quote-visualization' },
    { id: 'active-wear', title: 'Be Fit & Flex (vêtements de sport)', img: 'stretch-mat' },
    { id: 'wellness', title: 'Produits bien-être', img: 'fresh-juices' },
    { id: 'digital', title: 'Produits numériques', img: 'yoga-childs-pose' },
  ],
  digitalTitle: 'Bienvenue dans notre collection de produits numériques',
  products: [
    {
      name: 'Sérum à la vitamine C',
      category: 'wellness',
      price: 250,
      img: 'product-vitamin-c',
      text: 'Illuminez votre peau et réduisez les signes de l’âge avec ce sérum à la vitamine C. Riche en antioxydants, il stimule le collagène, unifie le teint et protège des agressions extérieures pour un éclat radieux et jeune',
      more: 'Pour de meilleurs résultats, appliquez quelques gouttes de sérum sur une peau propre et sèche le matin, puis une crème solaire pour renforcer ses bienfaits protecteurs',
    },
    {
      name: 'Thé au séné',
      category: 'wellness',
      price: null,
      img: 'product-senna-tea',
      text: 'Profitez des bienfaits naturels du thé au séné pour une détox douce, une meilleure digestion et un bien-être général. Des mélanges bio de grande qualité. Une tasse vers une meilleure santé.',
    },
    {
      name: 'Écran de contrôle selfie',
      category: 'digital',
      price: 250,
      img: 'product-selfie-monitor',
      text: 'Des écrans de contrôle selfie de qualité pour des vlogs, photos et vidéos parfaits. Améliorez vos créations de contenu avec un affichage net et des fonctions simples à utiliser.',
    },
  ],
};

export const privacy = [
  ['', 'Cette politique de confidentialité décrit comment nous collectons, utilisons et protégeons vos informations personnelles lorsque vous utilisez notre site et nos services.'],
  ['1. Informations que nous collectons', 'Nous collectons les informations que vous nous fournissez directement, par exemple lorsque vous créez un compte, effectuez un achat ou nous contactez. Il peut s’agir de votre nom, adresse e-mail, adresse postale, numéro de téléphone et informations de paiement.'],
  ['2. Utilisation de vos informations', 'Nous utilisons les informations collectées pour :', ['Traiter et exécuter vos commandes', 'Vous envoyer des confirmations et mises à jour de commande', 'Répondre à vos commentaires et questions', 'Améliorer notre site et nos services', 'Vous envoyer des communications marketing (avec votre accord)']],
  ['3. Partage des informations', 'Nous ne vendons, n’échangeons ni ne louons vos informations personnelles à des tiers. Nous pouvons les partager avec des prestataires qui nous aident à faire fonctionner notre site et notre activité, à condition qu’ils s’engagent à les garder confidentielles.'],
  ['4. Sécurité des données', 'Nous mettons en place des mesures de sécurité appropriées pour protéger vos informations personnelles contre tout accès, modification, divulgation ou destruction non autorisés.'],
  ['5. Vos droits', 'Vous pouvez à tout moment accéder à vos informations personnelles, les mettre à jour ou les supprimer. Vous pouvez également refuser de recevoir nos communications marketing.'],
  ['6. Cookies', 'Nous utilisons des cookies pour améliorer votre expérience sur notre site. Vous pouvez les désactiver dans les paramètres de votre navigateur, ce qui peut toutefois affecter le fonctionnement du site.'],
  ['7. Modifications de cette politique', 'Nous pouvons mettre à jour cette politique de confidentialité de temps à autre. Toute modification sera publiée sur cette page.'],
  ['8. Nous contacter', 'Pour toute question concernant cette politique de confidentialité, contactez-nous.'],
];

export const posts = [
  {
    slug: 'mind-and-body-movements-10-minutes',
    title: '10 minutes de Wealthy Mind and Body',
    date: '2025-07-26',
    type: 'Vidéo',
    cover: 'video-mind-body-10min',
    excerpt: 'Découvrez ces 10 minutes de mouvements du corps et de l’esprit pour vous détendre.',
    body: [
      ['p', 'Découvrez ces 10 minutes de mouvements du corps et de l’esprit pour vous détendre.'],
      ['video', 'Ej4V2iTvoOc'],
    ],
  },
  {
    slug: 'visualization-for-growth-and-emotional-wellness',
    title: 'Citation du jour',
    date: '2025-07-26',
    type: 'Citation',
    cover: 'daily-quote-visualization',
    excerpt: 'Visualiser une santé parfaite active le flux d’influx nerveux entre votre cerveau et votre corps, et crée une connexion puissante au service de votre bien-être.',
    body: [['img', 'daily-quote-visualization', 'Citation : visualiser une santé parfaite']],
  },
  {
    slug: 'embracing-the-art-of-mindful-living',
    title: 'L’art de vivre en pleine conscience',
    date: '2024-10-04',
    type: 'Article',
    cover: 'yoga-pose-blue',
    body: [
      ['p', 'Chez Wealthy Mind and Body, nous savons que le bien-être est un chemin, pas une destination. Notre objectif est de vous offrir un espace accueillant et bienveillant où vous reconnecter à vous-même, trouver l’équilibre et cultiver une paix et un bien-être plus profonds.'],
      ['img', 'yoga-pose-blue'],
      ['h', 'Libérez la puissance du bien-être global'],
      ['p', 'Que vous cherchiez à soulager le stress, à améliorer votre forme physique ou simplement à trouver un moment de calme dans l’agitation du quotidien, nos services et programmes holistiques sont conçus pour répondre à vos besoins uniques. Des cours de yoga et de méditation au coaching personnalisé et aux ateliers bien-être, nous vous accompagnons à chaque étape.'],
      ['img', 'chancy-yoga-garden'],
      ['h', 'Trouvez votre chemin vers une vie consciente'],
      ['p', 'Chez Wealthy Mind and Body, nous croyons que le vrai bien-être ne se limite pas à la santé physique : il consiste aussi à nourrir l’esprit et l’âme. Nos praticiens expérimentés vous aident à mieux vous connaître, à explorer de nouvelles perspectives et à découvrir le pouvoir transformateur d’une vie en pleine conscience.'],
      ['img', 'healthy-plate'],
      ['h', 'Investissez dans votre bien-être dès aujourd’hui'],
      ['p', 'Faites le premier pas vers une vie plus équilibrée et épanouissante. Découvrez nos abonnements, forfaits et séances à l’unité, et trouvez la formule idéale pour votre parcours de bien-être. Que vous souhaitiez instaurer une pratique régulière ou suivre un programme sur mesure, notre équipe veille à ce que votre expérience soit vraiment transformatrice.'],
      ['img', 'retreat-roadtrip'],
    ],
  },
  {
    slug: 'unlocking-the-secrets-of-holistic-wellness',
    title: 'Les secrets du bien-être global',
    date: '2024-10-04',
    type: 'Article',
    cover: 'foot-massage',
    body: [
      ['p', 'Chez Wealthy Mind and Body, nous croyons que le vrai bien-être repose sur l’harmonie de l’esprit, du corps et de l’âme. Notre approche holistique permet à chacun de s’engager dans un parcours de transformation vers un bien-être optimal. Que vous cherchiez à soulager le stress, à améliorer votre forme physique ou à approfondir votre connexion avec vous-même, notre équipe de professionnels dévoués est là pour vous guider et vous soutenir à chaque étape.'],
      ['img', 'foot-massage'],
      ['h', 'Adopter le mouvement conscient'],
      ['p', 'Au cœur de notre centre de bien-être se trouve la conviction que le mouvement peut être un puissant outil de découverte de soi et de développement personnel. Nous proposons une grande variété de pratiques de mouvement conscient, dont le yoga, le Pilates et le tai-chi, pour vous aider à atteindre un état d’équilibre, de souplesse et de paix intérieure. Nos instructeurs expérimentés créent avec vous un programme personnalisé adapté à vos besoins et à vos objectifs.'],
      ['img', 'nutrition-consult'],
      ['h', 'Nourrir le corps, prendre soin de l’esprit'],
      ['p', 'En plus du mouvement conscient, nous accordons une grande importance à l’alimentation du corps et au soin de l’esprit. Nos nutritionnistes et coachs bien-être vous aident à adopter des habitudes saines et durables qui soutiennent votre bien-être. Des plans de repas personnalisés aux pratiques de méditation et de respiration, nous vous donnons les moyens de faire des choix conscients pour une vie pleine de vitalité et d’épanouissement.'],
      ['img', 'meal-plan'],
      ['h', 'Libérez votre potentiel'],
      ['p', 'Chez Wealthy Mind and Body, nous croyons que chacun possède en lui le potentiel de s’épanouir. Que vous souhaitiez gérer un problème de santé, améliorer vos performances sportives ou simplement mieux vous connaître, notre équipe d’experts vous accompagne à chaque étape. Grâce à nos programmes personnalisés, nous vous aidons à libérer tout votre potentiel et à avancer vers un bien-être optimal.'],
      ['img', 'beach-surf'],
    ],
  },
  {
    slug: 'unlocking-your-potential-a-holistic-approach-to-wellness',
    title: 'Libérer votre potentiel : une approche holistique du bien-être',
    date: '2024-10-04',
    type: 'Article',
    cover: 'kids-yoga-park',
    body: [
      ['p', 'Chez Wealthy Mind and Body, nous savons que votre bien-être est votre priorité. Notre équipe bienveillante vous accompagne sur le chemin d’une santé et d’un bonheur optimaux. Que vous recherchiez de la kinésithérapie, un accompagnement psychologique ou des services de bien-être global, nous sommes là pour vous offrir le soutien et les ressources dont vous avez besoin pour vous épanouir.'],
      ['img', 'foot-massage'],
      ['h', 'Libérez votre potentiel grâce à une approche personnalisée'],
      ['p', 'Chez Wealthy Mind and Body, nous croyons que chaque personne est unique, tout comme ses besoins en matière de bien-être. C’est pourquoi nous adoptons une approche personnalisée, en travaillant étroitement avec chaque cliente pour élaborer un plan adapté à ses objectifs et à ses préoccupations. Nos praticiens expérimentés sont formés à différentes disciplines, de la kinésithérapie et du massage à la méditation et au conseil nutritionnel.'],
      ['img', 'kids-yoga-park'],
      ['h', 'Lancez-vous dans un parcours de transformation'],
      ['p', 'Que vous cherchiez à soulager une douleur chronique, à améliorer vos performances sportives ou simplement à renforcer votre bien-être, Wealthy Mind and Body est là pour vous aider. Notre approche holistique associe des pratiques fondées sur des preuves à une compréhension profonde de la connexion corps-esprit, pour des résultats durables et transformateurs. Avec un accompagnement bienveillant et un soutien sans faille, nous marchons à vos côtés à chaque étape.'],
      ['img', 'meal-plan'],
      ['h', 'Découvrez la différence Wealthy Mind and Body'],
      ['p', 'Chez Wealthy Mind and Body, nous sommes bien plus qu’un centre de bien-être : nous sommes une communauté de praticiens attentionnés et de personnes engagées à vous aider à vous épanouir. Dès votre arrivée, vous sentirez la différence dans notre atmosphère chaleureuse et notre attention sincère à votre bien-être. Faites-nous confiance pour être vos partenaires santé et bien-être, et construisons ensemble une version plus heureuse et plus saine de vous-même.'],
      ['img', 'sunrise-run'],
    ],
  },
  {
    slug: 'unlocking-the-secrets-to-holistic-wellness',
    title: 'Les clés d’un bien-être global',
    date: '2024-10-04',
    type: 'Article',
    cover: 'seedling-hands',
    body: [
      ['p', 'Chez Wealthy Mind and Body, nous savons que votre bien-être compte plus que tout. Notre approche holistique vous permet de vous engager dans un parcours de transformation qui prend soin de votre santé physique et mentale. Que vous cherchiez à retrouver l’équilibre, à décompresser du stress quotidien ou à partir à la découverte de vous-même, nous vous accompagnons à chaque étape.'],
      ['img', 'seedling-hands'],
      ['h', 'Libérez votre potentiel de bien-être'],
      ['p', 'Dans notre centre, nous proposons une grande variété de services adaptés à vos besoins : massages ressourçants, séances de yoga apaisantes, ateliers de pleine conscience et conseils nutritionnels. Notre équipe de praticiens expérimentés vous aide à atteindre un bien-être optimal. Entrez dans un espace de tranquillité et laissez-nous vous guider vers une version plus saine et plus rayonnante de vous-même.'],
      ['img', 'yoga-childs-pose'],
      ['h', 'Nourrissez votre esprit et votre corps'],
      ['p', 'Un mode de vie équilibré est essentiel à votre bien-être. Chez Wealthy Mind and Body, nous croyons au pouvoir d’une vie holistique. Découvrez notre sélection de produits bien-être haut de gamme, des compléments naturels aux outils de pleine conscience, conçus pour vous accompagner vers une vie plus saine et plus épanouissante.'],
      ['img', 'fresh-juices'],
      ['h', 'Offrez-vous un parcours de soin de soi'],
      ['p', 'Que vous souhaitiez réserver un soin ressourçant, vous renseigner sur nos programmes bien-être ou simplement en savoir plus sur nos services, notre équipe est là pour vous aider. Contactez-nous : nous serons honorés de vous accompagner vers une vie plus équilibrée et plus riche. Votre bien-être est notre priorité, et nous nous engageons à vous aider à libérer tout votre potentiel.'],
      ['img', 'meditation-sunset'],
    ],
  },
];

export const templeIntro =
  'Votre corps est un temple vivant. Votre esprit façonne votre vision, vos pensées construisent votre système de croyances et vos émotions donnent vie à votre monde intérieur. Le mouvement garde votre corps actif, l’énergie nourrit votre vitalité, tandis qu’une alimentation saine et une respiration consciente l’entretiennent. Lorsque l’esprit, le corps, les émotions et l’énergie travaillent en harmonie, votre temple devient une puissante source d’équilibre, de force et de bien-être global.';

export const home = {
  hero: {
    overline: 'Là où le bien-être moderne rencontre la transformation du corps, de l’esprit et de l’âme',
    title: 'Devenez la femme que vous êtes appelée à être',
    text: 'Accompagner les femmes vers une transformation durable grâce à la maîtrise de l’état d’esprit, au mouvement conscient et à une vie pleine de sens.',
    img: 'meditation-sunset',
    primary: { label: 'Commencer mon parcours', href: 'booking/' },
    secondary: { label: 'Rejoindre les cours en direct', href: '#live' },
  },
  pillars: [
    { key: 'Esprit', emoji: '🧠', img: 'mindset-event', text: 'Développez la confiance, la résilience, l’intelligence émotionnelle et un état d’esprit de croissance.' },
    { key: 'Corps', emoji: '💪', img: 'yoga-pose-blue', text: 'Renforcez votre corps par le yoga, la mobilité, la respiration et le mouvement conscient.' },
    { key: 'Respiration', emoji: '🌬️', img: 'meditation-sunset', text: 'Apaisez votre système nerveux et trouvez la paix intérieure grâce à la pleine conscience, la méditation et la respiration guidée.' },
  ],
  meet: {
    eyebrow: 'Rencontrez votre coach',
    title: 'Letchance Ngassa',
    subtitle: 'Coach en état d’esprit et bien-être, spécialiste du Mind & Body Movement',
    story: [
      'Bonjour, je suis mère et épouse, maman de 4 merveilleux enfants, et je suis passionnée par l’idée d’aider les femmes de 30 ans et plus à se reconnecter à elles-mêmes et à créer une transformation durable de l’intérieur.',
      'En tant que coach en état d’esprit et bien-être et spécialiste du Mind & Body Movement, forte de nombreuses années d’expérience, je crois que le vrai bien-être va bien au-delà de la santé physique et de l’apparence. La vraie transformation se produit lorsque l’esprit, le corps et l’âme travaillent ensemble en harmonie, créant une base solide pour une vie plus saine, plus heureuse et plus épanouissante.',
      'Que vous réserviez une séance de coaching de 15 à 60 minutes, une séquence Mind & Body Movement ou une séance de respiration, vous commencerez à ressentir des changements positifs dans vos pensées, votre énergie et votre bien-être. Avec le temps, ces petits changements mèneront à une transformation profonde et durable.',
      '<strong class="big-why">Le grand POURQUOI de Wealthy Mind & Body.</strong> J’ai créé WMB parce que la recherche et l’expérience montrent que les femmes de 30 ans et plus font souvent face à des exigences plus fortes que jamais sur leur temps, leur énergie et leur bien-être. Cette étape de la vie est souvent marquée par des responsabilités croissantes, que ce soit au travail, dans le couple, en famille ou dans leurs engagements personnels. À mesure que ces exigences augmentent, le stress s’accumule, l’énergie s’épuise et le soin de soi passe souvent en dernier.',
    ],
    img: 'letchance-ngassa',
    cta: { label: 'Lire mon histoire', href: 'about/' },
  },
  programs: [
    {
      title: 'Coach en état d’esprit et bien-être',
      text: 'Transformez vos croyances limitantes, gagnez en confiance et apaisez votre système nerveux.',
      points: ['Esprit conscient', 'Subconscient', 'Système nerveux', 'Connexion corps-esprit', 'Authenticité', 'Conscience spirituelle', 'Croissance et développement personnel', 'Bien-être émotionnel', 'Intelligence émotionnelle', 'Conscience nutritionnelle', 'Habitudes et comportements positifs', 'Définition d’objectifs', 'Visualisation', 'Dépasser les croyances limitantes', 'Conscience de soi', 'État d’esprit positif et de croissance', 'Confiance en soi', 'Équilibre vie pro / vie perso', 'Gestion du stress', 'Limites saines', 'Résilience', 'Sommeil et récupération', 'Responsabilisation', 'Gratitude', 'Amour de soi', 'Soin de soi', 'Manifestation'],
      img: 'najahi-event-lisa-nichols', icon: 'mind', service: 'Coaching de l’état d’esprit',
    },
    {
      title: 'Mind & Body Movement',
      text: 'Des séances de mouvement quotidiennes pour la force, la mobilité et le bien-être.',
      points: ['Hatha yoga', 'Yin yoga', 'Yoga prénatal', 'Vinyasa', 'Étirements', 'Callisthénie', 'Wall Pilates', 'Yoga pour enfants', 'Régulation du système nerveux', 'Transformation du mode de vie', 'Condition physique', 'Transformation globale', 'Renforcement musculaire', 'Mobilité', 'Souplesse', 'Alignement et posture corrects', 'Yoga sur chaise', 'Yoga avec bâtons', 'Mouvement avec disques glissants', 'Mouvement avec roue', 'Mouvement avec ballon'],
      img: 'wheel-pose-benefits', icon: 'stretch', service: 'Séquences Mind & Body Movement',
    },
    {
      title: 'Respiration consciente',
      text: 'Une respiration guidée pour apaiser l’esprit, retrouver l’énergie et la paix intérieure.',
      points: ['Pratiques de pleine conscience', 'Méditation', 'Chakras', 'Gestion de l’énergie', 'Régulation du système nerveux', 'Paix intérieure', 'Conscience spirituelle', 'Techniques de manifestation', 'Écoute active', 'Techniques de visualisation', 'Clarté mentale', 'Relaxation', 'Conscience du souffle', 'Une grande variété de techniques de respiration', 'Gestion de l’anxiété'],
      img: 'breathwork-prayers-meditation', icon: 'breath', service: 'Séances de respiration',
    },
  ],
  resources: {
    title: 'Ressources gratuites',
    text: 'Des outils simples et beaux pour commencer votre transformation dès aujourd’hui.',
    items: [
      { title: 'Guide pour un état d’esprit du matin', icon: 'spark' },
      { title: 'Journal de gratitude', icon: 'leaf' },
      { title: 'Guide pour apaiser le système nerveux', icon: 'calm' },
      { title: 'Défi bien-être de 7 jours', icon: 'calendar' },
    ],
    cta: 'Obtenir les ressources gratuites',
  },
  live: {
    title: 'Rejoignez-moi en direct chaque soir',
    time: '17h00 – 17h30',
    timezone: 'Asia/Dubai',
    startHour: 17,
    durationMin: 30,
    session: 'Mind & Body Movement avec Letchance Ngassa',
    videos: [
      { id: 'Ej4V2iTvoOc', title: '30 minutes d’étirements et de souplesse pour tout le corps', cover: 'video-mind-body-10min' },
      { id: 'MDYtyErvpEY', title: 'Renforcez votre esprit et votre corps', cover: 'video-empower' },
    ],
  },
  testimonials: [
    'J’ai gagné en confiance, en paix et en énergie.',
    'Les séances de mouvement quotidiennes ont transformé mes matinées.',
    'Je me sens enfin alignée dans mon esprit, mon corps et mon âme.',
  ],
  community: {
    title: 'Vous n’êtes pas faite pour avancer seule',
    intro: 'Rejoignez l’adhésion Wealthy Mind and Body, une communauté bien-être en ligne et bienveillante pour les femmes de 30 ans et plus, à Dubaï, aux Émirats, en Afrique et partout dans le monde. Les membres profitent de cours de yoga et de Mind & Body Movement en direct chaque soir, de coaching de l’état d’esprit, de séances de respiration et de méditation, de défis bien-être mensuels et de coaching de groupe, avec une communauté qui vous aide à garder le cap, à adopter de bonnes habitudes, à réduire le stress, à gagner en confiance et à vous sentir alignée dans votre esprit et votre corps.',
    items: ['Cours exclusifs', 'Défis mensuels', 'Coaching de groupe', 'Communauté d’entraide'],
    cta: 'Rejoindre la communauté',
    img: 'group-lessons',
  },
  email: {
    title: 'Commencez votre transformation dès aujourd’hui',
    text: 'Rejoignez notre communauté bien-être et recevez de l’inspiration, des outils et des ressources directement dans votre boîte mail.',
    cta: 'Rejoindre',
  },
};

export const slides = [
  {
    pink: true,
    overline: 'Pour les femmes de 30 ans et +',
    title: 'Devenez la femme que vous êtes appelée à être',
    text: 'Accompagner les femmes vers une transformation durable grâce à la maîtrise de l’état d’esprit, au mouvement conscient et à une vie pleine de sens.',
    note: 'Aider les femmes à devenir la version la plus confiante, saine et alignée d’elles-mêmes.',
    img: 'be-fit-flex-tree-pose',
    primary: { label: 'Commencer mon parcours', href: 'booking/' },
    secondary: { label: 'Rejoindre les cours en direct', href: '#live' },
  },
  {
    align: 'right',
    title: 'Trouvez l’équilibre grâce à l’état d’esprit et au mouvement',
    text: 'Nos séances de coaching de l’état d’esprit vous aident à développer une vision plus résiliente et positive, pour traverser les défis de la vie avec plus de sérénité.',
    img: 'dubai-skyline-sunset-balance',
    primary: { label: 'En savoir plus', href: 'about/' },
  },
  {
    title: 'Rester en forme dès le plus jeune âge',
    text: 'Faites découvrir à votre enfant les bienfaits du yoga et mettez-le sur la voie d’une vie saine et active. Nos cours de yoga pour enfants améliorent la souplesse, la force et la coordination tout en favorisant la pleine conscience et l’équilibre émotionnel.',
    img: 'kids-yoga-collage',
    framed: true,
    imgAlt: 'Collage de deux enfants faisant des postures de yoga à deux dans un parc de Dubaï',
    primary: { label: 'En savoir plus', href: 'https://www.youtube.com/@leechancekidsyoga4170' },
  },
  {
    title: 'Renforcez votre esprit et votre corps',
    text: 'Libérez votre esprit, relevez les défis et lancez-vous dans un voyage exaltant vers une vie vibrante et joyeuse',
    img: 'dream-big-skydive',
    valign: 'bottom',
    imgAlt: 'Rêvez grand, le ciel est votre seule limite ! Letchance Ngassa en saut en parachute au-dessus de Palm Jumeirah, Dubaï',
    primary: { label: 'En savoir plus', href: 'https://youtu.be/MDYtyErvpEY?si=YoP5vo47C2evWmIb' },
  },
];

export const serviceMenu = [
  {
    id: 'mindset-coaching', title: 'Coaching de l’état d’esprit', img: 'letchance-ngassa', icon: 'mind',
    text: 'Le coaching de l’état d’esprit vous aide à dépasser vos croyances limitantes et à développer un état d’esprit tourné vers la croissance. Libérez votre potentiel, renforcez votre résilience et atteignez vos objectifs grâce à un accompagnement personnalisé.',
  },
  {
    id: 'movement-sequences', title: 'Séquences Mind & Body Movement', img: 'yogafit-collage', icon: 'stretch',
    text: 'Découvrez l’alliance parfaite de force, de souplesse et de sérénité : Hatha yoga, Yin yoga, yoga prénatal, Vinyasa, étirements, callisthénie, Wall Pilates et yoga ludique pour enfants.',
  },
  {
    id: 'breathwork', title: 'Séances de respiration', img: 'meditation-sunset', icon: 'breath',
    text: 'Les techniques de respiration guidée améliorent la concentration, réduisent le stress, augmentent la capacité pulmonaire, équilibrent les émotions, détoxifient le corps et renforcent le bien-être général.',
  },
  {
    id: 'group-classes', title: 'Cours en groupe', img: 'group-lessons', icon: 'link',
    text: 'Profitez de la motivation des séances de yoga et de respiration en groupe, à l’école, au bureau, à l’hôpital ou même dans un parc, en présentiel aux Émirats et en ligne partout dans le monde.',
  },
  {
    id: 'private-classes', title: 'Cours privés', img: 'prenatal-yoga', icon: 'star',
    text: 'Des séances individuelles personnalisées, adaptées à vos objectifs, chez vous ou où que vous soyez.',
  },
  {
    id: 'workshops-events', title: 'Ateliers, séminaires, formations et événements', img: 'services-stage-selfie', icon: 'easel',
    text: 'Des ateliers interactifs, séminaires, formations et événements bien-être qui inspirent la croissance, enseignent des compétences pratiques et partagent des connaissances précieuses, pour les écoles, les entreprises et les communautés, en présentiel aux Émirats et en ligne.',
  },
];
