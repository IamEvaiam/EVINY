# Site d’Eviny — portfolio × blog UGC

Site Next.js (étape 1 du cahier des charges : les pages publiques).

## Où modifier les textes, en attendant l’espace admin
Tous les textes, photos et stats sont dans le dossier `content/` :
- `content/site.ts` : page d’accueil (titres, univers, services, témoignages, contact, réseaux…)
- `content/stats.ts` : la page Stats (saisie à la main pour l’instant ; passer `isExample` à `false` quand les vrais chiffres sont entrés)
- `content/articles.ts` : les articles du Journal

Les textes entre crochets `[comme ceci]` sont à remplacer. Les photos sont dans `public/images/`.

## Pages
`/` accueil · `/stats` · `/journal` · `/journal/[slug]` · `/mentions-legales` · `/espace` (connexion, étape 2)

## Lancer le site sur un ordinateur
```
npm install
npm run dev      # puis ouvrir http://localhost:3000
```

## Mise en ligne (Vercel, gratuit)
1. Créer un compte sur vercel.com avec « Continue with GitHub ».
2. « Add New… → Project », importer le dépôt `EVINY`.
3. Laisser les réglages par défaut (Next.js est détecté) et cliquer sur « Deploy ».
Chaque modification envoyée sur GitHub met ensuite le site à jour automatiquement.

## Étapes suivantes
2. Comptes et rôles (Eviny / manager) avec Supabase
3. Éditeur « Modifier le site » : tout le dossier `content/` passe dans la base de données
4. Dépôt de vidéos et photos, portfolio, Journal depuis l’espace admin
5. Formulaire de contact enregistré + emails (blooe.management@gmail.com — Blooe Society)
6. Stats synchronisées avec TikTok, Instagram et YouTube
