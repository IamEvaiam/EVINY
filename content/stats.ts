// Stats affichées sur /stats.
// Étape 1 : saisie manuelle ici. Étape 6 : remplies chaque jour par la synchro TikTok / Instagram / YouTube.
// Tant que `isExample` vaut true, la page affiche le badge « données d’exemple ».

export type PlatformKey = "tiktok" | "instagram" | "youtube";

export type PlatformStats = {
  label: string;
  followers: number;
  avgViews: number;
  engagementRate: number; // en %
  postsPerMonth: number;
  // Historique mensuel des abonnés, du plus ancien au plus récent (12 mois max)
  followersHistory: number[];
  // Vues mensuelles, même ordre
  viewsHistory: number[];
};

export const stats = {
  isExample: true,
  lastUpdate: "[date de mise à jour]",
  months: ["déc.", "janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov."],
  platforms: {
    tiktok: {
      label: "TikTok",
      followers: 18400, avgViews: 38000, engagementRate: 7.4, postsPerMonth: 10,
      followersHistory: [12100, 12600, 13200, 13500, 14100, 14600, 15200, 15800, 16400, 17100, 17800, 18400],
      viewsHistory: [210000, 240000, 260000, 230000, 300000, 320000, 290000, 350000, 380000, 360000, 410000, 430000],
    },
    instagram: {
      label: "Instagram",
      followers: 9200, avgViews: 12500, engagementRate: 5.1, postsPerMonth: 6,
      followersHistory: [7600, 7750, 7900, 8000, 8150, 8300, 8450, 8600, 8750, 8900, 9050, 9200],
      viewsHistory: [60000, 64000, 70000, 68000, 72000, 75000, 80000, 82000, 86000, 90000, 94000, 98000],
    },
    youtube: {
      label: "YouTube",
      followers: 2100, avgViews: 4200, engagementRate: 3.8, postsPerMonth: 1,
      followersHistory: [1500, 1550, 1600, 1650, 1700, 1760, 1810, 1870, 1930, 1990, 2050, 2100],
      viewsHistory: [8000, 8500, 9000, 9200, 9800, 10400, 11000, 11500, 12200, 12800, 13300, 14000],
    },
  } as Record<PlatformKey, PlatformStats>,
  audience: {
    women: 78,
    ages: [
      { label: "18–24", value: 46 },
      { label: "25–34", value: 34 },
      { label: "35–44", value: 13 },
      { label: "45 +", value: 7 },
    ],
    countries: [
      { label: "[Pays 1]", value: 58 },
      { label: "[Pays 2]", value: 14 },
      { label: "[Pays 3]", value: 9 },
    ],
  },
  topContents: [
    { title: "[Titre du contenu]", meta: "TikTok · Voyage", views: "[XX K]" },
    { title: "[Titre du contenu]", meta: "Instagram · Cheveux", views: "[XX K]" },
    { title: "[Titre du contenu]", meta: "TikTok · Sportswear", views: "[XX K]" },
  ],
};
