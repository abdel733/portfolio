# ALIM.OS — Portfolio d'Abdel-Alim Alassane

Portfolio bilingue conçu comme un espace de travail numérique personnel.
L'interface présente des projets à portée internationale et des plateformes
commandées par des institutions publiques béninoises, avec une navigation
interactive et un shell de commandes.

## Développement local

Prérequis : Node.js 20.9 ou supérieur.

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Vérification et production

```bash
npm run lint
npm run build
npm start
```

## Déploiement sur Vercel

Importer le dépôt dans Vercel et conserver les paramètres Next.js détectés
automatiquement. Aucun secret ni variable d'environnement n'est nécessaire.

## Personnalisation

- Les informations, projets, clients et expériences se trouvent dans
  `app/portfolio-client.tsx`.
- La langue initiale est choisie depuis l'en-tête `Accept-Language`; le choix
  manuel FR/EN est mémorisé dans un cookie. Aucun service de géolocalisation
  tiers n'est utilisé.
- Les chiffres Colever affichés sont des chiffres publics de sa communauté,
  pas un décompte de comptes actifs de la plateforme. Chaque référence est
  reliée à sa source Colever.
- La sélection de langue et les métadonnées de page sont gérées dans
  `app/page.tsx` et `app/language.ts`.
- Les styles et les règles responsive se trouvent dans `app/globals.css`.
- Remplacer `public/abdel-alim.jpg` pour mettre à jour le portrait.
