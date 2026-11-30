import { SHOP_CONFIG } from '../../config/shop';
import type { Product } from '../../types/shop';

interface SeoProductListProps {
  products: Product[];
}

/**
 * Contenu textuel sémantique caché visuellement (sr-only) mais indexable
 * par les moteurs de recherche et lisible par les lecteurs d'écran.
 */
export function SeoProductList({ products }: SeoProductListProps) {
  return (
    <section className="sr-only" aria-label="Catalogue indexé des produits de la boutique">
      <h2>{SHOP_CONFIG.nom} — {SHOP_CONFIG.slogan}</h2>
      {SHOP_CONFIG.salles.map((room) => {
        const roomProducts = products.filter((p) => p.salle === room.id);
        return (
          <div key={room.id}>
            <h3>{room.nom} — {room.theme}</h3>
            <p>{room.description}</p>
            <ul>
              {roomProducts.map((product) => (
                <li key={product.id}>
                  <h4>{product.nom}</h4>
                  <p>{product.descriptionCourte}</p>
                  <p>Prix indicatif : {product.prixIndicatif}</p>
                  <a
                    href={product.lienAffiliation}
                    target="_blank"
                    rel="noopener sponsored"
                  >
                    {SHOP_CONFIG.textes.boutonAchat} : {product.nom}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      <p>{SHOP_CONFIG.textes.mentionLegaleAffiliation}</p>
    </section>
  );
}
