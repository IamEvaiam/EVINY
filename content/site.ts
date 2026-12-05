// Tout le contenu éditable du site.
// Étape 1 : modifié ici à la main. Étape 3 : ce fichier sera remplacé par la base de données
// et l'éditeur « Modifier le site » de l'espace admin.

// pos : cadrage de la photo dans son cadre (ex. "50% 15%" pour garder le visage en haut)
export type Img = { src: string; alt: string; pos?: string };

export const site = {
  name: "Eviny",
  year: "2026",
  email: "blooe.management@gmail.com",
  management: "Blooe Society",
  socials: {
    instagram: { handle: "@justeviny", url: "https://www.instagram.com/justeviny/" },
    tiktok: { handle: "@justeviny", url: "https://www.tiktok.com/@justeviny" },
    youtube: { handle: "[@pseudo]", url: "" },
  },

  hero: {
    titleTop: "Eviny",
    titleBottom: "Portfolio",
    tagline: "Du stéthoscope au bout du monde.",
    role: "Créatrice UGC",
    stamps: ["Voyage", "Santé", "Sportswear", "Cheveux"],
    facets: "Interne en médecine · Danseuse · Coiffeuse · Voyageuse",
    slides: [
      { src: "/images/eviny-1.webp", alt: "Eviny assise sur un tabouret, grand sourire", height: 600 },
      { src: "/images/eviny-2.webp", alt: "Eviny assise au sol en riant", height: 440 },
      { src: "/images/eviny-3.webp", alt: "Eviny penchée en avant, regard malicieux", height: 600 },
      { src: "/images/eviny-4.webp", alt: "Eviny tenant ses longues tresses", height: 600 },
    ],
    polaroids: [
      { src: "/images/t4.jpg", alt: "Eviny face à une mer turquoise et des bateaux" },
      { src: "/images/t1.jpg", alt: "Eviny assise sur un rocher au bord de l’océan" },
      { src: "/images/t10.jpg", alt: "Eviny au pied d’un baobab géant" },
    ] as Img[],
  },

  about: {
    titleTop: "À propos",
    titleBottom: "de moi",
    paragraphs: [
      "Je suis Eviny : interne en médecine, danseuse, coiffeuse et grande voyageuse. Je capture des séjours, des destinations et des moments vrais en photo et en vidéo.",
      "Je crée pour mes réseaux et pour des campagnes UGC : voyage et hôtellerie avant tout, mais aussi santé, sportswear et cheveux. Des contenus justes, vivants, qui donnent envie.",
    ],
  },

  follow: { line1: "Suivez-moi", line2: "en mouvement", line3: "partout où je vais" },

  // Stats saisies à la main (étape 1, relevé Instagram de fin novembre 2026). Synchronisées automatiquement à l’étape 6.
  statsBand: [
    { value: "204 K", label: "Vues Instagram en 30 jours" },
    { value: "60,5 K", label: "Vues sur un seul reel" },
    { value: "1,7 K", label: "Abonnés Instagram" },
    { value: "4 K", label: "Abonnés TikTok" },
  ],

  univers: {
    title: "Mes univers",
    subtitle: "quatre facettes, une seule énergie",
    main: {
      stamp: "Voyage · univers principal",
      title: "Voyage",
      subtitle: "& hôtellerie",
      text: "Hôtels, destinations, compagnies, expériences : je raconte le voyage tel que je le vis, avec l’envie de partir en prime.",
      formats: "Room tours · Vlogs destination · Guides d’adresses · Packing",
    },
    others: [
      { key: "sante", stamp: "Santé", title: "Médecine & santé", text: "Interne, je parle santé avec justesse : tenues et matériel médical, applis d’étude, bien-être, prévention.", img: { src: "/images/photos-blouse/blouse-1.jpg", alt: "Eviny en tenue d’interne, stéthoscope autour du cou", pos: "50% 12%" } as Img | null },
      { key: "sport", stamp: "Sportswear", title: "Danse & sportswear", text: "Danseuse, je teste vos pièces en mouvement : try-on, chorégraphies produit, test confort.", img: { src: "/images/photo-p2.jpg", alt: "Eviny assise au sol, posture de danseuse", pos: "50% 18%" } },
      { key: "cheveux", stamp: "Cheveux", title: "Coiffure", text: "Coiffeuse, je montre le produit à l’œuvre : tresses, routines, avant / après.", img: { src: "/images/photo-p4.jpg", alt: "Eviny tient ses longues tresses", pos: "50% 12%" } },
    ],
  },

  caseStudies: [
    {
      brand: "[Marque]",
      sector: "[Secteur : voyage, santé…]",
      text: "[Ce que j’ai mis en avant pour la marque, les formats créés, et comment le contenu a donné envie d’essayer ou de réserver.]",
      results: ["+ [XX] K vues vidéo", "+ [XX] K engagements", "+ [Résultat clé]"],
    },
  ],

  videography: {
    title: "Vidéographie",
    categories: [
      { key: "Voyage", title: "Destinations et hôtels", items: [
        { img: { src: "/images/t4.jpg", alt: "Plage turquoise et bateaux" }, client: "[Nom du client]" },
        { img: { src: "/images/t5.jpg", alt: "Baignade en eau turquoise" }, client: "[Nom du client]" },
        { img: { src: "/images/t1.jpg", alt: "Rocher au bord de l’océan" }, client: "[Nom du client]" },
        { img: { src: "/images/t10.jpg", alt: "Baobab géant" }, client: "[Nom du client]" },
      ] },
      { key: "Santé", title: "Médecine, santé et bien-être", items: [
        { img: { src: "/images/photos-blouse/blouse-1.jpg", alt: "Eviny en tenue d’interne", pos: "50% 12%" }, client: "[Nom du client]" },
        { img: { src: "/images/photos-blouse/blouse-2.jpg", alt: "Eviny au téléphone, stéthoscope autour du cou", pos: "50% 20%" }, client: "[Nom du client]" },
        { img: { src: "/images/photos-blouse/blouse-3.jpg", alt: "Eviny souriante au téléphone aux urgences", pos: "50% 20%" }, client: "[Nom du client]" },
        { img: null, client: "[Vidéo à déposer]" },
      ] },
      { key: "Sportswear", title: "Danse et sportswear", items: [
        { img: { src: "/images/photo-p2.jpg", alt: "Eviny assise au sol, posture de danseuse" }, client: "[Nom du client]" },
        { img: { src: "/images/photo-p1.jpg", alt: "Eviny souriante en studio, jean et débardeur blanc" }, client: "[Nom du client]" },
        { img: null, client: "[Vidéo à déposer]" }, { img: null, client: "[Vidéo à déposer]" },
      ] },
      { key: "Cheveux", title: "Coiffure et routines", items: [
        { img: { src: "/images/photo-p4.jpg", alt: "Longues tresses tenues à bout de bras" }, client: "[Nom du client]" },
        { img: { src: "/images/t8.jpg", alt: "Tresses ornées de perles, de profil" }, client: "[Nom du client]" },
        { img: { src: "/images/photo-p3.jpg", alt: "Tresses longues en studio" }, client: "[Nom du client]" },
        { img: { src: "/images/t2.jpg", alt: "Tresses relevées en demi-chignon" }, client: "[Nom du client]" },
      ] },
    ] as { key: string; title: string; items: { img: Img | null; client: string }[] }[],
  },

  services: {
    title: "Services",
    items: [
      { title: "Vidéos UGC", text: "Vidéos authentiques pour vos réseaux : voyage, santé, sportswear, cheveux.", bullets: ["Script et tournage", "Montage et sous-titres", "Accroches alternatives"], price: "À partir de [tarif] €", imgs: [{ src: "/images/t3.jpg", alt: "Panneau de plage tropicale" }, { src: "/images/t5.jpg", alt: "Baignade souriante" }] },
      { title: "UGC pour la pub", text: "Des vidéos pensées pour la conversion, prêtes pour vos campagnes.", bullets: ["Hooks et variantes", "Formats publicitaires", "Droits pub [durée]"], price: "À partir de [tarif] €", imgs: [{ src: "/images/t11.jpg", alt: "Pont de bateau" }, { src: "/images/t6.jpg", alt: "Pose dans l’eau" }] },
      { title: "Photographie", text: "Photos lifestyle et produit lumineuses, pour vos réseaux et votre site.", bullets: ["Lifestyle et produit", "Retouches incluses", "Formats réseaux et web"], price: "À partir de [tarif] €", imgs: [{ src: "/images/t9.jpg", alt: "Tableaux colorés" }, { src: "/images/t8.jpg", alt: "Profil en jaune" }] },
    ],
  },

  testimonials: {
    title: "Témoignages",
    items: [
      { img: { src: "/images/t6.jpg", alt: "Lagon turquoise" }, client: "[Nom du client]", quote: "[Témoignage de la marque : ce qu’elle a apprécié dans le travail d’Eviny.]" },
      { img: { src: "/images/t11.jpg", alt: "Traversée en bateau" }, client: "[Nom du client]", quote: "[Témoignage de la marque : ce qu’elle a apprécié dans le travail d’Eviny.]" },
      { img: { src: "/images/t3.jpg", alt: "Plage de sable blanc" }, client: "[Nom du client]", quote: "[Témoignage de la marque : ce qu’elle a apprécié dans le travail d’Eviny.]" },
    ],
  },

  snapshot: {
    titleTop: "Mes photos",
    titleBottom: "instantanés de vie",
    grid: [
      { src: "/images/t1.jpg", alt: "Rocher face à l’océan" }, { src: "/images/t4.jpg", alt: "Plage et bateaux" },
      { src: "/images/t10.jpg", alt: "Baobab" }, { src: "/images/t9.jpg", alt: "Tableaux exposés" },
      { src: "/images/t8.jpg", alt: "Barque bleue" }, { src: "/images/t3.jpg", alt: "Panneau de plage" },
      { src: "/images/t2.jpg", alt: "Drapeau et ciel bleu" }, { src: "/images/t11.jpg", alt: "Traversée en mer" },
      { src: "/images/t5.jpg", alt: "Baignade" },
    ] as Img[],
    featured: { src: "/images/t6.jpg", alt: "Eviny dans une eau turquoise" },
  },

  contact: {
    titleTop: "Travaillons",
    titleBottom: "ensemble",
    text: "Un hôtel, une marque santé, une collection sportswear, un produit cheveux ? Racontez-moi votre projet : on revient vers vous avec une proposition sur mesure.",
    univers: ["Voyage", "Santé / médical", "Sportswear", "Cheveux", "Autre"],
    budgets: ["À définir ensemble", "[Tranche 1]", "[Tranche 2]", "[Tranche 3]"],
    photo: { src: "/images/t11.jpg", alt: "Eviny sur un bateau, la main dans les cheveux" },
  },
};

export type Site = typeof site;
