import { Component, Suspense, useMemo, type ReactNode } from 'react';
import { useGLTF } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import type { FallbackShapeType, Product, ShopPalette } from '../types/shop';
import { getProductPanelTexture } from './proceduralTextures';
import { SHARED_GEOMETRIES, type EngineMaterials } from './sharedResources';

interface ProductBillboardProps {
  product: Product;
  palette: ShopPalette;
  fontSerif: string;
  materials: EngineMaterials;
  isHovered: boolean;
  isSelected: boolean;
  isLowPerf: boolean;
}

class ModelErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function GLTFProductModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const cloned = useMemo(() => scene.clone(), [scene]);
  return <primitive object={cloned} position={[0, 0.05, 0]} scale={0.75} />;
}

function FallbackMiniature({
  type,
  materials,
}: {
  type: FallbackShapeType;
  materials: EngineMaterials;
}) {
  switch (type) {
    case 'lampe':
      return (
        <group position={[0.32, 0.02, 0.24]} scale={0.55}>
          <mesh position={[0, 0.14, 0]} material={materials.orDoux}>
            <cylinderGeometry args={[0.06, 0.09, 0.28, 16]} />
          </mesh>
          <mesh position={[0, 0.3, 0]} material={materials.arbreBlanc}>
            <sphereGeometry args={[0.18, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </mesh>
        </group>
      );
    case 'vase':
      return (
        <group position={[0.32, 0.02, 0.24]} scale={0.55}>
          <mesh position={[0, 0.2, 0]} material={materials.rosePoudre}>
            <torusGeometry args={[0.16, 0.055, 14, 28]} />
          </mesh>
          <mesh position={[0, 0.38, 0]} material={materials.orDoux}>
            <cylinderGeometry args={[0.04, 0.05, 0.06, 16]} />
          </mesh>
        </group>
      );
    case 'diffuseur':
      return (
        <group position={[0.32, 0.02, 0.24]} scale={0.55}>
          <mesh position={[0, 0.14, 0]} material={materials.cremeMur}>
            <cylinderGeometry args={[0.12, 0.13, 0.28, 18]} />
          </mesh>
          <mesh position={[0, 0.36, 0]} rotation={[0, 0, 0.22]} material={materials.orDoux}>
            <cylinderGeometry args={[0.012, 0.012, 0.24, 8]} />
          </mesh>
          <mesh position={[0, 0.36, 0]} rotation={[0, 0, -0.2]} material={materials.orDoux}>
            <cylinderGeometry args={[0.012, 0.012, 0.24, 8]} />
          </mesh>
        </group>
      );
    case 'horloge':
      return (
        <group position={[0.32, 0.02, 0.24]} scale={0.55}>
          <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.orDoux}>
            <torusGeometry args={[0.16, 0.025, 12, 28]} />
          </mesh>
          <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.noirVelours}>
            <cylinderGeometry args={[0.14, 0.14, 0.03, 24]} />
          </mesh>
        </group>
      );
    case 'cadre':
      return (
        <group position={[0.32, 0.02, 0.24]} scale={0.55}>
          <mesh position={[0, 0.2, 0]} material={materials.orDoux}>
            <boxGeometry args={[0.24, 0.32, 0.03]} />
          </mesh>
          <mesh position={[0, 0.2, 0.018]} material={materials.cremeMur}>
            <boxGeometry args={[0.18, 0.26, 0.01]} />
          </mesh>
        </group>
      );
    default:
      return (
        <group position={[0.32, 0.02, 0.24]} scale={0.55}>
          <mesh position={[0, 0.16, 0]} material={materials.pierreChaude}>
            <octahedronGeometry args={[0.16, 0]} />
          </mesh>
        </group>
      );
  }
}

/**
 * Représentation 3D d'un produit sur son socle :
 * panneau texturé double-face avec cadre métallique et forme miniature de repli.
 */
export function ProductBillboard({
  product,
  palette,
  fontSerif,
  materials,
  isHovered,
  isSelected,
  isLowPerf,
}: ProductBillboardProps) {
  const { invalidate } = useThree();

  const texture = useMemo(
    () =>
      getProductPanelTexture(
        product.id,
        product.image,
        product.nom,
        product.prixIndicatif,
        palette,
        fontSerif,
        invalidate,
      ),
    [
      product.id,
      product.image,
      product.nom,
      product.prixIndicatif,
      palette,
      fontSerif,
      invalidate,
    ],
  );

  const billboardFallback = (
    <group>
      <mesh position={[0, 0.06, 0]} material={materials.orDoux}>
        <boxGeometry args={[0.34, 0.1, 0.14]} />
      </mesh>

      <mesh
        geometry={SHARED_GEOMETRIES.panneauCadre}
        position={[0, 0.76, 0]}
        castShadow={!isLowPerf}
      >
        <meshStandardMaterial
          color={palette.orDoux}
          metalness={0.76}
          roughness={0.26}
          emissive={isHovered || isSelected ? palette.orDoux : '#000000'}
          emissiveIntensity={isHovered || isSelected ? 0.22 : 0}
        />
      </mesh>

      <mesh geometry={SHARED_GEOMETRIES.panneauFace} position={[0, 0.76, 0.031]}>
        <meshStandardMaterial map={texture} roughness={0.45} metalness={0.04} />
      </mesh>

      <mesh
        geometry={SHARED_GEOMETRIES.panneauFace}
        position={[0, 0.76, -0.031]}
        rotation={[0, Math.PI, 0]}
      >
        <meshStandardMaterial map={texture} roughness={0.45} metalness={0.04} />
      </mesh>

      <FallbackMiniature type={product.typeFormeRepli} materials={materials} />
    </group>
  );

  if (product.modelUrl) {
    return (
      <ModelErrorBoundary fallback={billboardFallback}>
        <Suspense fallback={billboardFallback}>
          <GLTFProductModel url={product.modelUrl} />
        </Suspense>
      </ModelErrorBoundary>
    );
  }

  return billboardFallback;
}
