import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Product, ShopPalette } from '../types/shop';
import { getContactShadowTexture } from './proceduralTextures';
import { SHARED_GEOMETRIES, type EngineMaterials } from './sharedResources';
import { ProductBillboard } from './ProductBillboard';

interface PedestalProps {
  product: Product;
  faceDirection: [number, number];
  palette: ShopPalette;
  fontSerif: string;
  materials: EngineMaterials;
  isSelected: boolean;
  isHovered: boolean;
  isLowPerf: boolean;
  prefersReducedMotion: boolean;
  onSelect: (product: Product) => void;
  onHoverChange: (productId: string | null) => void;
}

/**
 * Socle cylindrique générique recevant un produit :
 * - Base, fût, collier, plateau et halo lumineux au survol/sélection
 * - Légère rotation lente respectant prefers-reduced-motion
 */
export function Pedestal({
  product,
  faceDirection,
  palette,
  fontSerif,
  materials,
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

  const baseYaw = Math.atan2(faceDirection[0], faceDirection[1]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (haloRef.current) {
      const mat = haloRef.current.material as THREE.MeshStandardMaterial;
      const targetOpacity = isSelected ? 0.95 : isHovered ? 0.8 : 0.16;
      const targetScale = isSelected ? 1.08 : isHovered ? 1.04 : 1.0;

      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, dt * 8);
      haloRef.current.scale.setScalar(
        THREE.MathUtils.lerp(haloRef.current.scale.x, targetScale, dt * 8),
      );
    }

    if (displayRef.current) {
      if (isSelected) {
        displayRef.current.rotation.y = THREE.MathUtils.lerp(
          displayRef.current.rotation.y,
          baseYaw,
          dt * 5,
        );
      } else if (!prefersReducedMotion) {
        const t = state.clock.getElapsedTime();
        const sway = Math.sin(t * 0.45 + product.position3D[0]) * 0.28;
        displayRef.current.rotation.y = baseYaw + sway;
      } else {
        displayRef.current.rotation.y = baseYaw;
      }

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
        <mesh
          geometry={SHARED_GEOMETRIES.socleBase}
          material={materials.orSatine}
          position={[0, 0.06, 0]}
          castShadow={!isLowPerf}
          receiveShadow={!isLowPerf}
        />

        <mesh
          geometry={SHARED_GEOMETRIES.socleFut}
          material={materials.orDoux}
          position={[0, 0.53, 0]}
          castShadow={!isLowPerf}
          receiveShadow={!isLowPerf}
        />

        <mesh
          geometry={SHARED_GEOMETRIES.socleCollier}
          material={materials.orSatine}
          position={[0, 0.97, 0]}
        />

        <mesh
          geometry={SHARED_GEOMETRIES.soclePlateau}
          material={materials.noirVelours}
          position={[0, 1.02, 0]}
          receiveShadow={!isLowPerf}
        />

        <mesh
          ref={haloRef}
          geometry={SHARED_GEOMETRIES.socleHalo}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 1.055, 0]}
        >
          <meshStandardMaterial
            color="#FFE6B0"
            emissive={palette.orDoux}
            emissiveIntensity={isHovered || isSelected ? 1.8 : 0.6}
            transparent
            opacity={0.2}
            roughness={0.2}
          />
        </mesh>

        <group ref={displayRef} position={[0, 1.08, 0]} rotation={[0, baseYaw, 0]}>
          <ProductBillboard
            product={product}
            palette={palette}
            fontSerif={fontSerif}
            materials={materials}
            isHovered={isHovered}
            isSelected={isSelected}
            isLowPerf={isLowPerf}
          />
        </group>
      </group>
    </group>
  );
}
