import { resolveProductAction } from '../engine/actionLinks';
import type { Product, ShopDefinition } from '../types/shop';

interface SeoProductListProps {
  shop: ShopDefinition;
  products: Product[];
}

/**
 * Contenu textuel sémantique caché visuellement (sr-only) mais indexable
 * par les moteurs de recherche et lisible par les lecteurs d'écran.
 */
export function SeoProductList({ shop, products }: SeoProductListProps) {
  return (
    <section
      className="sr-only"
      aria-label={`Catalogue indexé de ${shop.nom}`}
    >
      <h2>
        {shop.nom} — {shop.slogan}
      </h2>
      {shop.salles.map((room) => {
        const roomProducts = products.filter((p) => p.salle === room.id);
        return (
          <div key={room.id}>
            <h3>
              {room.nom} — {room.theme}
            </h3>
            <p>{room.description}</p>
            <ul>
              {roomProducts.map((product) => (
                <li key={product.id}>
                  <h4>{product.nom}</h4>
                  <p>{product.descriptionCourte}</p>
                  <p>Prix indicatif : {product.prixIndicatif}</p>
                  {product.actions.map((action, idx) => {
                    const resolved = resolveProductAction(
                      action,
                      product,
                      shop.textes,
                    );
                    return (
                      <a
                        key={`${product.id}-action-${idx}`}
                        href={resolved.href}
                        target={resolved.target}
                        rel={resolved.rel}
                      >
                        {resolved.label} : {product.nom}
                      </a>
                    );
                  })}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      <p>{shop.textes.mentionLegaleAffiliation}</p>
    </section>
  );
}
