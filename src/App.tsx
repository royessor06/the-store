import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import rawProducts from './config/products.json';
import { Scene } from './components/three/Scene';
import { CatalogOverlay } from './components/ui/CatalogOverlay';
import { CustomCursor } from './components/ui/CustomCursor';
import { FallbackGallery2D } from './components/ui/FallbackGallery2D';
import { Header } from './components/ui/Header';
import { Loader } from './components/ui/Loader';
import { NavBar } from './components/ui/NavBar';
import { ProductPanel } from './components/ui/ProductPanel';
import { SeoProductList } from './components/ui/SeoProductList';
import type { NavigationViewId, Product } from './types/shop';
import { ambientAudio } from './utils/ambientAudio';
import { detectDevicePerf, type DevicePerfProfile } from './utils/devicePerf';

const PRODUCTS: Product[] = rawProducts as Product[];

/**
 * Composant racine de la boutique virtuelle 3D :
 * - Détecte les capacités WebGL / performances de l'appareil
 * - Orchestre la navigation par points de vue (Accueil, 4 salles, Tous les produits)
 * - Gère le zoom produit suivi de l'ouverture de la fiche latérale/mobile
 * - Assure la navigation clavier et le repli 2D accessible sans WebGL
 */
export default function App() {
  const [perf, setPerf] = useState<DevicePerfProfile>(() => detectDevicePerf());
  const [entered, setEntered] = useState(false);
  const [activeView, setActiveView] = useState<NavigationViewId>('accueil');
  const [cameraProduct, setCameraProduct] = useState<Product | null>(null);
  const [panelProduct, setPanelProduct] = useState<Product | null>(null);
  const [hoveredProductId, setHoveredProductId] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglLost, setWebglLost] = useState(false);

  const panelTimerRef = useRef<number | null>(null);

  // Mise à jour réactive de isMobile lors du redimensionnement
  useEffect(() => {
    const onResize = () => {
      setPerf((prev) => ({
        ...prev,
        isMobile: window.innerWidth < 768,
      }));
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Synchronisation de l'état plein écran
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Nettoyage des minuteries au démontage
  useEffect(() => {
    return () => {
      if (panelTimerRef.current) {
        window.clearTimeout(panelTimerRef.current);
      }
      ambientAudio.stop();
    };
  }, []);

  const clearSelection = useCallback(() => {
    if (panelTimerRef.current) {
      window.clearTimeout(panelTimerRef.current);
      panelTimerRef.current = null;
    }
    setCameraProduct(null);
    setPanelProduct(null);
  }, []);

  const handleSelectView = useCallback(
    (view: NavigationViewId) => {
      clearSelection();
      setActiveView(view);
      ambientAudio.playChime(1.0);
    },
    [clearSelection],
  );

  const handleSelectProduct = useCallback(
    (product: Product) => {
      if (panelTimerRef.current) {
        window.clearTimeout(panelTimerRef.current);
      }

      const alreadyOpen = Boolean(panelProduct);
      setActiveView(product.salle);
      setCameraProduct(product);
      ambientAudio.playChime(1.25);

      // En 3D, la caméra se rapproche d'abord puis la fiche s'ouvre en douceur
      if (alreadyOpen || perf.prefersReducedMotion || !perf.webglAvailable || webglLost) {
        setPanelProduct(product);
      } else {
        setPanelProduct(null);
        panelTimerRef.current = window.setTimeout(() => {
          setPanelProduct(product);
        }, 520);
      }
    },
    [panelProduct, perf.prefersReducedMotion, perf.webglAvailable, webglLost],
  );

  // Produits de la salle active pour la navigation précédent/suivant
  const roomProducts = useMemo(() => {
    if (!panelProduct) return [];
    return PRODUCTS.filter((p) => p.salle === panelProduct.salle);
  }, [panelProduct]);

  // Navigation clavier globale (Échap, Flèches Gauche/Droite)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (panelProduct || cameraProduct) {
          clearSelection();
        } else if (activeView === 'tous') {
          setActiveView('accueil');
        }
      } else if (panelProduct && roomProducts.length > 1) {
        const idx = roomProducts.findIndex((p) => p.id === panelProduct.id);
        if (e.key === 'ArrowLeft') {
          const prev =
            roomProducts[(idx - 1 + roomProducts.length) % roomProducts.length];
          handleSelectProduct(prev);
        } else if (e.key === 'ArrowRight') {
          const next = roomProducts[(idx + 1) % roomProducts.length];
          handleSelectProduct(next);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeView,
    cameraProduct,
    clearSelection,
    handleSelectProduct,
    panelProduct,
    roomProducts,
  ]);

  const handleToggleSound = useCallback(() => {
    if (soundEnabled) {
      ambientAudio.stop();
      setSoundEnabled(false);
    } else {
      ambientAudio.start();
      setSoundEnabled(true);
    }
  }, [soundEnabled]);

  const handleToggleFullscreen = useCallback(() => {
    try {
      if (!document.fullscreenElement) {
        void document.documentElement.requestFullscreen?.();
      } else {
        void document.exitFullscreen?.();
      }
    } catch {
      // Plein écran non autorisé dans certains contextes iframe
    }
  }, []);

  const canRender3D = perf.webglAvailable && !webglLost;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#F3EBDD] text-[#14110F]">
      {/* Écran d'accueil + barre de progression useProgress */}
      <Loader
        entered={entered}
        webglAvailable={canRender3D}
        prefersReducedMotion={perf.prefersReducedMotion}
        onEnter={() => setEntered(true)}
      />

      {/* En-tête discret */}
      <Header
        soundEnabled={soundEnabled}
        isFullscreen={isFullscreen}
        onToggleSound={handleToggleSound}
        onToggleFullscreen={handleToggleFullscreen}
        onGoHome={() => handleSelectView('accueil')}
      />

      {/* Scène 3D principale ou galerie 2D de secours si WebGL indisponible */}
      {canRender3D ? (
        <Scene
          products={PRODUCTS}
          activeView={activeView}
          selectedProduct={cameraProduct}
          hoveredProductId={hoveredProductId}
          isScenePaused={!entered || activeView === 'tous'}
          perf={perf}
          onSelectProduct={handleSelectProduct}
          onClearSelection={clearSelection}
          onHoverProduct={setHoveredProductId}
          onContextLost={() => setWebglLost(true)}
        />
      ) : (
        <div className="h-full w-full overflow-y-auto">
          <FallbackGallery2D
            products={PRODUCTS}
            activeView={activeView}
            onSelectView={handleSelectView}
            onSelectProduct={handleSelectProduct}
          />
        </div>
      )}

      {/* Barre flottante de navigation par points de vue */}
      <NavBar
        activeView={activeView}
        hasSelectedProduct={Boolean(panelProduct)}
        isLowPerf={perf.isLowPerf}
        prefersReducedMotion={perf.prefersReducedMotion}
        onSelectView={handleSelectView}
      />

      {/* Vue catalogue « Tous les produits » */}
      {canRender3D && (
        <CatalogOverlay
          isOpen={activeView === 'tous'}
          products={PRODUCTS}
          prefersReducedMotion={perf.prefersReducedMotion}
          onClose={() => setActiveView('accueil')}
          onInspectIn3D={handleSelectProduct}
        />
      )}

      {/* Fiche produit latérale (desktop) / tiroir bas (mobile) */}
      <ProductPanel
        product={panelProduct}
        roomProducts={roomProducts}
        isMobile={perf.isMobile}
        prefersReducedMotion={perf.prefersReducedMotion}
        onClose={clearSelection}
        onSelectProduct={handleSelectProduct}
      />

      {/* Curseur personnalisé sur ordinateur uniquement */}
      <CustomCursor
        isHoveringProduct={Boolean(hoveredProductId)}
        enabled={entered && canRender3D && !perf.prefersReducedMotion}
      />

      {/* Liste sémantique cachée pour le référencement SEO */}
      <SeoProductList products={PRODUCTS} />
    </div>
  );
}
