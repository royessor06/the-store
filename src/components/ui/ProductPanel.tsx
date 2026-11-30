import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { SHOP_CONFIG } from '../../config/shop';
import type { Product } from '../../types/shop';

interface ProductPanelProps {
  product: Product | null;
  roomProducts: Product[];
  isMobile: boolean;
  prefersReducedMotion: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

/**
 * Fiche produit détaillée :
 * - Ordinateur : panneau latéral glissant depuis la droite
 * - Mobile : tiroir depuis le bas
 * - Lien d'affiliation Amazon (nouvel onglet, rel="noopener sponsored")
 * - Flèches produit précédent / suivant dans la salle
 * - Mention légale Partenaire Amazon en pied de fiche
 */
export function ProductPanel({
  product,
  roomProducts,
  isMobile,
  prefersReducedMotion,
  onClose,
  onSelectProduct,
}: ProductPanelProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const room = product
    ? SHOP_CONFIG.salles.find((s) => s.id === product.salle)
    : null;

  const currentIndex = product
    ? roomProducts.findIndex((p) => p.id === product.id)
    : -1;

  const hasSiblings = roomProducts.length > 1 && currentIndex !== -1;

  const handlePrev = () => {
    if (!hasSiblings) return;
    const prevIdx = (currentIndex - 1 + roomProducts.length) % roomProducts.length;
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
              ? 'fixed inset-x-0 bottom-0 z-40 flex max-h-[82vh] flex-col rounded-t-3xl border-t border-[#C8A96A]/40 bg-[#F3EBDD] text-[#14110F] shadow-2xl'
              : 'fixed bottom-24 right-5 top-20 z-40 flex w-[390px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-[#C8A96A]/40 bg-[#F3EBDD] text-[#14110F] shadow-2xl'
          }
        >
          {/* En-tête de fiche : repère de salle et bouton fermer */}
          <div className="flex items-center justify-between border-b border-[#14110F]/10 px-5 py-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#14110F]/70">
              <span>{room?.nom ?? 'Galerie'}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {currentIndex + 1} / {Math.max(1, roomProducts.length)}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={SHOP_CONFIG.textes.fermerFiche}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#14110F]/80 transition-colors hover:bg-[#14110F]/10 hover:text-[#14110F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          {/* Contenu défilable */}
          <div className="flex-1 overflow-y-auto px-5 py-4">
            {/* Grande image produit avec repli graphique élégant */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#C8A96A]/25 bg-[#EAE0CF]">
              {!imgFailed ? (
                <img
                  src={product.image}
                  alt={product.nom}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAE0CF] to-[#E8C4C4]/50 p-6 text-center">
                  <span className="font-editorial text-2xl font-medium text-[#14110F]">
                    {product.nom}
                  </span>
                </div>
              )}
            </div>

            {/* Titre et prix */}
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <h3 className="font-editorial text-2xl font-semibold leading-tight text-[#14110F]">
                {product.nom}
              </h3>
              <span className="shrink-0 font-ui text-base font-semibold text-[#14110F] tabular-nums">
                {product.prixIndicatif}
              </span>
            </div>

            {/* Description courte */}
            <p className="mt-2.5 text-sm leading-relaxed text-[#14110F]/80">
              {product.descriptionCourte}
            </p>

            {/* Navigation produit précédent / suivant dans la même salle */}
            {hasSiblings && (
              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#14110F]/10 pt-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={SHOP_CONFIG.textes.produitPrecedent}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#14110F]/15 px-3.5 py-1.5 text-xs font-medium text-[#14110F] transition-colors hover:border-[#14110F] hover:bg-[#14110F]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                  <span>Précédent</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={SHOP_CONFIG.textes.produitSuivant}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#14110F]/15 px-3.5 py-1.5 text-xs font-medium text-[#14110F] transition-colors hover:border-[#14110F] hover:bg-[#14110F]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
                >
                  <span>Suivant</span>
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Pied de fiche : CTA Amazon + mention légale Partenaire Amazon */}
          <div className="border-t border-[#14110F]/10 bg-[#EAE0CF]/70 px-5 py-4">
            <a
              href={product.lienAffiliation}
              target="_blank"
              rel="noopener sponsored"
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#14110F] px-6 py-3 text-sm font-medium text-[#F3EBDD] transition-colors hover:bg-[#C8A96A] hover:text-[#14110F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A]"
            >
              <span className="whitespace-nowrap">
                {SHOP_CONFIG.textes.boutonAchat}
              </span>
              <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />
            </a>

            <p className="mt-2.5 text-center text-[11px] leading-snug text-[#14110F]/65">
              {SHOP_CONFIG.textes.mentionLegaleAffiliation}
            </p>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
