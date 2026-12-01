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

## Mise en ligne
Pousser ce dossier sur GitHub, puis l’importer dans Vercel (gratuit) : le site est en ligne en quelques minutes.

## Étapes suivantes
2. Comptes et rôles (Eviny / manager) avec Supabase
3. Éditeur « Modifier le site » : tout le dossier `content/` passe dans la base de données
4. Dépôt de vidéos et photos, portfolio, Journal depuis l’espace admin
5. Formulaire de contact enregistré + emails (eviny.management@gmail.com)
6. Stats synchronisées avec TikTok, Instagram et YouTube
