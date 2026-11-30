import { useMemo } from 'react';
import type { Product, RoomConfig } from '../../types/shop';
import { SHARED_MATERIALS } from './sharedResources';
import { Pedestal } from './Pedestal';

interface RoomProps {
  room: RoomConfig;
  products: Product[];
  selectedProductId: string | null;
  hoveredProductId: string | null;
  isLowPerf: boolean;
  prefersReducedMotion: boolean;
  onSelectProduct: (product: Product) => void;
  onHoverProduct: (productId: string | null) => void;
}

/**
 * Salle thématique accessible depuis le hall central :
 * - Architecture dédiée (tapis circulaire, murs à niches cintrées, plafond lumineux)
 * - Lumière d'accentuation adaptée au niveau de performance
 * - Exposition de 3 produits sur leurs socles dorés
 */
export function Room({
  room,
  products,
  selectedProductId,
  hoveredProductId,
  isLowPerf,
  prefersReducedMotion,
  onSelectProduct,
  onHoverProduct,
}: RoomProps) {
  // Orientation de l'architecture de la salle pour que son entrée soit face au Hall
  const roomYaw = useMemo(() => {
    const [dx, dz] = room.directionVersCamera;
    return Math.atan2(dx, dz);
  }, [room.directionVersCamera]);

  return (
    <group name={`room-${room.id}`}>
      {/* Enveloppe architecturale orientée depuis le centre de la salle */}
      <group position={room.centre3D} rotation={[0, roomYaw, 0]}>
        {/* Tapis circulaire noir velours bordé d'or au centre de la salle */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -0.5]}>
          <circleGeometry args={[4.4, 48]} />
          <meshStandardMaterial
            color="#1A1614"
            roughness={0.85}
            metalness={0.05}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.013, -0.5]}>
          <ringGeometry args={[4.35, 4.46, 48]} />
          <primitive object={SHARED_MATERIALS.orDoux} attach="material" />
        </mesh>

        {/* Mur de fond en arc de galerie (face à l'entrée) */}
        <mesh position={[0, 3.1, -5.2]} receiveShadow={!isLowPerf}>
          <boxGeometry args={[10.4, 6.2, 0.4]} />
          <primitive object={SHARED_MATERIALS.cremeMur} attach="material" />
        </mesh>

        {/* Murs latéraux symétriques */}
        <mesh position={[-5.3, 3.1, -0.2]} receiveShadow={!isLowPerf}>
          <boxGeometry args={[0.4, 6.2, 10.4]} />
          <primitive object={SHARED_MATERIALS.cremeMur} attach="material" />
        </mesh>
        <mesh position={[5.3, 3.1, -0.2]} receiveShadow={!isLowPerf}>
          <boxGeometry args={[0.4, 6.2, 10.4]} />
          <primitive object={SHARED_MATERIALS.cremeMur} attach="material" />
        </mesh>

        {/* Panneau décoratif central sur le mur du fond (teinte thématique de la salle) */}
        <mesh position={[0, 2.75, -4.96]}>
          <boxGeometry args={[4.2, 3.8, 0.08]} />
          <meshStandardMaterial
            color={room.couleurAccent}
            roughness={0.55}
            metalness={0.18}
          />
        </mesh>

        {/* Arche décorative dorée plaquée sur le mur du fond */}
        <mesh position={[0, 2.75, -4.9]}>
          <torusGeometry args={[1.65, 0.055, 12, 48, Math.PI]} />
          <primitive object={SHARED_MATERIALS.orDoux} attach="material" />
        </mesh>

        {/* Colonnes architecturales d'encadrement */}
        <mesh position={[-3.8, 2.4, -4.65]} material={SHARED_MATERIALS.pierreChaude}>
          <cylinderGeometry args={[0.22, 0.25, 4.8, 20]} />
        </mesh>
        <mesh position={[3.8, 2.4, -4.65]} material={SHARED_MATERIALS.pierreChaude}>
          <cylinderGeometry args={[0.22, 0.25, 4.8, 20]} />
        </mesh>

        {/* Lustre / couronne lumineuse suspendue au plafond de la salle */}
        <group position={[0, 5.4, -0.6]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[2.3, 0.05, 12, 48]} />
            <primitive object={SHARED_MATERIALS.orDoux} attach="material" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
            <ringGeometry args={[2.0, 2.25, 48]} />
            <primitive object={SHARED_MATERIALS.lumierePlafond} attach="material" />
          </mesh>
        </group>

        {/* Lumière d'ambiance locale (désactivée en mode allégé pour économiser les shaders) */}
        {!isLowPerf && (
          <pointLight
            position={[0, 4.6, -0.5]}
            intensity={18}
            distance={14}
            decay={2}
            color="#FFF2DA"
          />
        )}
      </group>

      {/* Socles et produits exposés dans cette salle */}
      {products.map((product) => (
        <Pedestal
          key={product.id}
          product={product}
          faceDirection={room.directionVersCamera}
          isSelected={selectedProductId === product.id}
          isHovered={hoveredProductId === product.id}
          isLowPerf={isLowPerf}
          prefersReducedMotion={prefersReducedMotion}
          onSelect={onSelectProduct}
          onHoverChange={onHoverProduct}
        />
      ))}
    </group>
  );
}
