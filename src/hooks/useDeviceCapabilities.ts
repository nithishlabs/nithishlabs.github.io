import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  mounted: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  isCoarsePointer: boolean;
  webglSupported: boolean;
  dpr: number;
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>({
    mounted: false,
    prefersReducedMotion: false,
    isMobile: false,
    isCoarsePointer: false,
    webglSupported: false,
    dpr: 1,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const coarseQuery = window.matchMedia?.('(pointer: coarse)');
    const webgl = detectWebGL();

    const update = () => {
      const isMobile = window.innerWidth < 768;
      const isCoarsePointer = !!coarseQuery?.matches;
      const prefersReducedMotion = !!motionQuery?.matches;
      const cap = isMobile ? 1 : 1.5;
      setCaps({
        mounted: true,
        prefersReducedMotion,
        isMobile,
        isCoarsePointer,
        webglSupported: webgl,
        dpr: Math.min(window.devicePixelRatio || 1, cap),
      });
    };

    update();
    window.addEventListener('resize', update, { passive: true });
    motionQuery?.addEventListener?.('change', update);
    coarseQuery?.addEventListener?.('change', update);

    return () => {
      window.removeEventListener('resize', update);
      motionQuery?.removeEventListener?.('change', update);
      coarseQuery?.removeEventListener?.('change', update);
    };
  }, []);

  return caps;
}
