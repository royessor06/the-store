import { ExternalLink } from 'lucide-react';
import { SHOP_CONFIG } from '../../config/shop';
import type { NavigationViewId, Product } from '../../types/shop';

interface FallbackGallery2DProps {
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
  products,
  activeView,
  onSelectView,
  onSelectProduct,
}: FallbackGallery2DProps) {
  const visibleProducts =
    activeView === 'accueil' || activeView === 'tous'
      ? products
      : products.filter((p) => p.salle === activeView);

  const activeRoom = SHOP_CONFIG.salles.find((s) => s.id === activeView);

  return (
    <main className="min-h-screen bg-[#F3EBDD] px-4 pb-32 pt-24 text-[#14110F] sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 border-b border-[#14110F]/12 pb-6 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-[#14110F]/60">
            Galerie accessible 2D
          </p>
          <h1 className="font-editorial mt-2 text-3xl font-semibold sm:text-5xl">
            {activeRoom ? activeRoom.nom : SHOP_CONFIG.nom}
          </h1>
          <p className="font-editorial mx-auto mt-2 max-w-2xl text-lg italic text-[#14110F]/75">
            {activeRoom ? activeRoom.description : SHOP_CONFIG.slogan}
          </p>
        </div>

        {/* Sélecteur rapide de salle en haut de grille */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onSelectView('accueil')}
            className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              activeView === 'accueil' || activeView === 'tous'
                ? 'bg-[#14110F] text-[#F3EBDD]'
                : 'bg-[#EAE0CF] text-[#14110F] hover:bg-[#DFD2BC]'
            }`}
          >
            Toutes les pièces
          </button>
          {SHOP_CONFIG.salles.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectView(s.id)}
              className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                activeView === s.id
                  ? 'bg-[#14110F] text-[#F3EBDD]'
                  : 'bg-[#EAE0CF] text-[#14110F] hover:bg-[#DFD2BC]'
              }`}
            >
              {s.nom}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => {
            const room = SHOP_CONFIG.salles.find((s) => s.id === product.salle);
            return (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#C8A96A]/35 bg-[#FAF6EE] shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="aspect-[4/5] w-full overflow-hidden bg-[#EAE0CF] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C8A96A]"
                >
                  <img
                    src={product.image}
                    alt={product.nom}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="text-xs font-medium text-[#14110F]/60">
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
                  <p className="mt-2 text-sm leading-relaxed text-[#14110F]/80">
                    {product.descriptionCourte}
                  </p>

                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="min-h-[42px] flex-1 rounded-full border border-[#14110F]/20 px-4 py-2 text-xs font-medium transition-colors hover:border-[#14110F]"
                    >
                      Détails
                    </button>
                    <a
                      href={product.lienAffiliation}
                      target="_blank"
                      rel="noopener sponsored"
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#14110F] px-4 py-2 text-xs font-medium text-[#F3EBDD] transition-colors hover:bg-[#C8A96A] hover:text-[#14110F]"
                    >
                      <span>{SHOP_CONFIG.textes.boutonAchat}</span>
                      <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <footer className="mt-12 text-center text-xs text-[#14110F]/65">
          {SHOP_CONFIG.textes.mentionLegaleAffiliation}
        </footer>
      </div>
    </main>
  );
}
