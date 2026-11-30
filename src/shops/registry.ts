import type { ShopConfig, ShopDefinition } from '../types/shop';
import { resolveShopConfig } from '../engine/layoutEngine';
import { LARBRE_BLANC_CONFIG } from './larbreBlanc';
import { MAISON_DE_NOEL_CONFIG } from './maisonDeNoel';
import { FASHION_STORE_CONFIG } from './fashionStore';
import { validateShopConfig } from './validateShopConfig';

/**
 * Registre des boutiques intégrées accessibles via ?shop=<id>.
 */
export const BUILTIN_SHOPS: Record<string, ShopConfig> = {
  'larbre-blanc': LARBRE_BLANC_CONFIG,
  'maison-de-noel': MAISON_DE_NOEL_CONFIG,
  'fashion-store': FASHION_STORE_CONFIG,
};

export const DEFAULT_SHOP_ID = 'larbre-blanc';

export type ShopLoadResult =
  | { ok: true; shop: ShopDefinition; shopId: string }
  | { ok: false; shopId: string; errors: string[] };

/**
 * Charge et valide une boutique à partir de l'identifiant ?shop=... dans l'URL.
 */
export function loadShopFromSearch(search = ''): ShopLoadResult {
  const params = new URLSearchParams(search);
  const requestedId = params.get('shop')?.trim() || DEFAULT_SHOP_ID;

  const rawConfig = BUILTIN_SHOPS[requestedId];
  if (!rawConfig) {
    return {
      ok: false,
      shopId: requestedId,
      errors: [
        `La boutique "${requestedId}" est introuvable. Boutiques disponibles : ${Object.keys(BUILTIN_SHOPS).join(', ')}.`,
      ],
    };
  }

  return loadShopFromConfig(rawConfig);
}

/**
 * Valide une configuration ShopConfig arbitraire puis résout son thème et son placement 3D.
 */
export function loadShopFromConfig(rawConfig: unknown): ShopLoadResult {
  const validation = validateShopConfig(rawConfig);
  if (!validation.ok) {
    const fallbackId =
      (rawConfig as Partial<ShopConfig> | null)?.identite?.id || 'inconnue';
    return {
      ok: false,
      shopId: fallbackId,
      errors: validation.errors,
    };
  }

  const resolved = resolveShopConfig(validation.config);
  return {
    ok: true,
    shop: resolved,
    shopId: resolved.id,
  };
}
