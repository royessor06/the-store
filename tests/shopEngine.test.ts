import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveProductAction } from '../src/engine/actionLinks';
import {
  computeLocalPedestalOffsets,
  resolveShopConfig,
} from '../src/engine/layoutEngine';
import {
  BUILTIN_SHOPS,
  loadShopFromConfig,
  loadShopFromSearch,
} from '../src/shops/registry';
import { THEME_PRESETS } from '../src/shops/themes';
import { validateShopConfig } from '../src/shops/validateShopConfig';
import type { RoomTemplateId, ShopConfig } from '../src/types/shop';

test('charge et valide les 3 boutiques intégrées par URL (?shop=...)', () => {
  const defaultRes = loadShopFromSearch('');
  assert.equal(defaultRes.ok, true);
  if (defaultRes.ok) {
    assert.equal(defaultRes.shop.id, 'larbre-blanc');
    assert.equal(defaultRes.shop.salles.length, 4);
    assert.equal(defaultRes.shop.produits.length, 12);
  }

  for (const shopId of ['larbre-blanc', 'maison-de-noel', 'fashion-store']) {
    const res = loadShopFromSearch(`?shop=${shopId}`);
    assert.equal(res.ok, true, `La boutique ${shopId} doit être valide`);
    if (res.ok) {
      assert.equal(res.shop.id, shopId);
      assert.ok(res.shop.produits.length > 0);
      for (const product of res.shop.produits) {
        assert.equal(product.position3D.length, 3);
        assert.ok(product.actions.length >= 1);
      }
    }
  }
});

test("retourne une erreur explicite si l'identifiant ?shop est inconnu", () => {
  const res = loadShopFromSearch('?shop=boutique-inexistante');
  assert.equal(res.ok, false);
  if (!res.ok) {
    assert.equal(res.shopId, 'boutique-inexistante');
    assert.ok(res.errors[0].includes('introuvable'));
  }
});

test('validateShopConfig signale précisément chaque champ invalide', () => {
  const broken = structuredClone(BUILTIN_SHOPS['maison-de-noel']) as unknown as {
    identite: { nom: string };
    theme: { preset: string };
    architecture: { salles: Array<{ gabarit: string }> };
    produits: Array<{ salle: string; actions: Array<{ type: string; phone?: string }> }>;
  };
  broken.identite.nom = '';
  broken.theme.preset = 'inconnu';
  broken.architecture.salles[0].gabarit = 'pyramide';
  broken.produits[0].salle = 'salle-absente';
  broken.produits[0].actions = [{ type: 'whatsapp', phone: '123' }];

  const result = validateShopConfig(broken);
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.some((e) => e.includes('identite.nom')));
    assert.ok(result.errors.some((e) => e.includes('theme.preset')));
    assert.ok(result.errors.some((e) => e.includes('gabarit')));
    assert.ok(result.errors.some((e) => e.includes("n'existe pas")));
    assert.ok(result.errors.some((e) => e.includes('WhatsApp')));
  }
});

test('computeLocalPedestalOffsets génère des coordonnées distinctes pour les 4 gabarits', () => {
  const templates: RoomTemplateId[] = [
    'rotonde',
    'galerie-lineaire',
    'alcove',
    'salle-ouverte',
  ];

  for (const gabarit of templates) {
    const offsets = computeLocalPedestalOffsets(gabarit, 3);
    assert.equal(offsets.length, 3, `${gabarit} doit placer 3 socles`);
    const serialized = new Set(offsets.map((p) => p.join(',')));
    assert.equal(
      serialized.size,
      3,
      `${gabarit} ne doit pas superposer deux socles`,
    );
  }
});

test("resolveShopConfig résout les thèmes prédéfinis et le placement automatique", () => {
  const minimalConfig: ShopConfig = {
    identite: {
      id: 'demo-tech',
      nom: 'Atelier Silicium',
      slogan: 'Objets précis',
      langue: 'fr',
    },
    theme: {
      preset: 'tech',
    },
    architecture: {
      salles: [
        {
          id: 'bureau',
          nom: 'Bureau',
          theme: 'Poste épuré',
          description: 'Outils essentiels.',
          gabarit: 'galerie-lineaire',
          couleurAccent: '#4FA3E3',
        },
      ],
    },
    produits: [
      {
        id: 'clavier-1',
        nom: 'Clavier Aluminium',
        salle: 'bureau',
        image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>',
        descriptionCourte: 'Usinage CNC.',
        prixIndicatif: '189 €',
        actions: [{ type: 'whatsapp', phone: '+33612345678' }],
        typeFormeRepli: 'cadre',
      },
    ],
    textes: BUILTIN_SHOPS['larbre-blanc'].textes,
  };

  const loaded = loadShopFromConfig(minimalConfig);
  assert.equal(loaded.ok, true);
  const resolved = resolveShopConfig(minimalConfig);
  assert.equal(resolved.palette.orDoux, THEME_PRESETS.tech.palette.orDoux);
  assert.equal(resolved.produits[0].position3D.length, 3);
});

test("resolveProductAction génère les liens d'affiliation, WhatsApp pré-rempli et liens génériques", () => {
  const product = { nom: 'Bougeoir Doré', prixIndicatif: '45 €' };
  const texts = { boutonAchat: 'Voir le prix' };

  const aff = resolveProductAction(
    { type: 'affiliation', url: 'https://example.com/p/1' },
    product,
    texts,
  );
  assert.equal(aff.rel, 'noopener sponsored');
  assert.equal(aff.label, 'Voir le prix');

  const wa = resolveProductAction(
    { type: 'whatsapp', phone: '+33 6 11 22 33 44' },
    product,
    texts,
  );
  assert.ok(wa.href.startsWith('https://wa.me/33611223344?text='));
  assert.ok(decodeURIComponent(wa.href).includes('Bougeoir Doré'));
  assert.equal(wa.label, 'Commander sur WhatsApp');

  const link = resolveProductAction(
    { type: 'lien', label: 'Fiche artisan', url: 'https://example.com/artisan' },
    product,
    texts,
  );
  assert.equal(link.rel, 'noopener noreferrer');
  assert.equal(link.label, 'Fiche artisan');
});
