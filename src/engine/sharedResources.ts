import * as THREE from 'three';
import type { ShopMaterialsConfig, ShopPalette } from '../types/shop';

/**
 * Ressources Three.js partagées :
 * - Géométries statiques uniques pour limiter les allocations
 * - Générateur de matériaux PBR mémoïsés selon la palette et les matériaux de la boutique
 */

export interface EngineMaterials {
  orDoux: THREE.MeshStandardMaterial;
  orSatine: THREE.MeshStandardMaterial;
  noirVelours: THREE.MeshStandardMaterial;
  cremeMur: THREE.MeshStandardMaterial;
  pierreChaude: THREE.MeshStandardMaterial;
  arbreBlanc: THREE.MeshStandardMaterial;
  rosePoudre: THREE.MeshStandardMaterial;
  lumierePlafond: THREE.MeshStandardMaterial;
}

const materialsCache = new Map<string, EngineMaterials>();

export function getEngineMaterials(
  palette: ShopPalette,
  materiaux?: ShopMaterialsConfig,
): EngineMaterials {
  const key = JSON.stringify({ palette, materiaux });
  const existing = materialsCache.get(key);
  if (existing) return existing;

  const socleColor = materiaux?.socles.couleur ?? palette.orDoux;
  const socleRough = materiaux?.socles.rugosite ?? 0.28;
  const socleMetal = materiaux?.socles.metalness ?? 0.78;
  const murColor = materiaux?.murs.couleur ?? palette.beigeCreme;
  const murRough = materiaux?.murs.rugosite ?? 0.85;

  const created: EngineMaterials = {
    orDoux: new THREE.MeshStandardMaterial({
      color: socleColor,
      metalness: socleMetal,
      roughness: socleRough,
    }),
    orSatine: new THREE.MeshStandardMaterial({
      color: socleColor,
      metalness: Math.max(0.2, socleMetal - 0.16),
      roughness: Math.min(0.9, socleRough + 0.1),
    }),
    noirVelours: new THREE.MeshStandardMaterial({
      color: palette.noirVelours,
      metalness: 0.12,
      roughness: 0.78,
    }),
    cremeMur: new THREE.MeshStandardMaterial({
      color: murColor,
      metalness: 0.02,
      roughness: murRough,
    }),
    pierreChaude: new THREE.MeshStandardMaterial({
      color: palette.pierreChaude,
      metalness: 0.04,
      roughness: 0.72,
    }),
    arbreBlanc: new THREE.MeshStandardMaterial({
      color: '#FBF8F3',
      metalness: 0.05,
      roughness: 0.35,
    }),
    rosePoudre: new THREE.MeshStandardMaterial({
      color: palette.rosePoudre,
      metalness: 0.08,
      roughness: 0.55,
    }),
    lumierePlafond: new THREE.MeshStandardMaterial({
      color: '#FFF8EB',
      emissive: '#FFE8BA',
      emissiveIntensity: 1.15,
      roughness: 0.2,
    }),
  };

  materialsCache.set(key, created);
  return created;
}

export const SHARED_GEOMETRIES = {
  socleBase: new THREE.CylinderGeometry(0.62, 0.68, 0.12, 32),
  socleFut: new THREE.CylinderGeometry(0.46, 0.5, 0.82, 32),
  socleCollier: new THREE.CylinderGeometry(0.52, 0.52, 0.06, 32),
  soclePlateau: new THREE.CylinderGeometry(0.54, 0.54, 0.06, 32),
  socleHalo: new THREE.RingGeometry(0.54, 0.63, 40),
  ombreContact: new THREE.PlaneGeometry(1.75, 1.75),
  panneauCadre: new THREE.BoxGeometry(1.06, 1.32, 0.055),
  panneauFace: new THREE.PlaneGeometry(0.98, 1.24),
};
