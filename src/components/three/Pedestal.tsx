import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Product } from '../../types/shop';
import { getContactShadowTexture } from '../../utils/proceduralTextures';
import { SHARED_GEOMETRIES, SHARED_MATERIALS } from './sharedResources';
import { ProductBillboard } from './ProductBillboard';

interface PedestalProps {
  product: Product;
  faceDirection: [number, number];
  isSelected: boolean;
  isHovered: boolean;
  isLowPerf: boolean;
  prefersReducedMotion: boolean;
  onSelect: (product: Product) => void;
  onHoverChange: (productId: string | null) => void;
}

/**
 * Socle doré cylindrique accueillant un produit :
 * - Base étagée, fût doré, collier et plateau noir velours
 * - Halo lumineux doux au survol et à la sélection
 * - Rotation lente du produit présenté au-dessus (désactivée si prefers-reduced-motion)
 */
export function Pedestal({
  product,
  faceDirection,
  isSelected,
  isHovered,
  isLowPerf,
  prefersReducedMotion,
  onSelect,
  onHoverChange,
}: PedestalProps) {
  const haloRef = useRef<THREE.Mesh>(null);
  const displayRef = useRef<THREE.Group>(null);
  const contactShadowTex = getContactShadowTexture();

  // Orientation initiale du panneau face à la caméra de la salle
  const baseYaw = Math.atan2(faceDirection[0], faceDirection[1]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // Animation douce du halo lumineux sur le plateau du socle
    if (haloRef.current) {
      const mat = haloRef.current.material as THREE.MeshStandardMaterial;
      const targetOpacity = isSelected ? 0.95 : isHovered ? 0.8 : 0.16;
      const targetScale = isSelected ? 1.08 : isHovered ? 1.04 : 1.0;

      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, dt * 8);
      haloRef.current.scale.setScalar(
        THREE.MathUtils.lerp(haloRef.current.scale.x, targetScale, dt * 8),
      );
    }

    // Légère rotation lente du panneau/objet au-dessus du socle
    if (displayRef.current) {
      if (isSelected) {
        // Lors de la sélection, ramener doucement le panneau face au visiteur
        displayRef.current.rotation.y = THREE.MathUtils.lerp(
          displayRef.current.rotation.y,
          baseYaw,
          dt * 5,
        );
      } else if (!prefersReducedMotion) {
        // Oscillation / rotation lente élégante autour de l'orientation face caméra
        const t = state.clock.getElapsedTime();
        const sway = Math.sin(t * 0.45 + product.position3D[0]) * 0.28;
        displayRef.current.rotation.y = baseYaw + sway;
      } else {
        displayRef.current.rotation.y = baseYaw;
      }

      // Légère élévation au survol
      const targetY = isHovered || isSelected ? 1.14 : 1.08;
      displayRef.current.position.y = THREE.MathUtils.lerp(
        displayRef.current.position.y,
        targetY,
        dt * 7,
      );
    }
  });

  return (
    <group position={product.position3D}>
      {/* Ombre de contact au sol sous le socle */}
      <mesh
        geometry={SHARED_GEOMETRIES.ombreContact}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.015, 0]}
      >
        <meshBasicMaterial
          map={contactShadowTex}
          transparent
          depthWrite={false}
          opacity={0.55}
        />
      </mesh>

      {/* Corps du socle doré (cliquable et survolable) */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelect(product);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverChange(product.id);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onHoverChange(null);
        }}
      >
        {/* Base inférieure */}
        <mesh
          geometry={SHARED_GEOMETRIES.socleBase}
          material={SHARED_MATERIALS.orSatine}
          position={[0, 0.06, 0]}
          castShadow={!isLowPerf}
          receiveShadow={!isLowPerf}
        />

        {/* Fût cylindrique doré */}
        <mesh
          geometry={SHARED_GEOMETRIES.socleFut}
          material={SHARED_MATERIALS.orDoux}
          position={[0, 0.53, 0]}
          castShadow={!isLowPerf}
          receiveShadow={!isLowPerf}
        />

        {/* Collier supérieur */}
        <mesh
          geometry={SHARED_GEOMETRIES.socleCollier}
          material={SHARED_MATERIALS.orSatine}
          position={[0, 0.97, 0]}
        />

        {/* Plateau noir velours */}
        <mesh
          geometry={SHARED_GEOMETRIES.soclePlateau}
          material={SHARED_MATERIALS.noirVelours}
          position={[0, 1.02, 0]}
          receiveShadow={!isLowPerf}
        />

        {/* Halo lumineux autour du plateau au survol / sélection */}
        <mesh
          ref={haloRef}
          geometry={SHARED_GEOMETRIES.socleHalo}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 1.055, 0]}
        >
          <meshStandardMaterial
            color="#FFE6B0"
            emissive="#C8A96A"
            emissiveIntensity={isHovered || isSelected ? 1.8 : 0.6}
            transparent
            opacity={0.2}
            roughness={0.2}
          />
        </mesh>

        {/* Produit posé sur le socle */}
        <group ref={displayRef} position={[0, 1.08, 0]} rotation={[0, baseYaw, 0]}>
          <ProductBillboard
            product={product}
            isHovered={isHovered}
            isSelected={isSelected}
            isLowPerf={isLowPerf}
          />
        </group>
      </group>
    </group>
  );
}
