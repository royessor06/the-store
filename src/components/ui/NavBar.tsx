import { AnimatePresence, motion } from 'framer-motion';
import { SHOP_CONFIG } from '../../config/shop';
import type { NavigationViewId } from '../../types/shop';

interface NavBarProps {
  activeView: NavigationViewId;
  hasSelectedProduct: boolean;
  isLowPerf: boolean;
  prefersReducedMotion: boolean;
  onSelectView: (view: NavigationViewId) => void;
}

/**
 * Barre de navigation flottante en bas de l'écran :
 * - Affiche le titre et la courte description en serif de la salle active
 * - Pilule arrondie effet verre dépoli avec : Accueil, 4 salles, Tous les produits
 */
export function NavBar({
  activeView,
  hasSelectedProduct,
  isLowPerf,
  prefersReducedMotion,
  onSelectView,
}: NavBarProps) {
  const activeRoom = SHOP_CONFIG.salles.find((s) => s.id === activeView);
  const title = activeRoom ? activeRoom.nom : SHOP_CONFIG.textes.titreHall;
  const description = activeRoom
    ? activeRoom.description
    : SHOP_CONFIG.textes.descriptionHall;

  const navItems: Array<{ id: NavigationViewId; label: string }> = [
    { id: 'accueil', label: SHOP_CONFIG.textes.boutonAccueil },
    ...SHOP_CONFIG.salles.map((s) => ({ id: s.id as NavigationViewId, label: s.nom })),
    { id: 'tous', label: SHOP_CONFIG.textes.boutonTousProduits },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex flex-col items-center px-3 pb-3 sm:px-6 sm:pb-5">
      {/* Titre et description de la salle en serif (masqués sur mobile quand une fiche produit est ouverte) */}
      <AnimatePresence mode="wait">
        {(!hasSelectedProduct || activeView !== 'tous') && (
          <motion.div
            key={title}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.3 }}
            className={`mb-2.5 max-w-xl text-center transition-opacity ${
              hasSelectedProduct ? 'hidden sm:block sm:opacity-80' : 'block'
            }`}
          >
            <div className="inline-block rounded-2xl bg-[#F3EBDD]/82 px-4 py-1.5 shadow-sm ring-1 ring-[#14110F]/8">
              <h2 className="font-editorial text-lg font-semibold leading-tight text-[#14110F] sm:text-2xl">
                {title}
              </h2>
              <p className="font-editorial mt-0.5 text-sm italic leading-snug text-[#14110F]/80 sm:text-base">
                {description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pilule flottante de navigation par points de vue */}
      <nav
        aria-label="Navigation des salles de la galerie"
        className={`pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[#C8A96A]/35 px-1.5 py-1.5 shadow-lg ${
          isLowPerf ? 'bg-[#14110F]/95' : 'bg-[#14110F]/82 backdrop-blur-md'
        }`}
      >
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A] sm:px-4 sm:text-[13px] ${
                isActive
                  ? 'bg-[#C8A96A] text-[#14110F]'
                  : 'text-[#F3EBDD]/85 hover:bg-[#F3EBDD]/12 hover:text-[#F3EBDD]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
