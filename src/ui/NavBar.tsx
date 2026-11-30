import { AnimatePresence, motion } from 'framer-motion';
import type { NavigationViewId, ShopDefinition } from '../types/shop';

interface NavBarProps {
  shop: ShopDefinition;
  activeView: NavigationViewId;
  hasSelectedProduct: boolean;
  isLowPerf: boolean;
  prefersReducedMotion: boolean;
  onSelectView: (view: NavigationViewId) => void;
}

/**
 * Barre de navigation flottante en bas de l'écran :
 * titre + description serif de la salle active, et pilule verre dépoli.
 */
export function NavBar({
  shop,
  activeView,
  hasSelectedProduct,
  isLowPerf,
  prefersReducedMotion,
  onSelectView,
}: NavBarProps) {
  const activeRoom = shop.salles.find((s) => s.id === activeView);
  const title = activeRoom ? activeRoom.nom : shop.textes.titreHall;
  const description = activeRoom
    ? activeRoom.description
    : shop.textes.descriptionHall;

  const navItems: Array<{ id: NavigationViewId; label: string }> = [
    { id: 'accueil', label: shop.textes.boutonAccueil },
    ...shop.salles.map((s) => ({ id: s.id as NavigationViewId, label: s.nom })),
    { id: 'tous', label: shop.textes.boutonTousProduits },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex flex-col items-center px-3 pb-3 sm:px-6 sm:pb-5">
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
            <div className="inline-block rounded-2xl bg-cream/85 px-4 py-1.5 shadow-sm ring-1 ring-velvet/10">
              <h2 className="font-editorial text-lg font-semibold leading-tight text-velvet sm:text-2xl">
                {title}
              </h2>
              <p className="font-editorial mt-0.5 text-sm italic leading-snug text-velvet/80 sm:text-base">
                {description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav
        aria-label="Navigation des salles de la galerie"
        className={`pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-gold/35 px-1.5 py-1.5 shadow-lg ${
          isLowPerf ? 'bg-velvet/95' : 'bg-velvet/85 backdrop-blur-md'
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
              className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:px-4 sm:text-[13px] ${
                isActive
                  ? 'bg-gold text-velvet'
                  : 'text-cream/85 hover:bg-cream/15 hover:text-cream'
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
