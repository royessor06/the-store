# Template Boutique Virtuelle 3D — `---__-JE NE SAIS PAS QUOI PRENDRE-__---`

Galerie e-commerce 3D immersive, responsive et optimisée mobile d'abord, construite avec React, TypeScript, Tailwind CSS, Three.js (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`) et Framer Motion.

## Personnalisation rapide

### 1. Modifier l'identité, la palette et les salles (`src/config/shop.ts`)

Toutes les constantes de marque et de mise en scène sont centralisées dans `src/config/shop.ts` :

- `nom`, `slogan`, `langue`
- `palette` (`beigeCreme`, `orDoux`, `noirVelours`, `rosePoudre`)
- `textes` (libellé du bouton d'achat affilié, mention légale Amazon, textes de navigation)
- `salles` (nom, thème, description courte en serif, couleur d'accent, position et cadrage caméra des 4 salles)

### 2. Modifier ou ajouter des produits (`src/config/products.json`)

Chaque entrée du tableau JSON représente un produit posé sur un socle :

```json
{
  "id": "lum-01",
  "nom": "Lampe Champignon Albâtre",
  "salle": "lumiere",
  "image": "/images/mon-produit.jpg",
  "descriptionCourte": "Description éditoriale courte.",
  "prixIndicatif": "118 €",
  "lienAffiliation": "https://www.amazon.fr/dp/VOTRE_ASIN?tag=votretag-21",
  "position3D": [-3.0, 0, -17.8],
  "typeFormeRepli": "lampe"
}
```

- `salle` : `"lumiere"`, `"matieres"`, `"jardin"` ou `"sonore"`.
- `typeFormeRepli` : `"vase"`, `"lampe"`, `"sculpture"`, `"cadre"`, `"diffuseur"` ou `"horloge"`.
- `modelUrl` *(optionnel)* : chemin vers un fichier `.glb` placé dans `public/models/` (ex. `"/models/lampe.glb"`). Lorsqu'il est renseigné, le modèle 3D est chargé automatiquement via `useGLTF`.

## Développement et déploiement statique (Vercel / Netlify)

```bash
npm install
npm run dev      # Lance le serveur local
npm run build    # Génère le dossier statique dist/
```

Pour déployer sur **Vercel** ou **Netlify** :
- **Commande de build** : `npm run build`
- **Dossier de sortie** : `dist`
- Aucun backend ni base de données requis.
