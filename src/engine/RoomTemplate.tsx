import { useMemo } from 'react';
import type { Product, RoomConfig, ShopPalette } from '../types/shop';
import type { EngineMaterials } from './sharedResources';
import { Pedestal } from './Pedestal';

interface RoomTemplateProps {
  room: RoomConfig;
  products: Product[];
  palette: ShopPalette;
  fontSerif: string;
  materials: EngineMaterials;
  selectedProductId: string | null;
  hoveredProductId: string | null;
  isLowPerf: boolean;
  prefersReducedMotion: boolean;
  onSelectProduct: (product: Product) => void;
  onHoverProduct: (productId: string | null) => void;
}

/**
 * Gabarit de salle configurable (`RoomTemplate`) :
 * Décline 4 architectures distinctes pilotées par `room.gabarit` :
 * - rotonde : salon circulaire avec tapis rond, colonnes et couronne lumineuse
 * - galerie-lineaire : couloir muséal allongé avec tapis central et pilastres rythmés
 * - alcove : sanctuaire intime à 3 niches cintrées encadrées
 * - salle-ouverte : pavillon contemporain aéré à poutres flottantes et dalle minérale
 */
export function RoomTemplate({
  room,
  products,
  palette,
  fontSerif,
  materials,
  selectedProductId,
  hoveredProductId,
  isLowPerf,
  prefersReducedMotion,
  onSelectProduct,
  onHoverProduct,
}: RoomTemplateProps) {
  const roomYaw = useMemo(() => {
    const [dx, dz] = room.directionVersCamera;
    return Math.atan2(dx, dz);
  }, [room.directionVersCamera]);

  return (
    <group name={`room-${room.id}-${room.gabarit}`}>
      <group position={room.centre3D} rotation={[0, roomYaw, 0]}>
        {room.gabarit === 'rotonde' && (
          <>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -0.5]}>
              <circleGeometry args={[4.4, 48]} />
              <meshStandardMaterial color={palette.noirVelours} roughness={0.85} metalness={0.05} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.013, -0.5]}>
              <ringGeometry args={[4.35, 4.46, 48]} />
              <primitive object={materials.orDoux} attach="material" />
            </mesh>

            <mesh position={[0, 3.1, -5.2]} receiveShadow={!isLowPerf}>
              <boxGeometry args={[10.4, 6.2, 0.4]} />
              <primitive object={materials.cremeMur} attach="material" />
            </mesh>
            <mesh position={[-5.3, 3.1, -0.2]} receiveShadow={!isLowPerf}>
              <boxGeometry args={[0.4, 6.2, 10.4]} />
              <primitive object={materials.cremeMur} attach="material" />
            </mesh>
            <mesh position={[5.3, 3.1, -0.2]} receiveShadow={!isLowPerf}>
              <boxGeometry args={[0.4, 6.2, 10.4]} />
              <primitive object={materials.cremeMur} attach="material" />
            </mesh>

            <mesh position={[0, 2.75, -4.96]}>
              <boxGeometry args={[4.2, 3.8, 0.08]} />
              <meshStandardMaterial color={room.couleurAccent} roughness={0.55} metalness={0.18} />
            </mesh>
            <mesh position={[0, 2.75, -4.9]}>
              <torusGeometry args={[1.65, 0.055, 12, 48, Math.PI]} />
              <primitive object={materials.orDoux} attach="material" />
            </mesh>

            <mesh position={[-3.8, 2.4, -4.65]} material={materials.pierreChaude}>
              <cylinderGeometry args={[0.22, 0.25, 4.8, 20]} />
            </mesh>
            <mesh position={[3.8, 2.4, -4.65]} material={materials.pierreChaude}>
              <cylinderGeometry args={[0.22, 0.25, 4.8, 20]} />
            </mesh>

            <group position={[0, 5.4, -0.6]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[2.3, 0.05, 12, 48]} />
                <primitive object={materials.orDoux} attach="material" />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
                <ringGeometry args={[2.0, 2.25, 48]} />
                <primitive object={materials.lumierePlafond} attach="material" />
              </mesh>
            </group>
          </>
        )}

        {room.gabarit === 'galerie-lineaire' && (
          <>
            {/* Long tapis d'allée linéaire */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -0.4]}>
              <planeGeometry args={[3.2, 8.6]} />
              <meshStandardMaterial color={palette.noirVelours} roughness={0.82} metalness={0.08} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.63, 0.013, -0.4]}>
              <planeGeometry args={[0.07, 8.6]} />
              <primitive object={materials.orDoux} attach="material" />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.63, 0.013, -0.4]}>
              <planeGeometry args={[0.07, 8.6]} />
              <primitive object={materials.orDoux} attach="material" />
            </mesh>

            {/* Murs resserrés façon galerie de musée */}
            <mesh position={[0, 3.0, -5.0]} receiveShadow={!isLowPerf}>
              <boxGeometry args={[9.2, 6.0, 0.4]} />
              <primitive object={materials.cremeMur} attach="material" />
            </mesh>
            <mesh position={[-4.6, 3.0, -0.2]} receiveShadow={!isLowPerf}>
              <boxGeometry args={[0.4, 6.0, 9.8]} />
              <primitive object={materials.cremeMur} attach="material" />
            </mesh>
            <mesh position={[4.6, 3.0, -0.2]} receiveShadow={!isLowPerf}>
              <boxGeometry args={[0.4, 6.0, 9.8]} />
              <primitive object={materials.cremeMur} attach="material" />
            </mesh>

            {/* Pilastres verticaux rythmés le long des murs */}
            {[-2.4, 0, 2.4].map((zPos, i) => (
              <group key={i} position={[0, 0, zPos]}>
                <mesh position={[-4.25, 2.75, 0]} material={materials.pierreChaude}>
                  <boxGeometry args={[0.35, 5.5, 0.35]} />
                </mesh>
                <mesh position={[4.25, 2.75, 0]} material={materials.pierreChaude}>
                  <boxGeometry args={[0.35, 5.5, 0.35]} />
                </mesh>
              </group>
            ))}

            {/* Mur focal au fond teinté de la couleur d'accent */}
            <mesh position={[0, 2.6, -4.75]}>
              <boxGeometry args={[3.4, 3.8, 0.08]} />
              <meshStandardMaterial color={room.couleurAccent} roughness={0.5} metalness={0.2} />
            </mesh>

            {/* Rails lumineux linéaires au plafond */}
            <mesh position={[-1.4, 5.3, -0.4]}>
              <boxGeometry args={[0.12, 0.08, 7.2]} />
              <primitive object={materials.lumierePlafond} attach="material" />
            </mesh>
            <mesh position={[1.4, 5.3, -0.4]}>
              <boxGeometry args={[0.12, 0.08, 7.2]} />
              <primitive object={materials.lumierePlafond} attach="material" />
            </mesh>
          </>
        )}

        {room.gabarit === 'alcove' && (
          <>
            {/* Sol octogonal / carré intimiste */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -0.6]}>
              <planeGeometry args={[7.6, 7.6]} />
              <meshStandardMaterial color={palette.noirVelours} roughness={0.88} metalness={0.04} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, -0.6]}>
              <ringGeometry args={[3.5, 3.62, 4]} />
              <primitive object={materials.orDoux} attach="material" />
            </mesh>

            {/* Murs enveloppants */}
            <mesh position={[0, 3.0, -5.2]} receiveShadow={!isLowPerf}>
              <boxGeometry args={[10.4, 6.0, 0.4]} />
              <primitive object={materials.cremeMur} attach="material" />
            </mesh>
            <mesh position={[-5.1, 3.0, -0.2]} receiveShadow={!isLowPerf}>
              <boxGeometry args={[0.4, 6.0, 10.2]} />
              <primitive object={materials.cremeMur} attach="material" />
            </mesh>
            <mesh position={[5.1, 3.0, -0.2]} receiveShadow={!isLowPerf}>
              <boxGeometry args={[0.4, 6.0, 10.2]} />
              <primitive object={materials.cremeMur} attach="material" />
            </mesh>

            {/* 3 niches cintrées (fond + gauche + droite) */}
            {[
              { pos: [0, 2.5, -4.92] as [number, number, number], rotY: 0 },
              { pos: [-4.82, 2.5, -0.8] as [number, number, number], rotY: Math.PI / 2 },
              { pos: [4.82, 2.5, -0.8] as [number, number, number], rotY: -Math.PI / 2 },
            ].map((niche, idx) => (
              <group key={idx} position={niche.pos} rotation={[0, niche.rotY, 0]}>
                <mesh>
                  <boxGeometry args={[2.8, 3.6, 0.1]} />
                  <meshStandardMaterial color={room.couleurAccent} roughness={0.62} metalness={0.14} />
                </mesh>
                <mesh position={[0, 0.65, 0.08]}>
                  <torusGeometry args={[1.15, 0.055, 12, 40, Math.PI]} />
                  <primitive object={materials.orDoux} attach="material" />
                </mesh>
              </group>
            ))}

            {/* Lustre carré minimaliste */}
            <mesh position={[0, 5.25, -0.8]} rotation={[Math.PI / 2, 0, Math.PI / 4]}>
              <torusGeometry args={[1.8, 0.045, 10, 4]} />
              <primitive object={materials.lumierePlafond} attach="material" />
            </mesh>
          </>
        )}

        {room.gabarit === 'salle-ouverte' && (
          <>
            {/* Îlot minéral central sans murs fermés */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, -0.4]}>
              <planeGeometry args={[8.4, 8.2]} />
              <meshStandardMaterial color={palette.pierreChaude} roughness={0.55} metalness={0.08} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.016, -0.4]}>
              <ringGeometry args={[2.1, 2.18, 48]} />
              <primitive object={materials.orDoux} attach="material" />
            </mesh>

            {/* Paravents architecturaux bas et ouverts */}
            <mesh position={[-3.2, 1.8, -4.6]} material={materials.cremeMur}>
              <boxGeometry args={[2.8, 3.6, 0.24]} />
            </mesh>
            <mesh position={[3.2, 1.8, -4.6]} material={materials.cremeMur}>
              <boxGeometry args={[2.8, 3.6, 0.24]} />
            </mesh>
            <mesh position={[0, 1.6, -4.8]}>
              <boxGeometry args={[2.4, 3.2, 0.1]} />
              <meshStandardMaterial color={room.couleurAccent} roughness={0.45} metalness={0.22} />
            </mesh>

            {/* 4 colonnes fines de pavillon + verrière lumineuse */}
            {[
              [-4.2, 2.6, -4.2],
              [4.2, 2.6, -4.2],
              [-4.2, 2.6, 3.2],
              [4.2, 2.6, 3.2],
            ].map((p, i) => (
              <mesh key={i} position={p as [number, number, number]} material={materials.orDoux}>
                <cylinderGeometry args={[0.11, 0.11, 5.2, 16]} />
              </mesh>
            ))}

            <group position={[0, 5.2, -0.5]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[2.9, 0.04, 10, 48]} />
                <primitive object={materials.orDoux} attach="material" />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
                <ringGeometry args={[2.65, 2.85, 48]} />
                <primitive object={materials.lumierePlafond} attach="material" />
              </mesh>
            </group>
          </>
        )}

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

      {products.map((product) => (
        <Pedestal
          key={product.id}
          product={product}
          faceDirection={room.directionVersCamera}
          palette={palette}
          fontSerif={fontSerif}
          materials={materials}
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
