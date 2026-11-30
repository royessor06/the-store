import { useEffect } from 'react';
import { resolveProductAction } from '../engine/actionLinks';
import type { ShopDefinition } from '../types/shop';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Met à jour dynamiquement le titre HTML, les balises OpenGraph/Twitter,
 * le favicon SVG aux couleurs du thème et le JSON-LD Schema.org de la boutique active.
 */
export function useDocumentSeo(shop: ShopDefinition | null) {
  useEffect(() => {
    if (!shop) {
      document.title = 'THE STORE — Configuration invalide';
      return;
    }

    document.documentElement.lang = shop.langue || 'fr';

    const pageTitle = `${shop.nom} — ${shop.slogan} | THE STORE`;
    const description = `${shop.nom} : ${shop.slogan}. Galerie virtuelle 3D interactive (${shop.salles.map((s) => s.nom).join(', ')}).`;

    document.title = pageTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', pageTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:site_name', shop.nom);
    upsertMeta('name', 'twitter:title', pageTitle);
    upsertMeta('name', 'twitter:description', description);

    // Favicon SVG généré selon la palette de la boutique
    const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${shop.palette.noirVelours}"/><path d="M18 50V28a14 14 0 0 1 28 0v22" fill="none" stroke="${shop.palette.orDoux}" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="28" r="4" fill="${shop.palette.rosePoudre}"/></svg>`;
    const faviconHref = `data:image/svg+xml,${encodeURIComponent(svgIcon)}`;

    let iconLink = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!iconLink) {
      iconLink = document.createElement('link');
      iconLink.rel = 'icon';
      document.head.appendChild(iconLink);
    }
    iconLink.type = 'image/svg+xml';
    iconLink.href = faviconHref;

    // Données structurées JSON-LD (Schema.org Store + produits)
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Store',
      name: shop.nom,
      description,
      inLanguage: shop.langue || 'fr',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `Catalogue ${shop.nom}`,
        itemListElement: shop.produits.map((product, index) => {
          const primaryAction = product.actions[0]
            ? resolveProductAction(product.actions[0], product, shop.textes)
            : null;
          return {
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Product',
              name: product.nom,
              description: product.descriptionCourte,
              image: product.image,
              url: primaryAction?.href,
            },
          };
        }),
      },
    };

    let ldScript = document.getElementById('the-store-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'the-store-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(jsonLd);
  }, [shop]);
}
