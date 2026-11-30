# Décisions d'architecture — THE STORE

## Phase 1 : Stabilisation du moteur
1. **Gestionnaire de paquets (`npm`)** : `bun.lock` et `.env.example` ont été supprimés pour ne conserver que `npm` et un déploiement statique sans variables d'environnement secrètes.
2. **Bibliothèque d'animation unique (`framer-motion`)** : le doublon `motion` a été retiré au profit de `framer-motion`, déjà utilisé dans tous les composants d'interface.
3. **Découplage en 3 couches (`src/engine`, `src/ui`, `src/shops`)** : `Engine` et les composants `src/ui/` reçoivent la définition de la boutique (`ShopDefinition`) et la liste des produits par props depuis `App.tsx`, supprimant toute dépendance directe envers `src/shops/`.
4. **Liens d'affiliation d'exemple** : les identifiants provisoires (`votretag-21`, `VOTRE_ASIN`) ont été remplacés par des liens de démonstration propres (`tag=larbreblanc-21`).

## Phase 2 : Système de configuration multi-boutiques
5. **Schéma unifié `ShopConfig` / `ShopDefinition`** : séparation entre la configuration brute saisie/importée (`ShopConfig`, où les coordonnées 3D et surcharges de thème sont optionnelles) et le modèle résolu (`ShopDefinition`) calculé au chargement.
6. **Gabarits architecturaux paramétriques (`RoomTemplate`)** : 4 gabarits distincts (`rotonde`, `galerie-lineaire`, `alcove`, `salle-ouverte`) placent automatiquement les socles dans chaque salle via `layoutEngine.ts`, tout en conservant le placement explicite optionnel pour la parité exacte de « L'Arbre Blanc ».
7. **Thèmes prédéfinis & CSS dynamique** : 4 thèmes (`maison`, `noel`, `mode`, `tech`) pilotent à la fois les matériaux/lumières/brouillard Three.js et les jetons CSS Tailwind (`--color-cream`, `--color-gold`, `--color-velvet`, `--color-blush`) sur la racine React.
8. **Actions d'achat combinables** : chaque produit accepte une liste d'actions (`affiliation`, `whatsapp`, `lien`) résolues par `resolveProductAction()` avec attributs `rel` conformes (`noopener sponsored` pour l'affiliation) et messages `wa.me` pré-remplis.
9. **Validation stricte et SEO dynamique** : `validateShopConfig()` affiche un écran d'erreur explicite (`ConfigErrorScreen`) sans page blanche ; `useDocumentSeo()` met à jour le titre, les balises OpenGraph, le favicon SVG et le JSON-LD Schema.org selon la boutique active dans `?shop=`.
