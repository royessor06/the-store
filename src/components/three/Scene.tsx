import { useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { SHOP_CONFIG } from '../../config/shop';
import type { NavigationViewId, Product } from '../../types/shop';
import type { DevicePerfProfile } from '../../utils/devicePerf';
import { Hall } from './Hall';
import { Room } from './Room';
import { CameraRig } from './CameraRig';

interface SceneProps {
  products: Product[];
  activeView: NavigationViewId;
  selectedProduct: Product | null;
  hoveredProductId: string | null;
  isScenePaused: boolean;
  perf: DevicePerfProfile;
  onSelectProduct: (product: Product) => void;
  onClearSelection: () => void;
  onHoverProduct: (productId: string | null) => void;
  onContextLost: () => void;
}

/**
 * Pilote le mode frameloop="demand" :
 * - Maintient une rotation douce des produits quand la scène est active et visible
 * - Met automatiquement en pause les rendus lorsque l'onglet est caché,
 *   que l'écran d'accueil masque la scène ou que prefers-reduced-motion est actif.
 */
function DemandAnimator({
  active,
  isLowPerf,
}: {
  active: boolean;
  isLowPerf: boolean;
}) {
  const { invalidate } = useThree();
  const [elapsedAcc, setElapsedAcc] = useState(0);

  useFrame((_, delta) => {
    if (!active) return;
    // Sur appareil modeste, cadence d'animation douce ~30 fps pour ménager le GPU
    if (isLowPerf) {
      const next = elapsedAcc + delta;
      if (next >= 1 / 30) {
        setElapsedAcc(0);
        invalidate();
      } else {
        setElapsedAcc(next);
      }
    } else {
      invalidate();
    }
  });

  useEffect(() => {
    if (active) {
      invalidate();
    }
  }, [active, invalidate]);

  return null;
}

/**
 * Scène 3D principale de la galerie virtuelle.
 * Gère l'éclairage adaptatif, l'environnement HDR procédural,
 * les ombres de contact, le brouillard léger et le post-traitement conditionnel.
 */
export function Scene({
  products,
  activeView,
  selectedProduct,
  hoveredProductId,
  isScenePaused,
  perf,
  onSelectProduct,
  onClearSelection,
  onHoverProduct,
  onContextLost,
}: SceneProps) {
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const shouldAnimateIdle =
    !isScenePaused && !tabHidden && !perf.prefersReducedMotion;

  return (
    <div className="canvas-touch-lock relative h-full w-full">
      <Canvas
        frameloop="demand"
        dpr={[1, perf.maxDpr]}
        shadows={!perf.isLowPerf}
        camera={{ fov: 46, near: 0.1, far: 90, position: SHOP_CONFIG.hallCamera.position }}
        gl={{
          antialias: !perf.isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            'webglcontextlost',
            (e) => {
              e.preventDefault();
              onContextLost();
            },
            false,
          );
        }}
        onPointerMissed={() => {
          if (selectedProduct) {
            onClearSelection();
          }
        }}
      >
        {/* Couleur de fond et brouillard atmosphérique léger assortis au beige crème */}
        <color attach="background" args={['#EFE6D6']} />
        <fog attach="fog" args={['#EFE6D6', 20, 48]} />

        {/* Environnement studio procédural (sans fichier HDR externe) */}
        <Environment resolution={128} frames={1}>
          <Lightformer
            form="ring"
            intensity={1.6}
            color="#FFF5E0"
            position={[0, 8, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[10, 10, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#F3EBDD"
            position={[8, 4, 8]}
            rotation={[0, -Math.PI / 4, 0]}
            scale={[8, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={0.85}
            color="#E8C4C4"
            position={[-8, 3, -6]}
            rotation={[0, Math.PI / 3, 0]}
            scale={[6, 4, 1]}
          />
        </Environment>

        {/* Éclairage principal doux (chaud/froid) */}
        <hemisphereLight args={['#FFF7E8', '#C9B99F', 0.85]} />
        <directionalLight
          position={[8, 14, 6]}
          intensity={1.25}
          color="#FFF3DC"
          castShadow={!perf.isLowPerf}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={1}
          shadow-camera-far={42}
          shadow-camera-left={-22}
          shadow-camera-right={22}
          shadow-camera-top={22}
          shadow-camera-bottom={-22}
          shadow-bias={-0.0005}
        />

        {/* Lumière d'appoint chaude sur l'arbre central (désactivée en mode allégé) */}
        {!perf.isLowPerf && (
          <pointLight
            position={[0, 5.2, 0]}
            intensity={14}
            distance={18}
            decay={2}
            color="#FFEBC2"
          />
        )}

        {/* Ombres de contact réalistes sur appareils performants */}
        {!perf.isLowPerf && (
          <ContactShadows
            position={[0, 0.005, 0]}
            opacity={0.32}
            scale={46}
            blur={2.2}
            far={4.5}
            resolution={256}
            frames={1}
            color="#14110F"
          />
        )}

        {/* Hall central */}
        <Hall isLowPerf={perf.isLowPerf} />

        {/* 4 Salles thématiques pilotées par src/config/shop.ts */}
        {SHOP_CONFIG.salles.map((room) => (
          <Room
            key={room.id}
            room={room}
            products={products.filter((p) => p.salle === room.id)}
            selectedProductId={selectedProduct?.id ?? null}
            hoveredProductId={hoveredProductId}
            isLowPerf={perf.isLowPerf}
            prefersReducedMotion={perf.prefersReducedMotion}
            onSelectProduct={onSelectProduct}
            onHoverProduct={onHoverProduct}
          />
        ))}

        {/* Contrôleur de caméra sans déplacement libre */}
        <CameraRig
          activeView={activeView}
          selectedProduct={selectedProduct}
          prefersReducedMotion={perf.prefersReducedMotion}
          isMobile={perf.isMobile}
        />

        {/* Cadence à la demande pour les rotations lentes */}
        <DemandAnimator active={shouldAnimateIdle} isLowPerf={perf.isLowPerf} />

        {/* Post-traitement léger désactivé automatiquement sur appareils modestes */}
        {!perf.isLowPerf && !perf.prefersReducedMotion && (
          <EffectComposer multisampling={0}>
            <Bloom
              luminanceThreshold={0.92}
              mipmapBlur
              intensity={0.28}
              radius={0.45}
            />
            <Vignette eskil={false} offset={0.22} darkness={0.34} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
