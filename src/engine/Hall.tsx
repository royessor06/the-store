import { useMemo } from 'react';
import * as THREE from 'three';
import type { ShopMaterialsConfig, ShopPalette } from '../types/shop';
import { getMarbleFloorTexture } from './proceduralTextures';
import type { EngineMaterials } from './sharedResources';

interface HallProps {
  isLowPerf: boolean;
  palette: ShopPalette;
  materiaux: ShopMaterialsConfig;
  materials: EngineMaterials;
  roomCount: number;
}

/**
 * Hall d'entrée central générique :
 * - Sol brillant texturé selon materiaux.sol et la palette
 * - Sculpture centrale stylisée (arbre blanc abstrait)
 * - Arches dorées vers les salles configurées
 * - Plafond circulaire lumineux
 */
export function Hall({
  isLowPerf,
  palette,
  materiaux,
  materials,
  roomCount,
}: HallProps) {
  const floorTexture = useMemo(() => getMarbleFloorTexture(palette), [palette]);

  const archRotations = useMemo(() => {
    const base = [0, -Math.PI / 2, Math.PI / 2, Math.PI];
    return base.slice(0, Math.max(1, Math.min(4, roomCount)));
  }, [roomCount]);

  const branches = useMemo(
    () => [
      { pos: [0.42, 2.35, 0.18] as [number, number, number], rot: [0.2, 0.2, -0.58] as [number, number, number], len: 1.55, rad: 0.09 },
      { pos: [-0.45, 2.5, -0.15] as [number, number, number], rot: [-0.18, 0.1, 0.55] as [number, number, number], len: 1.6, rad: 0.085 },
      { pos: [0.12, 2.7, -0.42] as [number, number, number], rot: [-0.55, 0.2, -0.1] as [number, number, number], len: 1.45, rad: 0.075 },
      { pos: [-0.15, 2.65, 0.44] as [number, number, number], rot: [0.52, -0.15, 0.15] as [number, number, number], len: 1.4, rad: 0.075 },
      { pos: [0, 3.25, 0] as [number, number, number], rot: [0.05, 0, -0.08] as [number, number, number], len: 1.2, rad: 0.065 },
    ],
    [],
  );

  const canopies = useMemo(
    () => [
      { pos: [0, 4.05, 0] as [number, number, number], scale: [1.35, 0.62, 1.35] as [number, number, number] },
      { pos: [1.05, 3.35, 0.38] as [number, number, number], scale: [0.92, 0.46, 0.92] as [number, number, number] },
      { pos: [-1.05, 3.45, -0.35] as [number, number, number], scale: [0.95, 0.48, 0.95] as [number, number, number] },
      { pos: [0.25, 3.6, -0.98] as [number, number, number], scale: [0.85, 0.42, 0.85] as [number, number, number] },
      { pos: [-0.28, 3.5, 0.95] as [number, number, number], scale: [0.85, 0.42, 0.85] as [number, number, number] },
    ],
    [],
  );

  return (
    <group name="central-hall">
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow={!isLowPerf}
      >
        <planeGeometry args={[74, 74]} />
        <meshStandardMaterial
          map={floorTexture}
          roughness={isLowPerf ? Math.max(0.35, materiaux.sol.rugosite) : materiaux.sol.rugosite}
          metalness={materiaux.sol.metalness}
          color={materiaux.sol.couleur}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]}>
        <ringGeometry args={[2.1, 4.8, 64]} />
        <meshStandardMaterial
          color={palette.noirVelours}
          roughness={0.22}
          metalness={0.14}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[4.76, 4.88, 64]} />
        <primitive object={materials.orDoux} attach="material" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[2.06, 2.16, 64]} />
        <primitive object={materials.orDoux} attach="material" />
      </mesh>

      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.16, 0]} receiveShadow={!isLowPerf} castShadow={!isLowPerf}>
          <cylinderGeometry args={[1.65, 1.8, 0.32, 48]} />
          <primitive object={materials.pierreChaude} attach="material" />
        </mesh>
        <mesh position={[0, 0.33, 0]}>
          <cylinderGeometry args={[1.45, 1.45, 0.04, 48]} />
          <primitive object={materials.orDoux} attach="material" />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[1.95, 2.02, 0.16, 48]} />
          <primitive object={materials.noirVelours} attach="material" />
        </mesh>

        <group position={[0, 0.35, 0]}>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.26, 0.34, 0.16, 24]} />
            <primitive object={materials.orDoux} attach="material" />
          </mesh>

          <mesh position={[0, 1.25, 0]} castShadow={!isLowPerf}>
            <cylinderGeometry args={[0.14, 0.24, 2.3, 24]} />
            <primitive object={materials.arbreBlanc} attach="material" />
          </mesh>

          <mesh position={[0, 1.55, 0]} rotation={[Math.PI / 2.2, 0.2, 0]}>
            <torusGeometry args={[0.55, 0.018, 12, 48]} />
            <primitive object={materials.orDoux} attach="material" />
          </mesh>

          {branches.map((b, i) => (
            <mesh key={i} position={b.pos} rotation={b.rot} castShadow={!isLowPerf}>
              <cylinderGeometry args={[b.rad * 0.65, b.rad, b.len, 16]} />
              <primitive object={materials.arbreBlanc} attach="material" />
            </mesh>
          ))}

          {canopies.map((c, i) => (
            <mesh key={i} position={c.pos} scale={c.scale} castShadow={!isLowPerf}>
              <sphereGeometry args={[0.9, 28, 20]} />
              <primitive object={materials.arbreBlanc} attach="material" />
            </mesh>
          ))}
        </group>
      </group>

      {archRotations.map((rotY, index) => (
        <group key={index} rotation={[0, rotY, 0]}>
          <group position={[0, 0, -8.5]}>
            <mesh position={[-2.35, 2.2, 0]} castShadow={!isLowPerf} receiveShadow={!isLowPerf}>
              <boxGeometry args={[0.48, 4.4, 0.72]} />
              <primitive object={materials.pierreChaude} attach="material" />
            </mesh>
            <mesh position={[-2.35, 0.16, 0]}>
              <boxGeometry args={[0.58, 0.32, 0.82]} />
              <primitive object={materials.orDoux} attach="material" />
            </mesh>

            <mesh position={[2.35, 2.2, 0]} castShadow={!isLowPerf} receiveShadow={!isLowPerf}>
              <boxGeometry args={[0.48, 4.4, 0.72]} />
              <primitive object={materials.pierreChaude} attach="material" />
            </mesh>
            <mesh position={[2.35, 0.16, 0]}>
              <boxGeometry args={[0.58, 0.32, 0.82]} />
              <primitive object={materials.orDoux} attach="material" />
            </mesh>

            <mesh position={[0, 4.35, 0]} castShadow={!isLowPerf}>
              <torusGeometry args={[2.35, 0.18, 16, 48, Math.PI]} />
              <primitive object={materials.orDoux} attach="material" />
            </mesh>

            <mesh position={[0, 4.35, 0]}>
              <torusGeometry args={[2.1, 0.045, 10, 40, Math.PI]} />
              <primitive object={materials.orSatine} attach="material" />
            </mesh>

            <mesh position={[-4.2, 3.6, 0]}>
              <boxGeometry args={[3.2, 7.2, 0.45]} />
              <primitive object={materials.cremeMur} attach="material" />
            </mesh>
            <mesh position={[4.2, 3.6, 0]}>
              <boxGeometry args={[3.2, 7.2, 0.45]} />
              <primitive object={materials.cremeMur} attach="material" />
            </mesh>
          </group>
        </group>
      ))}

      <group position={[0, 7.2, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[6.4, 0.35, 16, 64]} />
          <primitive object={materials.cremeMur} attach="material" />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.15, 0]}>
          <torusGeometry args={[5.85, 0.09, 12, 64]} />
          <primitive object={materials.orDoux} attach="material" />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.12, 0]}>
          <ringGeometry args={[4.4, 5.75, 64]} />
          <primitive object={materials.lumierePlafond} attach="material" />
        </mesh>

        <mesh position={[0, 0.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[6.5, 48]} />
          <meshStandardMaterial
            color={palette.beigeCreme}
            emissive="#FFF5DF"
            emissiveIntensity={0.28}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}
