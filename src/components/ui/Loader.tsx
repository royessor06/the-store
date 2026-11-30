import { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SHOP_CONFIG } from '../../config/shop';

interface LoaderProps {
  entered: boolean;
  webglAvailable: boolean;
  prefersReducedMotion: boolean;
  onEnter: () => void;
}

/**
 * Écran d'accueil avec identité de la boutique, slogan,
 * barre de progression branchée sur useProgress (drei)
 * et transition en fondu vers la galerie 3D.
 */
export function Loader({
  entered,
  webglAvailable,
  prefersReducedMotion,
  onEnter,
}: LoaderProps) {
  const { progress, active } = useProgress();
  const [visualProgress, setVisualProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Si la scène est purement procédurale (0 asset externe), on anime une progression courte et propre
    if (!active && progress === 0) {
      const t1 = window.setTimeout(() => setVisualProgress(65), 120);
      const t2 = window.setTimeout(() => {
        setVisualProgress(100);
        setReady(true);
      }, 380);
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
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#14110F] px-6 text-[#F3EBDD]"
          role="dialog"
          aria-modal="true"
          aria-label="Accueil de la boutique"
        >
          {/* Halo décoratif subtil en arrière-plan */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(200, 169, 106, 0.25), rgba(20, 17, 15, 0) 62%)',
            }}
          />

          <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
            {/* Emblème arche dorée minimaliste */}
            <svg
              aria-hidden="true"
              viewBox="0 0 64 64"
              className="mb-8 h-12 w-12 text-[#C8A96A]"
              fill="none"
            >
              <path
                d="M16 54V28a16 16 0 0 1 32 0v26"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="32" cy="28" r="3.5" fill="#E8C4C4" />
            </svg>

            <h1 className="font-editorial text-balance text-3xl font-medium tracking-wide text-[#F3EBDD] sm:text-5xl">
              {SHOP_CONFIG.nom}
            </h1>

            <p className="font-editorial mt-4 text-xl italic text-[#E8C4C4] sm:text-2xl">
              {SHOP_CONFIG.slogan}
            </p>

            {/* Barre de progression de chargement */}
            <div className="mt-10 w-full max-w-xs">
              <div className="mb-2 flex items-center justify-between text-xs text-[#F3EBDD]/70">
                <span>{SHOP_CONFIG.textes.chargement}</span>
                <span className="tabular-nums">{visualProgress}%</span>
              </div>
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#F3EBDD]/15">
                <div
                  className="h-full bg-[#C8A96A] transition-all duration-300 ease-out"
                  style={{ width: `${visualProgress}%` }}
                />
              </div>
            </div>

            {/* Bouton principal d'entrée */}
            <div className="mt-10">
              <button
                type="button"
                onClick={onEnter}
                disabled={!ready}
                className="group inline-flex min-h-[48px] items-center gap-3 rounded-full border border-[#C8A96A] bg-[#C8A96A] px-8 py-3 text-sm font-medium text-[#14110F] transition-all duration-200 hover:bg-[#F3EBDD] hover:border-[#F3EBDD] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A] disabled:cursor-wait disabled:opacity-50"
              >
                <span className="whitespace-nowrap">
                  {SHOP_CONFIG.textes.boutonEntrer}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </div>

            {!webglAvailable && (
              <p className="mt-5 text-xs text-[#E8C4C4]/85">
                Votre navigateur affichera la galerie en mode catalogue 2D accessible.
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
