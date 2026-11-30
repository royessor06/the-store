/**
 * Détection des capacités matérielles, WebGL et préférences d'accessibilité.
 * Permet d'activer automatiquement le mode allégé sur les appareils modestes
 * et de basculer sur la galerie 2D si WebGL est indisponible.
 */

export interface DevicePerfProfile {
  webglAvailable: boolean;
  isLowPerf: boolean;
  isSoftwareGl: boolean;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  maxDpr: number;
}

export function detectDevicePerf(): DevicePerfProfile {
  if (typeof window === 'undefined') {
    return {
      webglAvailable: true,
      isLowPerf: false,
      isSoftwareGl: false,
      isMobile: false,
      prefersReducedMotion: false,
      maxDpr: 2,
    };
  }

  // Vérification de prefers-reduced-motion
  const prefersReducedMotion =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  // Vérification WebGL et détection de rendu logiciel (SwiftShader, llvmpipe, etc.)
  let webglAvailable = false;
  let isSoftwareGl = false;

  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);

    if (gl) {
      webglAvailable = true;
      const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
      const rendererParam = debugExt
        ? debugExt.UNMASKED_RENDERER_WEBGL
        : gl.RENDERER;
      const rendererName = String(gl.getParameter(rendererParam) || '');
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
        rendererName,
      );
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  } catch {
    webglAvailable = false;
  }

  // Détection d'appareil modeste selon les critères hardwareConcurrency, deviceMemory et largeur d'écran
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const screenWidth = window.innerWidth;
  const isMobile = screenWidth < 768;

  const isLowPerf =
    isSoftwareGl || cores <= 4 || memory <= 4 || screenWidth < 640;

  // Plafonnement du pixel ratio : 1 sur rendu logiciel, 1.5 en mode allégé, 2 maximum sinon
  const maxDpr = isSoftwareGl ? 1 : isLowPerf ? 1.5 : 2;

  return {
    webglAvailable,
    isLowPerf,
    isSoftwareGl,
    isMobile,
    prefersReducedMotion,
    maxDpr,
  };
}
