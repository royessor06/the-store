import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { Engine } from './engine/Engine';
import { ambientAudio } from './engine/ambientAudio';
import { detectDevicePerf, type DevicePerfProfile } from './engine/devicePerf';
import { loadShopFromSearch } from './shops/registry';
import { CatalogOverlay } from './ui/CatalogOverlay';
import { ConfigErrorScreen } from './ui/ConfigErrorScreen';
import { CustomCursor } from './ui/CustomCursor';
import { FallbackGallery2D } from './ui/FallbackGallery2D';
import { Header } from './ui/Header';
import { NavBar } from './ui/NavBar';
import { ProductPanel } from './ui/ProductPanel';
import { SeoProductList } from './ui/SeoProductList';
import { ShopLoader } from './ui/ShopLoader';
import { useDocumentSeo } from './ui/useDocumentSeo';
import type { NavigationViewId, Product, ShopDefinition } from './types/shop';

/**
 * Orchestrateur principal THE STORE :
 * charge et valide la boutique depuis l'URL (?shop=<id>), applique le thème,
 * puis relie les couches données (src/shops), moteur 3D (src/engine) et UI (src/ui).
 */
export default function App() {
  const loadResult = useMemo(
    () => loadShopFromSearch(window.location.search),
    [],
  );

  useDocumentSeo(loadResult.ok ? loadResult.shop : null);

  if (!loadResult.ok) {
    return (
      <ConfigErrorScreen
        shopId={loadResult.shopId}
        errors={loadResult.errors}
      />
    );
  }

  return <StorefrontExperience shop={loadResult.shop} />;
}

interface StorefrontExperienceProps {
  shop: ShopDefinition;
}

function StorefrontExperience({ shop }: StorefrontExperienceProps) {
  const products = shop.produits;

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

  const themeVars = useMemo(
    () =>
      ({
        '--color-cream': shop.palette.beigeCreme,
        '--color-gold': shop.palette.orDoux,
        '--color-velvet': shop.palette.noirVelours,
        '--color-blush': shop.palette.rosePoudre,
        '--color-sand': shop.palette.sableClair,
        '--color-stone': shop.palette.pierreChaude,
        '--font-serif': shop.typographies.titres,
        '--font-sans': shop.typographies.interface,
      }) as CSSProperties,
    [shop],
  );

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

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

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

      if (
        alreadyOpen ||
        perf.prefersReducedMotion ||
        !perf.webglAvailable ||
        webglLost
      ) {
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

  const roomProducts = useMemo(() => {
    if (!panelProduct) return [];
    return products.filter((p) => p.salle === panelProduct.salle);
  }, [panelProduct, products]);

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
    <div
      style={themeVars}
      className="relative h-screen w-screen overflow-hidden bg-cream text-velvet"
    >
      <ShopLoader
        shop={shop}
        entered={entered}
        webglAvailable={canRender3D}
        prefersReducedMotion={perf.prefersReducedMotion}
        onEnter={() => setEntered(true)}
      />

      <Header
        shop={shop}
        soundEnabled={soundEnabled}
        isFullscreen={isFullscreen}
        onToggleSound={handleToggleSound}
        onToggleFullscreen={handleToggleFullscreen}
        onGoHome={() => handleSelectView('accueil')}
      />

      {canRender3D ? (
        <Engine
          shop={shop}
          products={products}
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
            shop={shop}
            products={products}
            activeView={activeView}
            onSelectView={handleSelectView}
            onSelectProduct={handleSelectProduct}
          />
        </div>
      )}

      <NavBar
        shop={shop}
        activeView={activeView}
        hasSelectedProduct={Boolean(panelProduct)}
        isLowPerf={perf.isLowPerf}
        prefersReducedMotion={perf.prefersReducedMotion}
        onSelectView={handleSelectView}
      />

      {canRender3D && (
        <CatalogOverlay
          shop={shop}
          isOpen={activeView === 'tous'}
          products={products}
          prefersReducedMotion={perf.prefersReducedMotion}
          onClose={() => setActiveView('accueil')}
          onInspectIn3D={handleSelectProduct}
        />
      )}

      <ProductPanel
        shop={shop}
        product={panelProduct}
        roomProducts={roomProducts}
        isMobile={perf.isMobile}
        prefersReducedMotion={perf.prefersReducedMotion}
        onClose={clearSelection}
        onSelectProduct={handleSelectProduct}
      />

      <CustomCursor
        isHoveringProduct={Boolean(hoveredProductId)}
        enabled={entered && canRender3D && !perf.prefersReducedMotion}
      />

      <SeoProductList shop={shop} products={products} />
    </div>
  );
}
