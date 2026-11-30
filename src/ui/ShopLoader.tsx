import { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { ShopDefinition } from '../types/shop';

interface ShopLoaderProps {
  shop: ShopDefinition;
  entered: boolean;
  webglAvailable: boolean;
  prefersReducedMotion: boolean;
  onEnter: () => void;
}

/**
 * Écran d'accueil générique avec barre de progression branchée sur useProgress (drei)
 * et fondu vers la galerie 3D. Prend en charge un logo personnalisé optionnel.
 */
export function ShopLoader({
  shop,
  entered,
  webglAvailable,
  prefersReducedMotion,
  onEnter,
}: ShopLoaderProps) {
  const { progress, active } = useProgress();
  const [visualProgress, setVisualProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    if (!active && progress === 0) {
      const t1 = window.setTimeout(() => setVisualProgress(65), 120);
      const t2 = window.setTimeout(() => {
        setVisualProgress(100);
        setReady(true);
      }, 360);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    const next = Math.max(visualProgress, Math.round(progress));
    setVisualProgress(next);
    if (!active && progress >= 100) {
      const t = window.setTimeout(() => setReady(true), 200);
      return () => window.clearTimeout(t);
    }
  }, [active, progress, visualProgress]);

  return (
    <AnimatePresence>
      {!entered && (
        <motion.div
          key="welcome-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.05 : 0.7,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-velvet px-6 text-cream"
          role="dialog"
          aria-modal="true"
          aria-label={`Accueil de ${shop.nom}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at 50% 42%, ${shop.palette.orDoux}40, ${shop.palette.noirVelours}00 62%)`,
            }}
          />

          <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
            {shop.logo && !logoError ? (
              <img
                src={shop.logo}
                alt={`Logo ${shop.nom}`}
                onError={() => setLogoError(true)}
                className="mb-8 h-14 w-auto max-w-[180px] object-contain"
              />
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                className="mb-8 h-12 w-12 text-gold"
                fill="none"
              >
                <path
                  d="M16 54V28a16 16 0 0 1 32 0v26"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="32" cy="28" r="3.5" fill={shop.palette.rosePoudre} />
              </svg>
            )}

            <h1 className="font-editorial text-balance text-3xl font-medium tracking-wide text-cream sm:text-5xl">
              {shop.nom}
            </h1>

            <p className="font-editorial mt-4 text-xl italic text-blush sm:text-2xl">
              {shop.slogan}
            </p>

            <div className="mt-10 w-full max-w-xs">
              <div className="mb-2 flex items-center justify-between text-xs text-cream/70">
                <span>{shop.textes.chargement}</span>
                <span className="tabular-nums">{visualProgress}%</span>
              </div>
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-cream/15">
                <div
                  className="h-full bg-gold transition-all duration-300 ease-out"
                  style={{ width: `${visualProgress}%` }}
                />
              </div>
            </div>

            <div className="mt-10">
              <button
                type="button"
                onClick={onEnter}
                disabled={!ready}
                className="group inline-flex min-h-[48px] items-center gap-3 rounded-full border border-gold bg-gold px-8 py-3 text-sm font-medium text-velvet transition-all duration-200 hover:border-cream hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:cursor-wait disabled:opacity-50"
              >
                <span className="whitespace-nowrap">
                  {shop.textes.boutonEntrer}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </div>

            {!webglAvailable && (
              <p className="mt-5 text-xs text-blush/85">
                Votre navigateur affichera la galerie en mode catalogue 2D accessible.
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
