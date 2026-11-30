import * as THREE from 'three';
import type { ShopPalette } from '../types/shop';

/**
 * Générateur de textures procédurales mises en cache (sol minéral,
 * ombre de contact radiale, panneau produit texturé haute netteté).
 * Piloté par la palette de la boutique active.
 */

const floorTextureCache = new Map<string, THREE.CanvasTexture>();
let cachedContactShadow: THREE.CanvasTexture | null = null;
const productTextureCache = new Map<string, THREE.CanvasTexture>();

/** Texture procédurale de sol en pierre/dalles avec joints issus de la palette */
export function getMarbleFloorTexture(palette: ShopPalette): THREE.CanvasTexture {
  const key = `${palette.sableClair}_${palette.orDoux}_${palette.noirVelours}`;
  const cached = floorTextureCache.get(key);
  if (cached) return cached;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = palette.sableClair;
    ctx.fillRect(0, 0, size, size);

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

  floorTextureCache.set(key, texture);
  return texture;
}

/** Ombre de contact douce radiale utilisée sous les socles */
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
 * aux couleurs de la boutique active.
 */
export function getProductPanelTexture(
  id: string,
  imageSrc: string,
  nom: string,
  prix: string,
  palette: ShopPalette,
  fontSerif = '"Cormorant Garamond", Georgia, serif',
  onTextureReady?: () => void,
): THREE.CanvasTexture {
  const key = `${id}_${palette.beigeCreme}_${palette.orDoux}_${palette.noirVelours}_${imageSrc.slice(0, 32)}`;
  const cached = productTextureCache.get(key);
  if (cached) return cached;

  const width = 512;
  const height = 640;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const drawFrame = (img?: HTMLImageElement) => {
    if (!ctx) return;

    ctx.fillStyle = palette.beigeCreme;
    ctx.fillRect(0, 0, width, height);

    if (img) {
      const pad = 26;
      const imgW = width - pad * 2;
      const imgH = height - 122;
      ctx.drawImage(img, pad, pad, imgW, imgH);
    } else {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, palette.rosePoudre);
      grad.addColorStop(1, palette.pierreChaude);
      ctx.fillStyle = grad;
      ctx.fillRect(26, 26, width - 52, height - 122);
    }

    ctx.strokeStyle = palette.orDoux;
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, width - 36, height - 36);

    ctx.fillStyle = palette.noirVelours;
    ctx.fillRect(26, height - 92, width - 52, 66);

    ctx.fillStyle = palette.beigeCreme;
    ctx.font = `600 22px ${fontSerif}`;
    ctx.textBaseline = 'middle';
    const label = nom.length > 26 ? `${nom.slice(0, 24)}…` : nom;
    ctx.fillText(label, 42, height - 59);

    ctx.fillStyle = palette.orDoux;
    ctx.font = '500 18px "Inter", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(prix, width - 42, height - 59);
    ctx.textAlign = 'left';
  };

  drawFrame();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    drawFrame(img);
    texture.needsUpdate = true;
    onTextureReady?.();
  };
  img.src = imageSrc;

  productTextureCache.set(key, texture);
  return texture;
}
