import { Component, Suspense, useMemo, type ReactNode } from 'react';
import { useGLTF } from '@react-three/drei';
import type { FallbackShapeType, Product } from '../../types/shop';
import { getProductPanelTexture } from '../../utils/proceduralTextures';
import { SHARED_GEOMETRIES, SHARED_MATERIALS } from './sharedResources';

interface ProductBillboardProps {
  product: Product;
  isHovered: boolean;
  isSelected: boolean;
  isLowPerf: boolean;
}

/** Limite d'erreur locale si un fichier .glb optionnel est absent ou invalide */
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

/**
 * Emplacement optionnel pour charger un modèle 3D externe (.glb) via useGLTF
 * si l'utilisateur renseigne "modelUrl" dans src/config/products.json.
 */
function GLTFProductModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const cloned = useMemo(() => scene.clone(), [scene]);
  return <primitive object={cloned} position={[0, 0.05, 0]} scale={0.75} />;
}

/**
 * Forme 3D de repli discrète (miniature architecturale posée devant le panneau)
 * pour renforcer l'effet de profondeur sur le socle.
 */
function FallbackMiniature({ type }: { type: FallbackShapeType }) {
  switch (type) {
    case 'lampe':
      return (
        <group position={[0.32, 0.02, 0.24]} scale={0.55}>
          <mesh position={[0, 0.14, 0]} material={SHARED_MATERIALS.orDoux}>
            <cylinderGeometry args={[0.06, 0.09, 0.28, 16]} />
          </mesh>
          <mesh position={[0, 0.3, 0]} material={SHARED_MATERIALS.arbreBlanc}>
            <sphereGeometry args={[0.18, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </mesh>
        </group>
      );
    case 'vase':
      return (
        <group position={[0.32, 0.02, 0.24]} scale={0.55}>
          <mesh position={[0, 0.2, 0]} material={SHARED_MATERIALS.rosePoudre}>
            <torusGeometry args={[0.16, 0.055, 14, 28]} />
          </mesh>
          <mesh position={[0, 0.38, 0]} material={SHARED_MATERIALS.orDoux}>
            <cylinderGeometry args={[0.04, 0.05, 0.06, 16]} />
          </mesh>
        </group>
      );
    case 'diffuseur':
      return (
        <group position={[0.32, 0.02, 0.24]} scale={0.55}>
          <mesh position={[0, 0.14, 0]} material={SHARED_MATERIALS.cremeMur}>
            <cylinderGeometry args={[0.12, 0.13, 0.28, 18]} />
          </mesh>
          <mesh position={[0, 0.36, 0]} rotation={[0, 0, 0.22]} material={SHARED_MATERIALS.orDoux}>
            <cylinderGeometry args={[0.012, 0.012, 0.24, 8]} />
          </mesh>
          <mesh position={[0, 0.36, 0]} rotation={[0, 0, -0.2]} material={SHARED_MATERIALS.orDoux}>
            <cylinderGeometry args={[0.012, 0.012, 0.24, 8]} />
          </mesh>
        </group>
      );
    case 'horloge':
      return (
        <group position={[0.32, 0.02, 0.24]} scale={0.55}>
          <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={SHARED_MATERIALS.orDoux}>
            <torusGeometry args={[0.16, 0.025, 12, 28]} />
          </mesh>
          <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={SHARED_MATERIALS.noirVelours}>
            <cylinderGeometry args={[0.14, 0.14, 0.03, 24]} />
          </mesh>
        </group>
      );
    case 'cadre':
      return (
        <group position={[0.32, 0.02, 0.24]} scale={0.55}>
          <mesh position={[0, 0.2, 0]} material={SHARED_MATERIALS.orDoux}>
            <boxGeometry args={[0.24, 0.32, 0.03]} />
          </mesh>
          <mesh position={[0, 0.2, 0.018]} material={SHARED_MATERIALS.cremeMur}>
            <boxGeometry args={[0.18, 0.26, 0.01]} />
          </mesh>
        </group>
      );
    default:
      return (
        <group position={[0.32, 0.02, 0.24]} scale={0.55}>
          <mesh position={[0, 0.16, 0]} material={SHARED_MATERIALS.pierreChaude}>
            <octahedronGeometry args={[0.16, 0]} />
          </mesh>
        </group>
      );
  }
}

/**
 * Représentation 3D d'un produit :
 * - Panneau 3D texturé double-face avec cadre en laiton et effet de profondeur
 * - Forme 3D miniature de repli assortie
 * - Chargement transparent d'un modèle .glb si "modelUrl" est fourni
 */
export function ProductBillboard({
  product,
  isHovered,
  isSelected,
  isLowPerf,
}: ProductBillboardProps) {
  const texture = useMemo(
    () =>
      getProductPanelTexture(
        product.id,
        product.image,
        product.nom,
        product.prixIndicatif,
      ),
    [product.id, product.image, product.nom, product.prixIndicatif],
  );

  const billboardFallback = (
    <group>
      {/* Petit support d'ancrage en laiton entre le socle et le panneau */}
      <mesh position={[0, 0.06, 0]} material={SHARED_MATERIALS.orDoux}>
        <boxGeometry args={[0.34, 0.1, 0.14]} />
      </mesh>

      {/* Cadre en relief doré offrant une vraie épaisseur 3D */}
      <mesh
        geometry={SHARED_GEOMETRIES.panneauCadre}
        position={[0, 0.76, 0]}
        castShadow={!isLowPerf}
      >
        <meshStandardMaterial
          color={isSelected || isHovered ? '#DFC080' : '#C8A96A'}
          metalness={0.76}
          roughness={0.26}
          emissive={isHovered || isSelected ? '#C8A96A' : '#000000'}
          emissiveIntensity={isHovered || isSelected ? 0.18 : 0}
        />
      </mesh>

      {/* Face avant texturée */}
      <mesh
        geometry={SHARED_GEOMETRIES.panneauFace}
        position={[0, 0.76, 0.031]}
      >
        <meshStandardMaterial
          map={texture}
          roughness={0.45}
          metalness={0.04}
        />
      </mesh>

      {/* Face arrière texturée pour l'observation sous tous les angles */}
      <mesh
        geometry={SHARED_GEOMETRIES.panneauFace}
        position={[0, 0.76, -0.031]}
        rotation={[0, Math.PI, 0]}
      >
        <meshStandardMaterial
          map={texture}
          roughness={0.45}
          metalness={0.04}
        />
      </mesh>

      {/* Volume 3D de repli sur le coin avant du socle */}
      <FallbackMiniature type={product.typeFormeRepli} />
    </group>
  );

  // Si un modèle .glb est spécifié dans products.json, on tente son chargement via useGLTF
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
