/**
 * Schéma TypeScript unifié THE STORE :
 * sert simultanément la configuration multi-boutiques, la validation au démarrage,
 * le moteur 3D (src/engine), l'interface (src/ui) et le Studio.
 */

export type RoomId = string;

export type NavigationViewId = 'accueil' | RoomId | 'tous';

export type RoomTemplateId =
  | 'rotonde'
  | 'galerie-lineaire'
  | 'alcove'
  | 'salle-ouverte';

export type ThemePresetId = 'maison' | 'noel' | 'mode' | 'tech' | 'custom';

export type FallbackShapeType =
  | 'vase'
  | 'lampe'
  | 'sculpture'
  | 'cadre'
  | 'diffuseur'
  | 'horloge';

export type ProductAction =
  | {
      type: 'affiliation';
      label?: string;
      url: string;
    }
  | {
      type: 'whatsapp';
      label?: string;
      phone: string;
      message?: string;
    }
  | {
      type: 'lien';
      label: string;
      url: string;
    };

export interface ShopPalette {
  beigeCreme: string;
  orDoux: string;
  noirVelours: string;
  rosePoudre: string;
  sableClair: string;
  pierreChaude: string;
  fondScene: string;
}

export interface ShopMaterialsConfig {
  sol: {
    couleur: string;
    rugosite: number;
    metalness: number;
  };
  murs: {
    couleur: string;
    rugosite: number;
  };
  socles: {
    couleur: string;
    rugosite: number;
    metalness: number;
  };
}

export interface ShopLightingConfig {
  intensiteGlobale: number;
  couleurCiel: string;
  couleurSol: string;
  couleurCle: string;
  intensiteCle: number;
  exposition: number;
}

export interface ShopFogConfig {
  couleur: string;
  debut: number;
  fin: number;
}

export interface ResolvedTheme {
  preset: ThemePresetId;
  palette: ShopPalette;
  typographies: {
    titres: string;
    interface: string;
  };
  materiaux: ShopMaterialsConfig;
  ambianceLumineuse: ShopLightingConfig;
  brouillard: ShopFogConfig;
}

export interface RoomInputConfig {
  id: RoomId;
  nom: string;
  theme: string;
  description: string;
  gabarit: RoomTemplateId;
  couleurAccent: string;
  /** Coordonnées optionnelles ; calculées automatiquement si absentes */
  centre3D?: [number, number, number];
  cameraPosition?: [number, number, number];
  cameraCible?: [number, number, number];
  directionVersCamera?: [number, number];
}

export interface RoomConfig extends RoomInputConfig {
  centre3D: [number, number, number];
  cameraPosition: [number, number, number];
  cameraCible: [number, number, number];
  directionVersCamera: [number, number];
}

export interface ProductInput {
  id: string;
  nom: string;
  salle: RoomId;
  image: string;
  descriptionCourte: string;
  prixIndicatif: string;
  /** Actions combinables (affiliation, WhatsApp, lien externe) */
  actions: ProductAction[];
  /** Coordonnées 3D optionnelles ; placées automatiquement selon le gabarit si absentes */
  position3D?: [number, number, number];
  typeFormeRepli: FallbackShapeType;
  modelUrl?: string;
}

export interface Product extends ProductInput {
  position3D: [number, number, number];
}

export interface ShopTexts {
  boutonEntrer: string;
  boutonAchat: string;
  mentionLegaleAffiliation: string;
  boutonAccueil: string;
  boutonTousProduits: string;
  titreHall: string;
  descriptionHall: string;
  chargement: string;
  produitPrecedent: string;
  produitSuivant: string;
  fermerFiche: string;
  sonActif: string;
  sonInactif: string;
  pleinEcranActif: string;
  pleinEcranInactif: string;
}

export interface ShopConfig {
  identite: {
    id: string;
    nom: string;
    slogan: string;
    langue: string;
    logo?: string;
  };
  theme: {
    preset: ThemePresetId;
    palette?: Partial<ShopPalette>;
    typographies?: Partial<{
      titres: string;
      interface: string;
    }>;
    materiaux?: {
      sol?: Partial<ShopMaterialsConfig['sol']>;
      murs?: Partial<ShopMaterialsConfig['murs']>;
      socles?: Partial<ShopMaterialsConfig['socles']>;
    };
    ambianceLumineuse?: Partial<ShopLightingConfig>;
    brouillard?: Partial<ShopFogConfig>;
  };
  architecture: {
    hallCamera?: {
      position: [number, number, number];
      cible: [number, number, number];
      dureeTransitionSec: number;
    };
    salles: RoomInputConfig[];
  };
  produits: ProductInput[];
  textes: ShopTexts;
}

/** Représentation prête à l'emploi après validation, fusion du thème et placement 3D */
export interface ShopDefinition {
  id: string;
  nom: string;
  slogan: string;
  langue: string;
  logo?: string;
  themePreset: ThemePresetId;
  palette: ShopPalette;
  typographies: {
    titres: string;
    interface: string;
  };
  materiaux: ShopMaterialsConfig;
  ambianceLumineuse: ShopLightingConfig;
  brouillard: ShopFogConfig;
  textes: ShopTexts;
  hallCamera: {
    position: [number, number, number];
    cible: [number, number, number];
    dureeTransitionSec: number;
  };
  salles: RoomConfig[];
  produits: Product[];
}
