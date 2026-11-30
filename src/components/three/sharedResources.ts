import * as THREE from 'three';
import { SHOP_CONFIG } from '../../config/shop';

/**
 * Ressources Three.js partagées (géométries et matériaux mémoïsés)
 * pour limiter le nombre d'appels de rendu et la consommation mémoire.
 */

export const SHARED_MATERIALS = {
  // Or doux brossé pour arches, socles et détails
  orDoux: new THREE.MeshStandardMaterial({
    color: SHOP_CONFIG.palette.orDoux,
    metalness: 0.78,
    roughness: 0.28,
  }),

  // Or satiné plus mat pour colonnes et bordures
  orSatine: new THREE.MeshStandardMaterial({
    color: '#B89656',
    metalness: 0.62,
    roughness: 0.38,
  }),

  // Noir velours profond pour plateaux et contrastes
  noirVelours: new THREE.MeshStandardMaterial({
    color: SHOP_CONFIG.palette.noirVelours,
    metalness: 0.12,
    roughness: 0.78,
  }),

  // Beige crème architectural (murs, niches, moulures)
  cremeMur: new THREE.MeshStandardMaterial({
    color: SHOP_CONFIG.palette.beigeCreme,
    metalness: 0.02,
    roughness: 0.85,
  }),

  // Pierre chaude légèrement plus soutenue
  pierreChaude: new THREE.MeshStandardMaterial({
    color: SHOP_CONFIG.palette.pierreChaude,
    metalness: 0.04,
    roughness: 0.72,
  }),

  // Blanc nacré pour la sculpture de l'arbre central
  arbreBlanc: new THREE.MeshStandardMaterial({
    color: '#FBF8F3',
    metalness: 0.05,
    roughness: 0.35,
  }),

  // Rose poudré velouté pour touches décoratives
  rosePoudre: new THREE.MeshStandardMaterial({
    color: SHOP_CONFIG.palette.rosePoudre,
    metalness: 0.08,
    roughness: 0.55,
  }),

  // Anneau lumineux doux du plafond
  lumierePlafond: new THREE.MeshStandardMaterial({
    color: '#FFF8EB',
    emissive: '#FFE8BA',
    emissiveIntensity: 1.15,
    roughness: 0.2,
  }),
};

export const SHARED_GEOMETRIES = {
  // Géométries de socle partagées
  socleBase: new THREE.CylinderGeometry(0.62, 0.68, 0.12, 32),
  socleFut: new THREE.CylinderGeometry(0.46, 0.5, 0.82, 32),
  socleCollier: new THREE.CylinderGeometry(0.52, 0.52, 0.06, 32),
  soclePlateau: new THREE.CylinderGeometry(0.54, 0.54, 0.06, 32),
  socleHalo: new THREE.RingGeometry(0.54, 0.63, 40),
  ombreContact: new THREE.PlaneGeometry(1.75, 1.75),

  // Géométrie de panneau produit (cadre + faces)
  panneauCadre: new THREE.BoxGeometry(1.06, 1.32, 0.055),
  panneauFace: new THREE.PlaneGeometry(0.98, 1.24),
};
