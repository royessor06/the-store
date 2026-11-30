import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Eye, MessageCircle, X } from 'lucide-react';
import { resolveProductAction } from '../engine/actionLinks';
import type { Product, RoomId, ShopDefinition } from '../types/shop';

interface CatalogOverlayProps {
  shop: ShopDefinition;
  isOpen: boolean;
  products: Product[];
  prefersReducedMotion: boolean;
  onClose: () => void;
  onInspectIn3D: (product: Product) => void;
}

/**
 * Vue catalogue « Tous les produits » filtrable par salle.
 */
export function CatalogOverlay({
  shop,
  isOpen,
  products,
  prefersReducedMotion,
  onClose,
  onInspectIn3D,
}: CatalogOverlayProps) {
  const [filterRoom, setFilterRoom] = useState<'all' | RoomId>('all');

  const filtered =
    filterRoom === 'all'
      ? products
      : products.filter((p) => p.salle === filterRoom);

  const hasAffiliation = products.some((p) =>
    p.actions.some((a) => a.type === 'affiliation'),
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="catalog-overlay"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Catalogue complet des produits"
          className="fixed inset-x-3 bottom-20 top-16 z-30 flex flex-col overflow-hidden rounded-3xl border border-gold/40 bg-cream/95 text-velvet shadow-2xl sm:inset-x-8 sm:bottom-24 sm:top-20"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-velvet/10 px-5 py-4 sm:px-7">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-velvet sm:text-3xl">
                Collection complète
              </h2>
              <p className="text-xs text-velvet/70 sm:text-sm">
                Sélectionnez une pièce pour vous en approcher dans la galerie.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le catalogue"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-velvet/15 text-velvet transition-colors hover:bg-velvet hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto border-b border-velvet/10 px-5 py-3 sm:px-7">
            <button
              type="button"
              onClick={() => setFilterRoom('all')}
              className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                filterRoom === 'all'
                  ? 'bg-velvet text-cream'
                  : 'bg-sand text-velvet/80 hover:bg-stone'
              }`}
            >
              Toutes les salles ({products.length})
            </button>
            {shop.salles.map((salle) => (
              <button
                key={salle.id}
                type="button"
                onClick={() => setFilterRoom(salle.id)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  filterRoom === salle.id
                    ? 'bg-velvet text-cream'
                    : 'bg-sand text-velvet/80 hover:bg-stone'
                }`}
              >
                {salle.nom}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-5 sm:p-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((item) => {
                const room = shop.salles.find((s) => s.id === item.salle);
                const primaryAction = item.actions[0]
                  ? resolveProductAction(item.actions[0], item, shop.textes)
                  : null;
                const ActionIcon =
                  primaryAction?.kind === 'whatsapp'
                    ? MessageCircle
                    : ArrowUpRight;

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-velvet/10 bg-cream transition-transform duration-200 hover:-translate-y-0.5 hover:border-gold"
                  >
                    <button
                      type="button"
                      onClick={() => onInspectIn3D(item)}
                      className="relative aspect-[4/5] w-full overflow-hidden bg-sand text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-gold"
                      aria-label={`Observer ${item.nom} en 3D`}
                    >
                      <img
                        src={item.image}
                        alt={item.nom}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="flex flex-1 flex-col p-4">
                      <div className="text-[11px] font-medium text-velvet/60">
                        <span>{room?.nom}</span>
                      </div>
                      <div className="mt-1 flex items-baseline justify-between gap-2">
                        <h3 className="font-editorial text-lg font-semibold leading-snug text-velvet">
                          {item.nom}
                        </h3>
                        <span className="shrink-0 text-sm font-semibold text-velvet tabular-nums">
                          {item.prixIndicatif}
                        </span>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-velvet/75">
                        {item.descriptionCourte}
                      </p>

                      <div className="mt-auto flex items-center gap-2 pt-4">
                        <button
                          type="button"
                          onClick={() => onInspectIn3D(item)}
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full border border-velvet/20 px-3 py-1.5 text-xs font-medium text-velvet transition-colors hover:border-velvet hover:bg-velvet/5"
                        >
                          <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Voir en 3D</span>
                        </button>
                        {primaryAction && (
                          <a
                            href={primaryAction.href}
                            target={primaryAction.target}
                            rel={primaryAction.rel}
                            className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-full bg-velvet px-3.5 py-1.5 text-xs font-medium text-cream transition-colors hover:bg-gold hover:text-velvet"
                            aria-label={`${primaryAction.label} — ${item.nom}`}
                          >
                            <span>
                              {primaryAction.kind === 'whatsapp'
                                ? 'WhatsApp'
                                : 'Acheter'}
                            </span>
                            <ActionIcon aria-hidden="true" className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {hasAffiliation && shop.textes.mentionLegaleAffiliation && (
              <p className="mt-8 text-center text-xs text-velvet/60">
                {shop.textes.mentionLegaleAffiliation}
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
