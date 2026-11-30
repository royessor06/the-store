import { ExternalLink, MessageCircle } from 'lucide-react';
import { resolveProductAction } from '../engine/actionLinks';
import type { NavigationViewId, Product, ShopDefinition } from '../types/shop';

interface FallbackGallery2DProps {
  shop: ShopDefinition;
  products: Product[];
  activeView: NavigationViewId;
  onSelectView: (view: NavigationViewId) => void;
  onSelectProduct: (product: Product) => void;
}

/**
 * Version de secours accessible (grille 2D classique)
 * affichée automatiquement si WebGL n'est pas disponible sur l'appareil.
 */
export function FallbackGallery2D({
  shop,
  products,
  activeView,
  onSelectView,
  onSelectProduct,
}: FallbackGallery2DProps) {
  const visibleProducts =
    activeView === 'accueil' || activeView === 'tous'
      ? products
      : products.filter((p) => p.salle === activeView);

  const activeRoom = shop.salles.find((s) => s.id === activeView);
  const hasAffiliation = visibleProducts.some((p) =>
    p.actions.some((a) => a.type === 'affiliation'),
  );

  return (
    <main className="min-h-screen bg-cream px-4 pb-32 pt-24 text-velvet sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 border-b border-velvet/12 pb-6 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-velvet/60">
            Galerie accessible 2D
          </p>
          <h1 className="font-editorial mt-2 text-3xl font-semibold sm:text-5xl">
            {activeRoom ? activeRoom.nom : shop.nom}
          </h1>
          <p className="font-editorial mx-auto mt-2 max-w-2xl text-lg italic text-velvet/75">
            {activeRoom ? activeRoom.description : shop.slogan}
          </p>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onSelectView('accueil')}
            className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              activeView === 'accueil' || activeView === 'tous'
                ? 'bg-velvet text-cream'
                : 'bg-sand text-velvet hover:bg-stone'
            }`}
          >
            Toutes les pièces
          </button>
          {shop.salles.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectView(s.id)}
              className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                activeView === s.id
                  ? 'bg-velvet text-cream'
                  : 'bg-sand text-velvet hover:bg-stone'
              }`}
            >
              {s.nom}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => {
            const room = shop.salles.find((s) => s.id === product.salle);
            const primaryAction = product.actions[0]
              ? resolveProductAction(product.actions[0], product, shop.textes)
              : null;
            const ActionIcon =
              primaryAction?.kind === 'whatsapp' ? MessageCircle : ExternalLink;

            return (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-gold/35 bg-cream shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="aspect-[4/5] w-full overflow-hidden bg-sand text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-gold"
                >
                  <img
                    src={product.image}
                    alt={product.nom}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="text-xs font-medium text-velvet/60">
                    {room?.nom}
                  </div>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <h2 className="font-editorial text-2xl font-semibold">
                      {product.nom}
                    </h2>
                    <span className="text-sm font-semibold tabular-nums">
                      {product.prixIndicatif}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-velvet/80">
                    {product.descriptionCourte}
                  </p>

                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="min-h-[42px] flex-1 rounded-full border border-velvet/20 px-4 py-2 text-xs font-medium transition-colors hover:border-velvet"
                    >
                      Détails
                    </button>
                    {primaryAction && (
                      <a
                        href={primaryAction.href}
                        target={primaryAction.target}
                        rel={primaryAction.rel}
                        className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full bg-velvet px-4 py-2 text-xs font-medium text-cream transition-colors hover:bg-gold hover:text-velvet"
                      >
                        <span className="truncate">{primaryAction.label}</span>
                        <ActionIcon
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0"
                        />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {hasAffiliation && shop.textes.mentionLegaleAffiliation && (
          <footer className="mt-12 text-center text-xs text-velvet/65">
            {shop.textes.mentionLegaleAffiliation}
          </footer>
        )}
      </div>
    </main>
  );
}
