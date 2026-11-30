import * as THREE from 'three';

/**
 * Générateur de textures procédurales mises en cache (sol travertin,
 * ombre de contact radiale, panneau produit texturé haute netteté).
 * Aucun fichier image externe n'est requis.
 */

let cachedMarbleFloor: THREE.CanvasTexture | null = null;
let cachedContactShadow: THREE.CanvasTexture | null = null;
const productTextureCache = new Map<string, THREE.CanvasTexture>();

/** Texture procédurale de sol en pierre crème / travertin poli avec joints subtils */
export function getMarbleFloorTexture(): THREE.CanvasTexture {
  if (cachedMarbleFloor) return cachedMarbleFloor;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Fond pierre chaude beige crème
    ctx.fillStyle = '#EAE0CF';
    ctx.fillRect(0, 0, size, size);

    // Veines minérales subtiles
    for (let i = 0; i < 42; i++) {
      ctx.beginPath();
      const startY = (i * 37) % size;
      ctx.moveTo(0, startY);
      ctx.bezierCurveTo(
        size * 0.3,
        startY + Math.sin(i) * 28,
        size * 0.7,
        startY + Math.cos(i) * 28,
        size,
        startY + (i % 3) * 8,
      );
      ctx.strokeStyle =
        i % 3 === 0 ? 'rgba(200, 169, 106, 0.08)' : 'rgba(20, 17, 15, 0.035)';
      ctx.lineWidth = 1 + (i % 3);
      ctx.stroke();
    }

    // Quadrillage discret de dalles de galerie
    ctx.strokeStyle = 'rgba(200, 169, 106, 0.16)';
    ctx.lineWidth = 2;
    const step = size / 2;
    for (let p = 0; p <= size; p += step) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(16, 16);
  texture.anisotropy = 4;

  cachedMarbleFloor = texture;
  return texture;
}

/** Ombre de contact douce radiale utilisée sous les socles (très économique en GPU) */
export function getContactShadowTexture(): THREE.CanvasTexture {
  if (cachedContactShadow) return cachedContactShadow;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.08,
      size / 2,
      size / 2,
      size * 0.5,
    );
    gradient.addColorStop(0, 'rgba(20, 17, 15, 0.42)');
    gradient.addColorStop(0.55, 'rgba(20, 17, 15, 0.16)');
    gradient.addColorStop(1, 'rgba(20, 17, 15, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  cachedContactShadow = texture;
  return texture;
}

/**
 * Construit une texture 3D haute netteté pour un panneau produit (billboard),
 * à partir de son URL d'image (SVG data-URI ou image locale/externe).
 */
export function getProductPanelTexture(
  id: string,
  imageSrc: string,
  nom: string,
  prix: string,
): THREE.CanvasTexture {
  const cached = productTextureCache.get(id);
  if (cached) return cached;

  const width = 512;
  const height = 640;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const drawFrame = (img?: HTMLImageElement) => {
    if (!ctx) return;

    // Fond crème chaud
    ctx.fillStyle = '#F3EBDD';
    ctx.fillRect(0, 0, width, height);

    if (img) {
      // Zone image (cadre supérieur)
      const pad = 26;
      const imgW = width - pad * 2;
      const imgH = height - 122;
      ctx.drawImage(img, pad, pad, imgW, imgH);
    } else {
      // Dégradé élégant en attente / repli
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#E8C4C4');
      grad.addColorStop(1, '#DFD2BC');
      ctx.fillStyle = grad;
      ctx.fillRect(26, 26, width - 52, height - 122);
    }

    // Liseré or doux
    ctx.strokeStyle = '#C8A96A';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, width - 36, height - 36);

    // Cartouche typographique en bas du panneau
    ctx.fillStyle = '#14110F';
    ctx.fillRect(26, height - 92, width - 52, 66);

    ctx.fillStyle = '#F3EBDD';
    ctx.font = '600 22px "Cormorant Garamond", Georgia, serif';
    ctx.textBaseline = 'middle';
    const label = nom.length > 26 ? `${nom.slice(0, 24)}…` : nom;
    ctx.fillText(label, 42, height - 59);

    ctx.fillStyle = '#C8A96A';
    ctx.font = '500 18px "Inter", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(prix, width - 42, height - 59);
    ctx.textAlign = 'left';
  };

  drawFrame();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  // Chargement asynchrone de l'image source dans le canvas
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    drawFrame(img);
    texture.needsUpdate = true;
  };
  img.src = imageSrc;

  productTextureCache.set(id, texture);
  return texture;
}
