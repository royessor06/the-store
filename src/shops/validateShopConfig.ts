import type { RoomTemplateId, ShopConfig, ThemePresetId } from '../types/shop';

const VALID_TEMPLATES: RoomTemplateId[] = [
  'rotonde',
  'galerie-lineaire',
  'alcove',
  'salle-ouverte',
];

const VALID_PRESETS: ThemePresetId[] = [
  'maison',
  'noel',
  'mode',
  'tech',
  'custom',
];

const VALID_SHAPES = [
  'vase',
  'lampe',
  'sculpture',
  'cadre',
  'diffuseur',
  'horloge',
];

export type ValidationResult =
  | { ok: true; config: ShopConfig }
  | { ok: false; errors: string[] };

function isNonEmptyString(val: unknown): val is string {
  return typeof val === 'string' && val.trim().length > 0;
}

function isValidUrl(val: unknown): boolean {
  if (typeof val !== 'string') return false;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Valide une configuration ShopConfig au démarrage ou lors d'un import JSON.
 * Retourne des messages d'erreur précis en français désignant chaque champ fautif.
 */
export function validateShopConfig(raw: unknown): ValidationResult {
  const errors: string[] = [];

  if (!raw || typeof raw !== 'object') {
    return {
      ok: false,
      errors: ['La configuration doit être un objet JSON valide.'],
    };
  }

  const cfg = raw as Partial<ShopConfig>;

  // 1. Identité
  if (!cfg.identite || typeof cfg.identite !== 'object') {
    errors.push('identite : section obligatoire manquante.');
  } else {
    if (!isNonEmptyString(cfg.identite.id)) {
      errors.push('identite.id : identifiant de boutique requis.');
    }
    if (!isNonEmptyString(cfg.identite.nom)) {
      errors.push('identite.nom : nom de la boutique requis.');
    }
    if (!isNonEmptyString(cfg.identite.slogan)) {
      errors.push('identite.slogan : slogan requis.');
    }
    if (!isNonEmptyString(cfg.identite.langue)) {
      errors.push('identite.langue : code langue requis (ex. "fr").');
    }
  }

  // 2. Thème
  if (!cfg.theme || typeof cfg.theme !== 'object') {
    errors.push('theme : section obligatoire manquante.');
  } else if (!VALID_PRESETS.includes(cfg.theme.preset)) {
    errors.push(
      `theme.preset : thème "${String(cfg.theme.preset)}" invalide (valeurs acceptées : ${VALID_PRESETS.join(', ')}).`,
    );
  }

  // 3. Architecture et salles
  const roomIds = new Set<string>();
  if (!cfg.architecture || typeof cfg.architecture !== 'object') {
    errors.push('architecture : section obligatoire manquante.');
  } else if (!Array.isArray(cfg.architecture.salles) || cfg.architecture.salles.length === 0) {
    errors.push('architecture.salles : au moins une salle doit être définie.');
  } else {
    cfg.architecture.salles.forEach((room, idx) => {
      const prefix = `architecture.salles[${idx}]`;
      if (!room || typeof room !== 'object') {
        errors.push(`${prefix} : salle invalide.`);
        return;
      }
      if (!isNonEmptyString(room.id)) {
        errors.push(`${prefix}.id : identifiant de salle requis.`);
      } else if (roomIds.has(room.id)) {
        errors.push(`${prefix}.id : identifiant "${room.id}" en double.`);
      } else {
        roomIds.add(room.id);
      }

      if (!isNonEmptyString(room.nom)) {
        errors.push(`${prefix}.nom : nom de la salle requis.`);
      }
      if (!isNonEmptyString(room.description)) {
        errors.push(`${prefix}.description : description requise.`);
      }
      if (!VALID_TEMPLATES.includes(room.gabarit)) {
        errors.push(
          `${prefix}.gabarit : gabarit "${String(room.gabarit)}" inconnu (attendu : ${VALID_TEMPLATES.join(', ')}).`,
        );
      }
    });
  }

  // 4. Produits
  if (!Array.isArray(cfg.produits) || cfg.produits.length === 0) {
    errors.push('produits : au moins un produit doit être présent.');
  } else {
    const productIds = new Set<string>();
    cfg.produits.forEach((prod, idx) => {
      const prefix = `produits[${idx}]`;
      if (!prod || typeof prod !== 'object') {
        errors.push(`${prefix} : produit invalide.`);
        return;
      }
      if (!isNonEmptyString(prod.id)) {
        errors.push(`${prefix}.id : identifiant requis.`);
      } else if (productIds.has(prod.id)) {
        errors.push(`${prefix}.id : identifiant "${prod.id}" en double.`);
      } else {
        productIds.add(prod.id);
      }

      if (!isNonEmptyString(prod.nom)) {
        errors.push(`${prefix}.nom : nom du produit requis.`);
      }
      if (!isNonEmptyString(prod.salle)) {
        errors.push(`${prefix}.salle : salle de destination requise.`);
      } else if (roomIds.size > 0 && !roomIds.has(prod.salle)) {
        errors.push(
          `${prefix}.salle : la salle "${prod.salle}" n'existe pas dans architecture.salles.`,
        );
      }
      if (!isNonEmptyString(prod.prixIndicatif)) {
        errors.push(`${prefix}.prixIndicatif : prix indicatif requis.`);
      }
      if (!isNonEmptyString(prod.image)) {
        errors.push(`${prefix}.image : image requise.`);
      }
      if (!VALID_SHAPES.includes(prod.typeFormeRepli)) {
        errors.push(
          `${prefix}.typeFormeRepli : forme "${String(prod.typeFormeRepli)}" invalide.`,
        );
      }

      if (!Array.isArray(prod.actions) || prod.actions.length === 0) {
        errors.push(`${prefix}.actions : au moins un bouton d'action requis.`);
      } else {
        prod.actions.forEach((act, aIdx) => {
          const actPrefix = `${prefix}.actions[${aIdx}]`;
          if (!act || typeof act !== 'object') {
            errors.push(`${actPrefix} : action invalide.`);
            return;
          }
          if (act.type === 'affiliation' || act.type === 'lien') {
            if (!isValidUrl(act.url)) {
              errors.push(`${actPrefix}.url : URL http(s) invalide.`);
            }
          } else if (act.type === 'whatsapp') {
            const digits = (act.phone || '').replace(/[^\d]/g, '');
            if (digits.length < 8) {
              errors.push(
                `${actPrefix}.phone : numéro WhatsApp invalide (minimum 8 chiffres avec indicatif).`,
              );
            }
          } else {
            errors.push(`${actPrefix}.type : type d'action non reconnu.`);
          }
        });
      }
    });
  }

  // 5. Textes
  if (!cfg.textes || typeof cfg.textes !== 'object') {
    errors.push('textes : libellés d\'interface manquants.');
  } else {
    if (!isNonEmptyString(cfg.textes.boutonEntrer)) {
      errors.push('textes.boutonEntrer : texte du bouton d\'entrée requis.');
    }
    if (!isNonEmptyString(cfg.textes.boutonAchat)) {
      errors.push('textes.boutonAchat : texte du bouton d\'achat requis.');
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, config: cfg as ShopConfig };
}
