import type { ProductInput, ShopConfig } from '../types/shop';
import rawProducts from './larbreBlancProducts.json';

interface LegacyProductJson {
  id: string;
  nom: string;
  salle: string;
  image: string;
  descriptionCourte: string;
  prixIndicatif: string;
  lienAffiliation: string;
  position3D: [number, number, number];
  typeFormeRepli: ProductInput['typeFormeRepli'];
  modelUrl?: string;
}

const produits: ProductInput[] = (rawProducts as LegacyProductJson[]).map((p) => ({
  id: p.id,
  nom: p.nom,
  salle: p.salle,
  image: p.image,
  descriptionCourte: p.descriptionCourte,
  prixIndicatif: p.prixIndicatif,
  actions: [
    {
      type: 'affiliation',
      label: 'Voir le prix sur Amazon',
      url: p.lienAffiliation,
    },
  ],
  position3D: p.position3D,
  typeFormeRepli: p.typeFormeRepli,
  modelUrl: p.modelUrl,
}));

/**
 * Boutique de référence : L'Arbre Blanc (thème Maison, gabarit Rotonde).
 */
export const LARBRE_BLANC_CONFIG: ShopConfig = {
  identite: {
    id: 'larbre-blanc',
    nom: "L'Arbre Blanc",
    slogan: "Objets choisis, rêves d'ambiance",
    langue: 'fr',
  },
  theme: {
    preset: 'maison',
  },
  architecture: {
    hallCamera: {
      position: [5.4, 2.35, 6.2],
      cible: [0, 1.75, 0],
      dureeTransitionSec: 1.5,
    },
    salles: [
      {
        id: 'lumiere',
        nom: 'Salon Lumière',
        theme: 'Luminaires & clartés',
        description:
          'Halos tamisés, verre opalin et silhouettes sculpturales pour sculpter le soir.',
        gabarit: 'rotonde',
        couleurAccent: '#C8A96A',
      },
      {
        id: 'matieres',
        nom: 'Atelier Matières',
        theme: 'Céramiques & tactile',
        description:
          'Grès brut, laiton brossé et formes organiques pensées pour la main et le regard.',
        gabarit: 'rotonde',
        couleurAccent: '#DFD2BC',
      },
      {
        id: 'jardin',
        nom: "Jardin d'Hiver",
        theme: 'Botanique & senteurs',
        description:
          'Soliflores délicats, herbiers minéraux et notes boisées pour suspendre le temps.',
        gabarit: 'rotonde',
        couleurAccent: '#E8C4C4',
      },
      {
        id: 'sonore',
        nom: 'Cabinet Sonore',
        theme: 'Écoute & rituels',
        description:
          "Objets d'écoute, horlogerie silencieuse et compagnons des nuits calmes.",
        gabarit: 'rotonde',
        couleurAccent: '#C8A96A',
      },
    ],
  },
  produits,
  textes: {
    boutonEntrer: 'Entrer dans la boutique',
    boutonAchat: 'Voir le prix sur Amazon',
    mentionLegaleAffiliation:
      'En tant que Partenaire Amazon, je réalise un bénéfice sur les achats remplissant les conditions requises.',
    boutonAccueil: 'Accueil',
    boutonTousProduits: 'Tous les produits',
    titreHall: 'Grand Hall',
    descriptionHall:
      "Sous l'arbre blanc et les arches dorées, choisissez une atmosphère à explorer.",
    chargement: 'Préparation de la galerie',
    produitPrecedent: 'Produit précédent',
    produitSuivant: 'Produit suivant',
    fermerFiche: 'Fermer la fiche produit',
    sonActif: 'Couper le son ambiant',
    sonInactif: 'Activer le son ambiant',
    pleinEcranActif: 'Quitter le plein écran',
    pleinEcranInactif: 'Passer en plein écran',
  },
};
