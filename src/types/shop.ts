/**
 * Définitions des types TypeScript pour la boutique virtuelle 3D.
 */

export type RoomId = 'lumiere' | 'matieres' | 'jardin' | 'sonore';

export type NavigationViewId = 'accueil' | RoomId | 'tous';

export type FallbackShapeType =
  | 'vase'
  | 'lampe'
  | 'sculpture'
  | 'cadre'
  | 'diffuseur'
  | 'horloge';

export interface RoomConfig {
  /** Identifiant unique de la salle */
  id: RoomId;
  /** Nom affiché dans la navigation et en titre de salle */
  nom: string;
  /** Courte mention de thème */
  theme: string;
  /** Description poétique affichée en serif en bas de l'écran */
  description: string;
  /** Couleur d'accent architecturale de la salle (hex) */
  couleurAccent: string;
  /** Position centrale [x, y, z] de la salle dans l'espace 3D */
  centre3D: [number, number, number];
  /** Position [x, y, z] de la caméra à l'entrée de la salle */
  cameraPosition: [number, number, number];
  /** Point visé [x, y, z] par la caméra dans la salle */
  cameraCible: [number, number, number];
  /** Direction unitaire [dx, dz] depuis le centre de la salle vers la caméra (pour orienter les panneaux) */
  directionVersCamera: [number, number];
}

export interface Product {
  /** Identifiant unique du produit */
  id: string;
  /** Nom complet du produit */
  nom: string;
  /** Identifiant de la salle où est exposé le produit */
  salle: RoomId;
  /** URL ou Data-URI SVG de l'image produit */
  image: string;
  /** Description courte éditoriale */
  descriptionCourte: string;
  /** Prix indicatif formaté (ex. "89 €") */
  prixIndicatif: string;
  /** Lien d'affiliation Amazon */
  lienAffiliation: string;
  /** Coordonnées [x, y, z] du socle dans la scène 3D */
  position3D: [number, number, number];
  /** Forme 3D de repli posée en volume léger devant/sur le socle */
  typeFormeRepli: FallbackShapeType;
  /** Chemin optionnel vers un modèle .glb (ex: "/models/lampe.glb") */
  modelUrl?: string;
}
