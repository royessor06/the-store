import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { NavigationViewId, Product, RoomConfig } from '../types/shop';

interface CameraRigProps {
  hallCamera: {
    position: [number, number, number];
    cible: [number, number, number];
    dureeTransitionSec: number;
  };
  rooms: RoomConfig[];
  activeView: NavigationViewId;
  selectedProduct: Product | null;
  prefersReducedMotion: boolean;
  isMobile: boolean;
}

const _desiredPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();
const _offset = new THREE.Vector3();
const _right = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _forward = new THREE.Vector3();

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Contrôleur de caméra générique par points de vue :
 * - Transitions fluides entre le hall, les salles et les produits
 * - Parallaxe souris sur ordinateur, inclinaison tactile bornée sur mobile
 */
export function CameraRig({
  hallCamera,
  rooms,
  activeView,
  selectedProduct,
  prefersReducedMotion,
  isMobile,
}: CameraRigProps) {
  const { camera, gl, invalidate, size } = useThree();

  const fromPos = useRef(new THREE.Vector3(...hallCamera.position));
  const toPos = useRef(new THREE.Vector3(...hallCamera.position));
  const fromTarget = useRef(new THREE.Vector3(...hallCamera.cible));
  const toTarget = useRef(new THREE.Vector3(...hallCamera.cible));
  const currentTarget = useRef(new THREE.Vector3(...hallCamera.cible));
  const progress = useRef(1);
  const initialized = useRef(false);

  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerSmooth = useRef({ x: 0, y: 0 });
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const touchBase = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let nextPos: [number, number, number] = [...hallCamera.position];
    let nextTarget: [number, number, number] = [...hallCamera.cible];

    if (selectedProduct) {
      const room = rooms.find((s) => s.id === selectedProduct.salle);
      const [dx, dz] = room ? room.directionVersCamera : [0, 1];
      const [px, , pz] = selectedProduct.position3D;

      const lateralX = !isMobile && size.width >= 1024 ? -dz * 0.42 : 0;
      const lateralZ = !isMobile && size.width >= 1024 ? dx * 0.42 : 0;

      nextPos = [px + dx * 2.85 + lateralX, 1.85, pz + dz * 2.85 + lateralZ];
      nextTarget = [px + lateralX * 0.65, 1.62, pz + lateralZ * 0.65];
    } else if (activeView === 'tous') {
      nextPos = [6.8, 3.3, 7.6];
      nextTarget = [0, 1.5, 0];
    } else if (activeView !== 'accueil') {
      const room = rooms.find((s) => s.id === activeView);
      if (room) {
        nextPos = [...room.cameraPosition];
        nextTarget = [...room.cameraCible];
      }
    }

    if (!initialized.current) {
      camera.position.set(...nextPos);
      currentTarget.current.set(...nextTarget);
      camera.lookAt(currentTarget.current);
      fromPos.current.copy(camera.position);
      toPos.current.copy(camera.position);
      fromTarget.current.copy(currentTarget.current);
      toTarget.current.copy(currentTarget.current);
      progress.current = 1;
      initialized.current = true;
      invalidate();
      return;
    }

    fromPos.current.copy(camera.position);
    fromTarget.current.copy(currentTarget.current);
    toPos.current.set(...nextPos);
    toTarget.current.set(...nextTarget);

    pointerTarget.current = { x: 0, y: 0 };
    progress.current = prefersReducedMotion ? 1 : 0;

    if (prefersReducedMotion) {
      camera.position.copy(toPos.current);
      currentTarget.current.copy(toTarget.current);
      camera.lookAt(currentTarget.current);
    }

    invalidate();
  }, [
    hallCamera,
    rooms,
    activeView,
    selectedProduct,
    prefersReducedMotion,
    isMobile,
    size.width,
    camera,
    invalidate,
  ]);

  useEffect(() => {
    const dom = gl.domElement;

    const handleMouseMove = (e: MouseEvent) => {
      if (isMobile || prefersReducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.current.y = THREE.MathUtils.clamp(ny, -1, 1);
      invalidate();
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        touchStart.current = null;
        return;
      }
      touchStart.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
      touchBase.current = { ...pointerTarget.current };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStart.current || e.touches.length !== 1) return;
      e.preventDefault();
      const dx = (e.touches[0].clientX - touchStart.current.x) / window.innerWidth;
      const dy = (e.touches[0].clientY - touchStart.current.y) / window.innerHeight;

      pointerTarget.current.x = THREE.MathUtils.clamp(
        touchBase.current.x - dx * 2.1,
        -1,
        1,
      );
      pointerTarget.current.y = THREE.MathUtils.clamp(
        touchBase.current.y + dy * 1.8,
        -1,
        1,
      );
      invalidate();
    };

    const handleTouchEnd = () => {
      touchStart.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    dom.addEventListener('touchstart', handleTouchStart, { passive: true });
    dom.addEventListener('touchmove', handleTouchMove, { passive: false });
    dom.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      dom.removeEventListener('touchstart', handleTouchStart);
      dom.removeEventListener('touchmove', handleTouchMove);
      dom.removeEventListener('touchend', handleTouchEnd);
    };
  }, [gl.domElement, isMobile, prefersReducedMotion, invalidate]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    let needsMoreFrames = false;

    if (progress.current < 1) {
      progress.current = Math.min(
        1,
        progress.current + dt / hallCamera.dureeTransitionSec,
      );
      const eased = easeInOutCubic(progress.current);
      _desiredPos.lerpVectors(fromPos.current, toPos.current, eased);
      _desiredTarget.lerpVectors(fromTarget.current, toTarget.current, eased);
      needsMoreFrames = true;
    } else {
      _desiredPos.copy(toPos.current);
      _desiredTarget.copy(toTarget.current);
    }

    const dx = pointerTarget.current.x - pointerSmooth.current.x;
    const dy = pointerTarget.current.y - pointerSmooth.current.y;
    if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
      pointerSmooth.current.x = THREE.MathUtils.lerp(
        pointerSmooth.current.x,
        pointerTarget.current.x,
        dt * 5.5,
      );
      pointerSmooth.current.y = THREE.MathUtils.lerp(
        pointerSmooth.current.y,
        pointerTarget.current.y,
        dt * 5.5,
      );
      needsMoreFrames = true;
    }

    _forward.subVectors(_desiredTarget, _desiredPos).normalize();
    _right.crossVectors(_forward, _up).normalize();

    if (isMobile) {
      _offset
        .copy(_right)
        .multiplyScalar(pointerSmooth.current.x * 1.45)
        .addScaledVector(_up, -pointerSmooth.current.y * 0.65);
      currentTarget.current.copy(_desiredTarget).add(_offset);
      camera.position.copy(_desiredPos);
    } else {
      const ampX = selectedProduct ? 0.22 : 0.48;
      const ampY = selectedProduct ? 0.12 : 0.24;
      _offset
        .copy(_right)
        .multiplyScalar(pointerSmooth.current.x * ampX)
        .addScaledVector(_up, -pointerSmooth.current.y * ampY);

      camera.position.copy(_desiredPos).add(_offset);
      currentTarget.current.copy(_desiredTarget);
    }

    camera.lookAt(currentTarget.current);

    if (needsMoreFrames) {
      invalidate();
    }
  });

  return null;
}
