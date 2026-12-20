import React, { useEffect, useRef, useState } from 'react';
import { Canvas, type CanvasProps } from '@react-three/fiber';
import * as THREE from 'three';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { cn } from '@/lib/utils';

interface ViewportCanvasProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
  className?: string;
  camera?: CanvasProps['camera'];
  enableOnMobile?: boolean;
  onCreated?: CanvasProps['onCreated'];
}

/**
 * Shared R3F Canvas container with:
 * - SSR safety (renders static fallback until mounted)
 * - prefers-reduced-motion gating
 * - ACESFilmicToneMapping (exposure 1.15) & soft PCF shadows
 * - DPR caps ([1, 1.5] desktop, [1, 1] mobile)
 * - IntersectionObserver pause when scrolled offscreen
 */
export function ViewportCanvas({
  children,
  fallback,
  className,
  camera = { position: [0, 0.4, 6.2], fov: 36 },
  enableOnMobile = true,
  onCreated,
}: ViewportCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [inView, setInView] = useState(false);
  const caps = useDeviceCapabilities();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setInView(visible);
        if (visible) {
          setHasEntered(true);
        }
      },
      { rootMargin: '250px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldRender3D =
    caps.mounted &&
    caps.webglSupported &&
    !caps.prefersReducedMotion &&
    hasEntered &&
    (enableOnMobile || !caps.isMobile);

  return (
    <div ref={containerRef} className={cn('relative overflow-hidden', className)}>
      {shouldRender3D ? (
        <Canvas
          shadows={!caps.isMobile ? 'soft' : false}
          dpr={caps.isMobile ? [1, 1] : [1, 1.5]}
          camera={camera}
          frameloop={inView ? 'always' : 'demand'}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
            powerPreference: caps.isMobile ? 'low-power' : 'high-performance',
          }}
          onCreated={onCreated}
          className="h-full w-full"
        >
          {children}
        </Canvas>
      ) : (
        fallback
      )}
    </div>
  );
}
