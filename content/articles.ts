// Articles du Journal. Étape 4 : gérés depuis l’espace admin.
import type { Img } from "./site";

export type Article = {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  readingTime: string;
  date: string;
  cover: Img | null;
  excerpt: string; // résumé affiché sur la carte du Journal
  intro: string;
  sections: { heading: string; text: string; images?: Img[] }[];
  quote?: string;
  addresses?: { name: string; kind: string }[];
};

export const articles: Article[] = [
  {
    slug: "carnet-de-route",
    category: "Voyage",
    title: "[Destination]",
    subtitle: "Plages et lagons",
    readingTime: "[X] min",
    date: "[Date]",
    cover: { src: "/images/t5.jpg", alt: "Eviny rit dans une eau turquoise" },
    excerpt: "[Carnet de voyage : ce que j’ai vécu, mes adresses, mes conseils.]",
    intro: "[Chapeau : deux ou trois phrases qui posent l’ambiance — pourquoi cette destination, dans quel état d’esprit je pars.]",
    sections: [
      { heading: "Jour 1 — [Quartier ou lieu]", text: "[Récit du jour : où, quoi, ce que j’ai ressenti.]", images: [{ src: "/images/t4.jpg", alt: "Plage turquoise" }, { src: "/images/t3.jpg", alt: "Panneau de plage" }] },
      { heading: "Jour 2 — [Quartier ou lieu]", text: "[Récit du jour.]" },
      { heading: "Jour 3 — [Quartier ou lieu]", text: "[Récit du jour et conclusion : ce que je garde de ce voyage.]" },
    ],
    quote: "[Citation forte tirée du récit — la phrase qu’on a envie de partager.]",
    addresses: [
      { name: "[Nom de l’adresse]", kind: "Dormir" },
      { name: "[Nom de l’adresse]", kind: "Manger" },
      { name: "[Nom de l’adresse]", kind: "Sortir" },
    ],
  },
  {
    slug: "cote-blouse",
    category: "Santé",
    title: "Côté blouse",
    subtitle: "Journal d’une interne",
    readingTime: "[X] min",
    date: "[Date]",
    cover: { src: "/images/photos-blouse/blouse-2.jpg", alt: "Eviny en garde, au téléphone, stéthoscope autour du cou", pos: "50% 25%" },
    excerpt: "[Article : routines de garde, astuces d’organisation, bien-être d’interne.]",
    intro: "[Chapeau : routines de garde, astuces d’organisation, bien-être d’interne.]",
    sections: [
      { heading: "[Titre de partie]", text: "[Texte.]" },
      { heading: "[Titre de partie]", text: "[Texte.]" },
    ],
  },
];
