import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import type { NavigationViewId, Product, ShopDefinition } from '../types/shop';
import type { DevicePerfProfile } from './devicePerf';
import { getEngineMaterials } from './sharedResources';
import { Hall } from './Hall';
import { RoomTemplate } from './RoomTemplate';
import { CameraRig } from './CameraRig';

interface EngineProps {
  shop: ShopDefinition;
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

function DemandAnimator({
  active,
  isLowPerf,
}: {
  active: boolean;
  isLowPerf: boolean;
}) {
  const { invalidate } = useThree();
  const elapsedAccRef = useRef(0);

  useFrame((_, delta) => {
    if (!active) return;
    if (isLowPerf) {
      elapsedAccRef.current += delta;
      if (elapsedAccRef.current >= 1 / 30) {
        elapsedAccRef.current = 0;
        invalidate();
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
 * Moteur 3D principal ("Engine") :
 * Utilise RoomTemplate, les matériaux, l'ambiance lumineuse et le brouillard
 * directement depuis ShopDefinition.
 */
export function Engine({
  shop,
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
}: EngineProps) {
  const [tabHidden, setTabHidden] = useState(false);

  const materials = useMemo(
    () => getEngineMaterials(shop.palette, shop.materiaux),
    [shop.palette, shop.materiaux],
  );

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
        camera={{
          fov: 46,
          near: 0.1,
          far: 90,
          position: shop.hallCamera.position,
        }}
        gl={{
          antialias: !perf.isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: shop.ambianceLumineuse.exposition,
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
        <color attach="background" args={[shop.brouillard.couleur]} />
        <fog
          attach="fog"
          args={[
            shop.brouillard.couleur,
            shop.brouillard.debut,
            shop.brouillard.fin,
          ]}
        />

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
            color={shop.palette.beigeCreme}
            position={[8, 4, 8]}
            rotation={[0, -Math.PI / 4, 0]}
            scale={[8, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={0.85}
            color={shop.palette.rosePoudre}
            position={[-8, 3, -6]}
            rotation={[0, Math.PI / 3, 0]}
            scale={[6, 4, 1]}
          />
        </Environment>

        <hemisphereLight
          args={[
            shop.ambianceLumineuse.couleurCiel,
            shop.ambianceLumineuse.couleurSol,
            shop.ambianceLumineuse.intensiteGlobale,
          ]}
        />
        <directionalLight
          position={[8, 14, 6]}
          intensity={shop.ambianceLumineuse.intensiteCle}
          color={shop.ambianceLumineuse.couleurCle}
          castShadow={!perf.isLowPerf}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={1}
          shadow-camera-far={42}
          shadow-camera-left={-24}
          shadow-camera-right={24}
          shadow-camera-top={24}
          shadow-camera-bottom={-24}
          shadow-bias={-0.0005}
        />

        {!perf.isLowPerf && (
          <pointLight
            position={[0, 5.2, 0]}
            intensity={14}
            distance={18}
            decay={2}
            color={shop.ambianceLumineuse.couleurCle}
          />
        )}

        {!perf.isLowPerf && (
          <ContactShadows
            position={[0, 0.005, 0]}
            opacity={0.32}
            scale={46}
            blur={2.2}
            far={4.5}
            resolution={256}
            frames={1}
            color={shop.palette.noirVelours}
          />
        )}

        <Hall
          isLowPerf={perf.isLowPerf}
          palette={shop.palette}
          materiaux={shop.materiaux}
          materials={materials}
          roomCount={shop.salles.length}
        />

        {shop.salles.map((room) => (
          <RoomTemplate
            key={room.id}
            room={room}
            products={products.filter((p) => p.salle === room.id)}
            palette={shop.palette}
            fontSerif={shop.typographies.titres}
            materials={materials}
            selectedProductId={selectedProduct?.id ?? null}
            hoveredProductId={hoveredProductId}
            isLowPerf={perf.isLowPerf}
            prefersReducedMotion={perf.prefersReducedMotion}
            onSelectProduct={onSelectProduct}
            onHoverProduct={onHoverProduct}
          />
        ))}

        <CameraRig
          hallCamera={shop.hallCamera}
          rooms={shop.salles}
          activeView={activeView}
          selectedProduct={selectedProduct}
          prefersReducedMotion={perf.prefersReducedMotion}
          isMobile={perf.isMobile}
        />

        <DemandAnimator active={shouldAnimateIdle} isLowPerf={perf.isLowPerf} />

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
