import type { Product, ProductAction, ShopTexts } from '../types/shop';

export interface ResolvedProductAction {
  href: string;
  label: string;
  rel: string;
  target: '_blank';
  kind: ProductAction['type'];
}

/**
 * Construit le lien, l'attribut rel et le libellé d'un bouton d'action produit
 * (affiliation, commande WhatsApp pré-remplie ou lien externe générique).
 */
export function resolveProductAction(
  action: ProductAction,
  product: Pick<Product, 'nom' | 'prixIndicatif'>,
  texts: Pick<ShopTexts, 'boutonAchat'>,
): ResolvedProductAction {
  switch (action.type) {
    case 'affiliation':
      return {
        kind: 'affiliation',
        href: action.url,
        label: action.label?.trim() || texts.boutonAchat,
        rel: 'noopener sponsored',
        target: '_blank',
      };

    case 'whatsapp': {
      const cleanPhone = action.phone.replace(/[^\d]/g, '');
      const defaultMsg = `Bonjour, je souhaite commander « ${product.nom} » (${product.prixIndicatif}).`;
      const text = encodeURIComponent(action.message?.trim() || defaultMsg);
      return {
        kind: 'whatsapp',
        href: `https://wa.me/${cleanPhone}?text=${text}`,
        label: action.label?.trim() || 'Commander sur WhatsApp',
        rel: 'noopener noreferrer',
        target: '_blank',
      };
    }

    case 'lien':
      return {
        kind: 'lien',
        href: action.url,
        label: action.label.trim() || "Découvrir l'offre",
        rel: 'noopener noreferrer',
        target: '_blank',
      };
  }
}
