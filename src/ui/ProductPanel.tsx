import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  X,
} from 'lucide-react';
import { resolveProductAction } from '../engine/actionLinks';
import type { Product, ShopDefinition } from '../types/shop';

interface ProductPanelProps {
  shop: ShopDefinition;
  product: Product | null;
  roomProducts: Product[];
  isMobile: boolean;
  prefersReducedMotion: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

/**
 * Fiche produit détaillée :
 * panneau latéral sur ordinateur, tiroir bas sur mobile.
 * Affiche toutes les actions configurées (affiliation, WhatsApp, lien externe).
 */
export function ProductPanel({
  shop,
  product,
  roomProducts,
  isMobile,
  prefersReducedMotion,
  onClose,
  onSelectProduct,
}: ProductPanelProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const room = product
    ? shop.salles.find((s) => s.id === product.salle)
    : null;

  const currentIndex = product
    ? roomProducts.findIndex((p) => p.id === product.id)
    : -1;

  const hasSiblings = roomProducts.length > 1 && currentIndex !== -1;

  const resolvedActions = product
    ? product.actions.map((action) =>
        resolveProductAction(action, product, shop.textes),
      )
    : [];

  const hasAffiliation = resolvedActions.some((a) => a.kind === 'affiliation');

  const handlePrev = () => {
    if (!hasSiblings) return;
    const prevIdx =
      (currentIndex - 1 + roomProducts.length) % roomProducts.length;
    setImgFailed(false);
    onSelectProduct(roomProducts[prevIdx]);
  };

  const handleNext = () => {
    if (!hasSiblings) return;
    const nextIdx = (currentIndex + 1) % roomProducts.length;
    setImgFailed(false);
    onSelectProduct(roomProducts[nextIdx]);
  };

  const initialVariant = prefersReducedMotion
    ? { opacity: 0 }
    : isMobile
      ? { y: '100%', opacity: 0.6 }
      : { x: '100%', opacity: 0.6 };

  const animateVariant = prefersReducedMotion
    ? { opacity: 1 }
    : isMobile
      ? { y: 0, opacity: 1 }
      : { x: 0, opacity: 1 };

  const exitVariant = prefersReducedMotion
    ? { opacity: 0 }
    : isMobile
      ? { y: '100%', opacity: 0 }
      : { x: '100%', opacity: 0 };

  return (
    <AnimatePresence>
      {product && (
        <motion.aside
          key={product.id}
          initial={initialVariant}
          animate={animateVariant}
          exit={exitVariant}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="false"
          aria-label={`Fiche produit : ${product.nom}`}
          className={
            isMobile
              ? 'fixed inset-x-0 bottom-0 z-40 flex max-h-[82vh] flex-col rounded-t-3xl border-t border-gold/40 bg-cream text-velvet shadow-2xl'
              : 'fixed bottom-24 right-5 top-20 z-40 flex w-[390px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-gold/40 bg-cream text-velvet shadow-2xl'
          }
        >
          <div className="flex items-center justify-between border-b border-velvet/10 px-5 py-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-velvet/70">
              <span>{room?.nom ?? 'Galerie'}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {currentIndex + 1} / {Math.max(1, roomProducts.length)}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={shop.textes.fermerFiche}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-velvet/80 transition-colors hover:bg-velvet/10 hover:text-velvet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-gold/25 bg-sand">
              {!imgFailed ? (
                <img
                  src={product.image}
                  alt={product.nom}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sand to-blush/50 p-6 text-center">
                  <span className="font-editorial text-2xl font-medium text-velvet">
                    {product.nom}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-3">
              <h3 className="font-editorial text-2xl font-semibold leading-tight text-velvet">
                {product.nom}
              </h3>
              <span className="font-ui shrink-0 text-base font-semibold text-velvet tabular-nums">
                {product.prixIndicatif}
              </span>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-velvet/80">
              {product.descriptionCourte}
            </p>

            {hasSiblings && (
              <div className="mt-5 flex items-center justify-between gap-2 border-t border-velvet/10 pt-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={shop.textes.produitPrecedent}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-velvet/15 px-3.5 py-1.5 text-xs font-medium text-velvet transition-colors hover:border-velvet hover:bg-velvet/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                  <span>Précédent</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={shop.textes.produitSuivant}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-velvet/15 px-3.5 py-1.5 text-xs font-medium text-velvet transition-colors hover:border-velvet hover:bg-velvet/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span>Suivant</span>
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          <div className="border-t border-velvet/10 bg-sand/70 px-5 py-4">
            <div className="flex flex-col gap-2">
              {resolvedActions.map((action, index) => {
                const isPrimary = index === 0;
                const Icon =
                  action.kind === 'whatsapp' ? MessageCircle : ExternalLink;

                return (
                  <a
                    key={`${action.kind}-${index}`}
                    href={action.href}
                    target={action.target}
                    rel={action.rel}
                    className={
                      isPrimary
                        ? 'flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-velvet px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-gold hover:text-velvet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'
                        : 'flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-velvet/20 bg-cream px-5 py-2.5 text-xs font-medium text-velvet transition-colors hover:border-velvet hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'
                    }
                  >
                    <span className="whitespace-nowrap">{action.label}</span>
                    <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </a>
                );
              })}
            </div>

            {hasAffiliation && shop.textes.mentionLegaleAffiliation && (
              <p className="mt-2.5 text-center text-[11px] leading-snug text-velvet/65">
                {shop.textes.mentionLegaleAffiliation}
              </p>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
