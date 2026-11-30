import type {
  ResolvedTheme,
  ShopConfig,
  ThemePresetId,
} from '../types/shop';

/**
 * 4 thèmes prédéfinis sélectionnables en un seul champ (theme.preset) :
 * - maison : Beige crème, or doux, noir velours, rose poudré (L'Arbre Blanc)
 * - noel   : Sapin profond, or festif, neige ivoire, rouge grenat
 * - mode   : Blanc galerie, noir encre, argent brossé, champagne
 * - tech   : Graphite ardoise, titane anodisé, bleu glacier, gris pur
 */
export const THEME_PRESETS: Record<Exclude<ThemePresetId, 'custom'>, ResolvedTheme> = {
  maison: {
    preset: 'maison',
    palette: {
      beigeCreme: '#F3EBDD',
      orDoux: '#C8A96A',
      noirVelours: '#14110F',
      rosePoudre: '#E8C4C4',
      sableClair: '#EAE0CF',
      pierreChaude: '#DFD2BC',
      fondScene: '#EFE6D6',
    },
    typographies: {
      titres: '"Cormorant Garamond", Georgia, serif',
      interface: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    },
    materiaux: {
      sol: { couleur: '#F3EBDD', rugosite: 0.18, metalness: 0.08 },
      murs: { couleur: '#F3EBDD', rugosite: 0.85 },
      socles: { couleur: '#C8A96A', rugosite: 0.28, metalness: 0.78 },
    },
    ambianceLumineuse: {
      intensiteGlobale: 0.85,
      couleurCiel: '#FFF7E8',
      couleurSol: '#C9B99F',
      couleurCle: '#FFF3DC',
      intensiteCle: 1.25,
      exposition: 1.05,
    },
    brouillard: {
      couleur: '#EFE6D6',
      debut: 20,
      fin: 48,
    },
  },

  noel: {
    preset: 'noel',
    palette: {
      beigeCreme: '#F8F2E7',
      orDoux: '#D4AF37',
      noirVelours: '#17231C',
      rosePoudre: '#9E2A2B',
      sableClair: '#EDE4D3',
      pierreChaude: '#D8CEBC',
      fondScene: '#E9E2D2',
    },
    typographies: {
      titres: '"Cormorant Garamond", Georgia, serif',
      interface: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    },
    materiaux: {
      sol: { couleur: '#F5EFE3', rugosite: 0.22, metalness: 0.06 },
      murs: { couleur: '#EFE8DA', rugosite: 0.82 },
      socles: { couleur: '#D4AF37', rugosite: 0.24, metalness: 0.82 },
    },
    ambianceLumineuse: {
      intensiteGlobale: 0.88,
      couleurCiel: '#FFF5DD',
      couleurSol: '#8F9B8B',
      couleurCle: '#FFE9C4',
      intensiteCle: 1.35,
      exposition: 1.08,
    },
    brouillard: {
      couleur: '#E9E2D2',
      debut: 20,
      fin: 48,
    },
  },

  mode: {
    preset: 'mode',
    palette: {
      beigeCreme: '#F6F4F0',
      orDoux: '#B8B2A6',
      noirVelours: '#111111',
      rosePoudre: '#D8C3B0',
      sableClair: '#ECE9E3',
      pierreChaude: '#DAD5CC',
      fondScene: '#F1EFEA',
    },
    typographies: {
      titres: '"Cormorant Garamond", Georgia, serif',
      interface: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    },
    materiaux: {
      sol: { couleur: '#F6F4F0', rugosite: 0.14, metalness: 0.12 },
      murs: { couleur: '#F6F4F0', rugosite: 0.78 },
      socles: { couleur: '#B8B2A6', rugosite: 0.22, metalness: 0.86 },
    },
    ambianceLumineuse: {
      intensiteGlobale: 0.92,
      couleurCiel: '#FFFFFF',
      couleurSol: '#C7C3BC',
      couleurCle: '#FFFBF5',
      intensiteCle: 1.3,
      exposition: 1.06,
    },
    brouillard: {
      couleur: '#F1EFEA',
      debut: 22,
      fin: 50,
    },
  },

  tech: {
    preset: 'tech',
    palette: {
      beigeCreme: '#EAEEF5',
      orDoux: '#4FA3E3',
      noirVelours: '#12161E',
      rosePoudre: '#8AA4C2',
      sableClair: '#DFE6F0',
      pierreChaude: '#C7D2E0',
      fondScene: '#E4EAF2',
    },
    typographies: {
      titres: '"Cormorant Garamond", Georgia, serif',
      interface: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    },
    materiaux: {
      sol: { couleur: '#E5ECF4', rugosite: 0.16, metalness: 0.2 },
      murs: { couleur: '#EAEEF5', rugosite: 0.65 },
      socles: { couleur: '#4FA3E3', rugosite: 0.25, metalness: 0.78 },
    },
    ambianceLumineuse: {
      intensiteGlobale: 0.9,
      couleurCiel: '#F2F7FF',
      couleurSol: '#9FB0C7',
      couleurCle: '#F7FBFF',
      intensiteCle: 1.28,
      exposition: 1.04,
    },
    brouillard: {
      couleur: '#E4EAF2',
      debut: 22,
      fin: 50,
    },
  },
};

export const THEME_PRESET_LABELS: Record<
  Exclude<ThemePresetId, 'custom'>,
  { label: string; description: string }
> = {
  maison: {
    label: 'Maison',
    description: 'Beige crème, or doux, noir velours et rose poudré',
  },
  noel: {
    label: 'Noël',
    description: 'Neige ivoire, sapin profond, or festif et rouge grenat',
  },
  mode: {
    label: 'Mode',
    description: 'Blanc galerie, noir encre, champagne et métal brossé',
  },
  tech: {
    label: 'Tech',
    description: 'Gris glacier, graphite ardoise et bleu anodisé',
  },
};

/**
 * Fusionne un thème prédéfini avec d'éventuelles surcharges personnalisées.
 */
export function resolveShopTheme(themeInput: ShopConfig['theme']): ResolvedTheme {
  const baseKey: Exclude<ThemePresetId, 'custom'> =
    themeInput.preset === 'custom' ? 'maison' : themeInput.preset;
  const base = THEME_PRESETS[baseKey] ?? THEME_PRESETS.maison;

  const palette = {
    ...base.palette,
    ...themeInput.palette,
  };

  return {
    preset: themeInput.preset,
    palette,
    typographies: {
      ...base.typographies,
      ...themeInput.typographies,
    },
    materiaux: {
      sol: {
        ...base.materiaux.sol,
        ...themeInput.materiaux?.sol,
        couleur: themeInput.materiaux?.sol?.couleur ?? palette.beigeCreme,
      },
      murs: {
        ...base.materiaux.murs,
        ...themeInput.materiaux?.murs,
        couleur: themeInput.materiaux?.murs?.couleur ?? palette.beigeCreme,
      },
      socles: {
        ...base.materiaux.socles,
        ...themeInput.materiaux?.socles,
        couleur: themeInput.materiaux?.socles?.couleur ?? palette.orDoux,
      },
    },
    ambianceLumineuse: {
      ...base.ambianceLumineuse,
      ...themeInput.ambianceLumineuse,
    },
    brouillard: {
      ...base.brouillard,
      ...themeInput.brouillard,
      couleur: themeInput.brouillard?.couleur ?? palette.fondScene,
    },
  };
}
