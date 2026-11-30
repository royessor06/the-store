import type { RoomConfig } from '../types/shop';

/**
 * CONFIGURATION CENTRALISÉE DE LA BOUTIQUE
 * ------------------------------------------------------------
 * Modifiez ce fichier unique pour personnaliser l'identité,
 * la palette de couleurs, les typographies, les textes
 * et l'agencement des 4 salles thématiques.
 */
export const SHOP_CONFIG = {
  nom: '---__-JE NE SAIS PAS QUOI PRENDRE-__---',
  slogan: "Objets choisis, rêves d'ambiance",
  langue: 'fr',

  palette: {
    beigeCreme: '#F3EBDD',
    orDoux: '#C8A96A',
    noirVelours: '#14110F',
    rosePoudre: '#E8C4C4',
    sableClair: '#EAE0CF',
    pierreChaude: '#DFD2BC',
  },

  typographies: {
    titres: '"Cormorant Garamond", Georgia, serif',
    interface: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },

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

  /** Point de vue d'origine dans le hall central */
  hallCamera: {
    position: [5.4, 2.35, 6.2] as [number, number, number],
    cible: [0, 1.75, 0] as [number, number, number],
    dureeTransitionSec: 1.5,
  },

  /** Les 4 salles thématiques accessibles depuis le hall */
  salles: [
    {
      id: 'lumiere',
      nom: 'Salon Lumière',
      theme: 'Luminaires & clartés',
      description:
        'Halos tamisés, verre opalin et silhouettes sculpturales pour sculpter le soir.',
      couleurAccent: '#C8A96A',
      centre3D: [0, 0, -17.5],
      cameraPosition: [0, 2.1, -11.4],
      cameraCible: [0, 1.55, -18.2],
      directionVersCamera: [0, 1],
    },
    {
      id: 'matieres',
      nom: 'Atelier Matières',
      theme: 'Céramiques & tactile',
      description:
        'Grès brut, laiton brossé et formes organiques pensées pour la main et le regard.',
      couleurAccent: '#DFD2BC',
      centre3D: [17.5, 0, 0],
      cameraPosition: [11.4, 2.1, 0],
      cameraCible: [18.2, 1.55, 0],
      directionVersCamera: [-1, 0],
    },
    {
      id: 'jardin',
      nom: "Jardin d'Hiver",
      theme: 'Botanique & senteurs',
      description:
        'Soliflores délicats, herbiers minéraux et notes boisées pour suspendre le temps.',
      couleurAccent: '#E8C4C4',
      centre3D: [-17.5, 0, 0],
      cameraPosition: [-11.4, 2.1, 0],
      cameraCible: [-18.2, 1.55, 0],
      directionVersCamera: [1, 0],
    },
    {
      id: 'sonore',
      nom: 'Cabinet Sonore',
      theme: 'Écoute & rituels',
      description:
        "Objets d'écoute, horlogerie silencieuse et compagnons des nuits calmes.",
      couleurAccent: '#C8A96A',
      centre3D: [0, 0, 17.5],
      cameraPosition: [0, 2.1, 11.4],
      cameraCible: [0, 1.55, 18.2],
      directionVersCamera: [0, -1],
    },
  ] satisfies RoomConfig[],
} as const;
