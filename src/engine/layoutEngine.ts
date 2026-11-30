import type {
  Product,
  ProductInput,
  RoomConfig,
  RoomInputConfig,
  RoomTemplateId,
  ShopConfig,
  ShopDefinition,
} from '../types/shop';
import { resolveShopTheme } from '../shops/themes';

/**
 * Moteur de placement spatial automatique :
 * - Positionne les ailes autour du hall central selon le nombre de salles
 * - Calcule les coordonnées 3D des socles selon le gabarit de chaque salle
 *   (rotonde, galerie-lineaire, alcove, salle-ouverte) sans saisie manuelle.
 */

const CARDINAL_WINGS: Array<{
  centre3D: [number, number, number];
  cameraPosition: [number, number, number];
  cameraCible: [number, number, number];
  directionVersCamera: [number, number];
}> = [
  {
    centre3D: [0, 0, -17.5],
    cameraPosition: [0, 2.1, -11.4],
    cameraCible: [0, 1.55, -18.2],
    directionVersCamera: [0, 1],
  },
  {
    centre3D: [17.5, 0, 0],
    cameraPosition: [11.4, 2.1, 0],
    cameraCible: [18.2, 1.55, 0],
    directionVersCamera: [-1, 0],
  },
  {
    centre3D: [-17.5, 0, 0],
    cameraPosition: [-11.4, 2.1, 0],
    cameraCible: [-18.2, 1.55, 0],
    directionVersCamera: [1, 0],
  },
  {
    centre3D: [0, 0, 17.5],
    cameraPosition: [0, 2.1, 11.4],
    cameraCible: [0, 1.55, 18.2],
    directionVersCamera: [0, -1],
  },
];

function computeWingLayout(index: number) {
  if (index < CARDINAL_WINGS.length) {
    return CARDINAL_WINGS[index];
  }

  // Au-delà de 4 salles, répartition sur un anneau diagonal extérieur
  const extraIdx = index - CARDINAL_WINGS.length;
  const angle = Math.PI / 4 + extraIdx * (Math.PI / 2);
  const dist = 24.5;
  const cx = Number((Math.sin(angle) * dist).toFixed(2));
  const cz = Number((-Math.cos(angle) * dist).toFixed(2));
  const dx = Number((-Math.sin(angle)).toFixed(4));
  const dz = Number((Math.cos(angle)).toFixed(4));

  return {
    centre3D: [cx, 0, cz] as [number, number, number],
    cameraPosition: [
      Number((cx + dx * 6.1).toFixed(2)),
      2.1,
      Number((cz + dz * 6.1).toFixed(2)),
    ] as [number, number, number],
    cameraCible: [
      Number((cx - dx * 0.7).toFixed(2)),
      1.55,
      Number((cz - dz * 0.7).toFixed(2)),
    ] as [number, number, number],
    directionVersCamera: [dx, dz] as [number, number],
  };
}

/**
 * Calcule les positions locales [x, y, z] des socles dans une salle
 * (repère local : entrée caméra vers +Z, mur du fond vers -Z).
 */
export function computeLocalPedestalOffsets(
  gabarit: RoomTemplateId,
  count: number,
): Array<[number, number, number]> {
  if (count <= 0) return [];

  switch (gabarit) {
    case 'rotonde': {
      if (count === 1) return [[0, 0, -1.6]];
      const radius = 3.25;
      const spread = Math.min(1.85, 0.68 * (count - 1));
      return Array.from({ length: count }, (_, i) => {
        const ratio = count === 1 ? 0.5 : i / (count - 1);
        const angle = -spread / 2 + ratio * spread;
        return [
          Number((Math.sin(angle) * radius).toFixed(2)),
          0,
          Number((1.25 - Math.cos(angle) * radius).toFixed(2)),
        ];
      });
    }

    case 'galerie-lineaire': {
      if (count === 1) return [[0, 0, -1.4]];
      if (count === 2) {
        return [
          [-2.15, 0, -0.4],
          [2.15, 0, -0.4],
        ];
      }
      if (count === 3) {
        return [
          [-2.35, 0, 0.3],
          [0, 0, -2.5],
          [2.35, 0, 0.3],
        ];
      }
      return Array.from({ length: count }, (_, i) => {
        const side = i % 2 === 0 ? -2.25 : 2.25;
        const row = Math.floor(i / 2);
        const rows = Math.ceil(count / 2);
        const z = Number((1.1 - (row / Math.max(1, rows - 1)) * 3.8).toFixed(2));
        return [side, 0, z];
      });
    }

    case 'alcove': {
      const presets: Array<[number, number, number]> = [
        [-2.85, 0, -0.8],
        [0, 0, -2.75],
        [2.85, 0, -0.8],
        [-2.85, 0, 1.85],
        [2.85, 0, 1.85],
      ];
      if (count <= presets.length) {
        if (count === 1) return [presets[1]];
        if (count === 2) return [presets[0], presets[2]];
        return presets.slice(0, count);
      }
      return Array.from({ length: count }, (_, i) => {
        if (i < presets.length) return presets[i];
        return [((i % 3) - 1) * 2.2, 0, -1.5 - Math.floor(i / 3) * 1.4];
      });
    }

    case 'salle-ouverte': {
      const presets: Array<[number, number, number]> = [
        [-2.5, 0, -1.7],
        [0.15, 0, -0.5],
        [2.55, 0, -2.1],
        [-1.9, 0, 1.35],
        [2.05, 0, 1.25],
      ];
      if (count <= presets.length) {
        if (count === 1) return [[0, 0, -1.1]];
        if (count === 2) return [presets[0], presets[2]];
        return presets.slice(0, count);
      }
      return Array.from({ length: count }, (_, i) => {
        const col = (i % 3) - 1;
        const row = Math.floor(i / 3);
        return [col * 2.35, 0, Number((-2.2 + row * 2.3).toFixed(2))];
      });
    }
  }
}

/** Transforme une coordonnée locale de salle en coordonnée monde 3D */
function localToWorld(
  local: [number, number, number],
  room: RoomConfig,
): [number, number, number] {
  const [dx, dz] = room.directionVersCamera;
  const yaw = Math.atan2(dx, dz);
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);

  const wx = room.centre3D[0] + local[0] * cos + local[2] * sin;
  const wy = room.centre3D[1] + local[1];
  const wz = room.centre3D[2] - local[0] * sin + local[2] * cos;

  return [Number(wx.toFixed(2)), Number(wy.toFixed(2)), Number(wz.toFixed(2))];
}

/** Calcule les géométries résolues des salles */
export function resolveRooms(salles: RoomInputConfig[]): RoomConfig[] {
  return salles.map((salle, index) => {
    const wing = computeWingLayout(index);
    return {
      ...salle,
      centre3D: salle.centre3D ?? wing.centre3D,
      cameraPosition: salle.cameraPosition ?? wing.cameraPosition,
      cameraCible: salle.cameraCible ?? wing.cameraCible,
      directionVersCamera: salle.directionVersCamera ?? wing.directionVersCamera,
    };
  });
}

/** Place automatiquement chaque produit dans sa salle si position3D est absente */
export function resolveProducts(
  produits: ProductInput[],
  rooms: RoomConfig[],
): Product[] {
  const grouped = new Map<string, ProductInput[]>();
  for (const p of produits) {
    const list = grouped.get(p.salle) ?? [];
    list.push(p);
    grouped.set(p.salle, list);
  }

  const computedMap = new Map<string, [number, number, number]>();
  for (const room of rooms) {
    const roomItems = grouped.get(room.id) ?? [];
    const autoItems = roomItems.filter((item) => !item.position3D);
    const localOffsets = computeLocalPedestalOffsets(room.gabarit, autoItems.length);
    autoItems.forEach((item, idx) => {
      computedMap.set(item.id, localToWorld(localOffsets[idx], room));
    });
  }

  return produits.map((item) => ({
    ...item,
    position3D: item.position3D ?? computedMap.get(item.id) ?? [0, 0, -16],
  }));
}

/** Convertit une configuration ShopConfig validée en ShopDefinition prête pour le rendu */
export function resolveShopConfig(config: ShopConfig): ShopDefinition {
  const resolvedTheme = resolveShopTheme(config.theme);
  const rooms = resolveRooms(config.architecture.salles);
  const products = resolveProducts(config.produits, rooms);

  return {
    id: config.identite.id,
    nom: config.identite.nom,
    slogan: config.identite.slogan,
    langue: config.identite.langue,
    logo: config.identite.logo,
    themePreset: resolvedTheme.preset,
    palette: resolvedTheme.palette,
    typographies: resolvedTheme.typographies,
    materiaux: resolvedTheme.materiaux,
    ambianceLumineuse: resolvedTheme.ambianceLumineuse,
    brouillard: resolvedTheme.brouillard,
    textes: config.textes,
    hallCamera: config.architecture.hallCamera ?? {
      position: [5.4, 2.35, 6.2],
      cible: [0, 1.75, 0],
      dureeTransitionSec: 1.5,
    },
    salles: rooms,
    produits: products,
  };
}
