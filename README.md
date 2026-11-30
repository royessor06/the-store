# THE STORE (`the-store`)

Plateforme de galeries e-commerce virtuelles en 3D, responsive et optimisée mobile d'abord, construite avec React, TypeScript, Vite, Tailwind CSS, Three.js (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`) et Framer Motion.

## Architecture en 3 couches

- `src/engine/` : moteur 3D pur (scène, hall, salles, caméra par points de vue, socles, éclairage, matériaux partagés, détection de performance, textures procédurales, audio ambiant).
- `src/ui/` : interface éditoriale (écran d'accueil `ShopLoader`, en-tête, barre de navigation, fiche produit, catalogue, galerie 2D de secours, SEO DOM).
- `src/shops/` : données et configurations des boutiques (`L'Arbre Blanc` par défaut).

## Personnalisation rapide (Phase 1)

Modifiez `src/shops/larbreBlanc.ts` et `src/shops/larbreBlancProducts.json` pour adapter les salles, la palette et les produits.

## Développement et déploiement statique (Vercel / Netlify)

```bash
npm install
npm run dev      # Lance le serveur local sur le port 3000
npm run build    # Génère le dossier statique dist/
```

- **Commande de build** : `npm run build`
- **Dossier de sortie** : `dist`
- Aucun backend ni clé API requis.
