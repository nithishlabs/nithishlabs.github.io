import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { StudioRig } from './StudioRig';
import { createBeveledFrameGeometry, getStudioMaterials } from './materials';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';

export type PackageSlug = 'atum-ui' | 'atum-icons' | 'atum-localization';

interface EcosystemOrbitalSceneProps {
  activeSlug: PackageSlug;
  onSelect: (slug: PackageSlug) => void;
  progressRef: React.MutableRefObject<number>;
}

const MODULES: { slug: PackageSlug; angle: number }[] = [
  { slug: 'atum-ui', angle: 0 },
  { slug: 'atum-icons', angle: (Math.PI * 2) / 3 },
  { slug: 'atum-localization', angle: (Math.PI * 4) / 3 },
];

const TICK_COUNT = 24;

export function EcosystemOrbitalScene({
  activeSlug,
  onSelect,
  progressRef,
}: EcosystemOrbitalSceneProps) {
  const { isMobile } = useDeviceCapabilities();
  const materials = useMemo(() => getStudioMaterials(isMobile), [isMobile]);

  const iconBezelGeo = useMemo(
    () => createBeveledFrameGeometry(1.16, 1.16, 0.9, 0.9, 0.08, 0.14, 0.07, 0.022),
    [],
  );

  const orbitRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const innerGimbalRef = useRef<THREE.Mesh>(null);
  const moduleRefs = useRef<(THREE.Group | null)[]>([]);
  const radius = 2.08;

  const tickTransforms = useMemo(
    () =>
      Array.from({ length: TICK_COUNT }, (_, i) => {
        const a = (i / TICK_COUNT) * Math.PI * 2;
        return {
          x: Math.cos(a) * 2.52,
          z: Math.sin(a) * 2.52,
          rotY: -a,
          major: i % 6 === 0,
        };
      }),
    [],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const activeIdx = MODULES.findIndex((m) => m.slug === activeSlug);
    const desiredAngle = activeIdx >= 0 ? -MODULES[activeIdx].angle + Math.PI / 2 : 0;

    if (orbitRef.current) {
      orbitRef.current.rotation.y = THREE.MathUtils.lerp(
        orbitRef.current.rotation.y,
        desiredAngle + (progressRef.current - 0.5) * 0.4,
        1 - Math.exp(-dt * 3.8),
      );
      orbitRef.current.rotation.x = 0.25 + (progressRef.current - 0.5) * 0.12;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.18;
      coreRef.current.position.y = 0.12 + Math.sin(t * 0.7) * 0.04;
    }

    if (innerGimbalRef.current) {
      innerGimbalRef.current.rotation.x = Math.sin(t * 0.36) * 0.48;
      innerGimbalRef.current.rotation.z = Math.cos(t * 0.28) * 0.32;
    }

    MODULES.forEach((mod, i) => {
      const grp = moduleRefs.current[i];
      if (!grp) return;
      const isSelected = mod.slug === activeSlug;
      const targetScale = isSelected ? 1.12 : 0.88;
      grp.scale.setScalar(
        THREE.MathUtils.lerp(grp.scale.x, targetScale, 1 - Math.exp(-dt * 5.0)),
      );
      grp.position.y =
        Math.sin(t * 0.75 + i * 2.1) * 0.05 + (isSelected ? 0.24 : 0.0);
    });
  });

  return (
    <>
      <StudioRig isMobile={isMobile} shadowY={-1.35} shadowScale={9.5} />

      <group ref={orbitRef} scale={0.9}>
        {/* Grounded machined circular plinth deck */}
        <mesh position={[0, -0.82, 0]} receiveShadow>
          <cylinderGeometry args={[2.72, 2.86, 0.14, 64]} />
          <primitive object={materials.recessedDeck} attach="material" />
        </mesh>

        {/* Chamfered outer satin orbital ring track */}
        <mesh position={[0, -0.74, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
          <torusGeometry args={[radius, 0.032, 16, 80]} />
          <primitive object={materials.anodizedAluminum} attach="material" />
        </mesh>

        {/* Precision machined bezel collar around plinth */}
        <mesh position={[0, -0.74, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.68, 0.022, 12, 80]} />
          <primitive object={materials.brushedTitanium} attach="material" />
        </mesh>

        {/* Subtle perimeter index ticks */}
        {tickTransforms.map((tick, i) => (
          <mesh
            key={i}
            position={[tick.x, -0.74, tick.z]}
            rotation={[0, tick.rotY, 0]}
            material={tick.major ? materials.satinChrome : materials.anodizedAluminum}
          >
            <boxGeometry args={[tick.major ? 0.14 : 0.06, 0.015, 0.02]} />
          </mesh>
        ))}

        {/* Central precision hardware artifact: dual gimbal rings + smoked glass + ceramic core */}
        <group ref={coreRef}>
          {/* Outer brushed titanium gimbal ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.brushedTitanium} castShadow>
            <torusGeometry args={[0.78, 0.065, 24, 64]} />
          </mesh>

          {/* Satin chrome pivot pins */}
          {[-0.78, 0.78].map((px) => (
            <mesh key={px} position={[px, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.satinChrome}>
              <cylinderGeometry args={[0.042, 0.042, 0.22, 16]} />
            </mesh>
          ))}

          {/* Inner rotating anodized gimbal ring */}
          <mesh ref={innerGimbalRef} material={materials.anodizedAluminum} castShadow>
            <torusGeometry args={[0.61, 0.045, 20, 64]} />
          </mesh>

          {/* Smoked glass optical lens shell */}
          <RoundedBox args={[0.62, 0.62, 0.62]} radius={0.14} smoothness={4}>
            <primitive object={materials.smokedGlass} attach="material" />
          </RoundedBox>

          {/* Matte carbon-ceramic machined core inside the glass shell */}
          <RoundedBox args={[0.34, 0.34, 0.34]} radius={0.07} smoothness={3} castShadow>
            <primitive object={materials.matteCeramic} attach="material" />
          </RoundedBox>

          {/* Top & bottom specular glint caps */}
          {[-0.36, 0.36].map((py) => (
            <mesh key={py} position={[0, py, 0]} material={materials.rimGlint}>
              <cylinderGeometry args={[0.055, 0.055, 0.02, 16]} />
            </mesh>
          ))}
        </group>

        {/* Three selectable precision artifact modules */}
        {MODULES.map((mod, idx) => {
          const x = Math.cos(mod.angle) * radius;
          const z = Math.sin(mod.angle) * radius;
          const active = mod.slug === activeSlug;

          return (
            <group
              key={mod.slug}
              ref={(el) => { moduleRefs.current[idx] = el; }}
              position={[x, 0, z]}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(mod.slug);
              }}
              onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
              onPointerOut={() => { document.body.style.cursor = 'auto'; }}
            >
              {/* Machined riser pedestal connecting module to plinth track */}
              <mesh position={[0, -0.58, 0]} material={materials.brushedTitanium} castShadow>
                <cylinderGeometry args={[0.18, 0.24, 0.32, 24]} />
              </mesh>
              <mesh position={[0, -0.42, 0]} material={active ? materials.rimGlint : materials.satinChrome}>
                <cylinderGeometry args={[0.16, 0.16, 0.022, 24]} />
              </mesh>

              {/* Module 1: AtumUI — Precision stacked RoundedBox layout blades */}
              {mod.slug === 'atum-ui' && (
                <group rotation={[0.1, 0.25, 0]}>
                  {[-0.24, 0.02, 0.28].map((offsetY, j) => (
                    <group key={j} position={[0, offsetY, 0]}>
                      <RoundedBox args={[0.98, 0.14, 0.98]} radius={0.05} smoothness={3} castShadow receiveShadow>
                        <primitive
                          object={j === 2 ? materials.smokedGlass : j === 1 ? materials.anodizedAluminum : materials.brushedTitanium}
                          attach="material"
                        />
                      </RoundedBox>
                      {/* Corner satin fasteners */}
                      {[
                        [-0.38, -0.38],
                        [0.38, -0.38],
                        [-0.38, 0.38],
                        [0.38, 0.38],
                      ].map(([fx, fz]) => (
                        <mesh key={`${fx}-${fz}`} position={[fx, 0.075, fz]} material={materials.satinChrome}>
                          <cylinderGeometry args={[0.025, 0.025, 0.02, 10]} />
                        </mesh>
                      ))}
                    </group>
                  ))}
                  {/* Recessed layout strip detail */}
                  <RoundedBox args={[0.56, 0.03, 0.14]} radius={0.012} smoothness={2} position={[-0.08, 0.36, 0]}>
                    <primitive object={active ? materials.satinChrome : materials.warmSilverAccent} attach="material" />
                  </RoundedBox>
                </group>
              )}

              {/* Module 2: Atum Icons — Beveled aluminum tray holding 9 polished RoundedBox tiles */}
              {mod.slug === 'atum-icons' && (
                <group rotation={[0, Math.PI / 4, 0]}>
                  <mesh geometry={iconBezelGeo} material={materials.brushedTitanium} castShadow receiveShadow />
                  <RoundedBox args={[0.94, 0.94, 0.04]} radius={0.03} smoothness={2} position={[0, 0, -0.02]}>
                    <primitive object={materials.matteCeramic} attach="material" />
                  </RoundedBox>
                  {[-0.29, 0, 0.29].map((gx) =>
                    [-0.29, 0, 0.29].map((gy, tileIdx) => (
                      <RoundedBox
                        key={`${gx}-${gy}`}
                        args={[0.23, 0.23, 0.09]}
                        radius={0.04}
                        smoothness={3}
                        position={[gx, gy, 0.03]}
                        castShadow
                      >
                        <primitive
                          object={
                            gx === 0 && gy === 0 && active
                              ? materials.rimGlint
                              : tileIdx % 2 === 0
                                ? materials.smokedGlass
                                : materials.anodizedAluminum
                          }
                          attach="material"
                        />
                      </RoundedBox>
                    )),
                  )}
                </group>
              )}

              {/* Module 3: atum-localization — Precision concentric machined globe dial */}
              {mod.slug === 'atum-localization' && (
                <group rotation={[0.18, 0.35, 0]}>
                  <mesh material={materials.brushedTitanium} castShadow>
                    <torusGeometry args={[0.5, 0.068, 22, 56]} />
                  </mesh>
                  <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.anodizedAluminum} castShadow>
                    <torusGeometry args={[0.5, 0.048, 18, 56]} />
                  </mesh>
                  <mesh rotation={[0, Math.PI / 2, 0]} material={materials.satinChrome}>
                    <torusGeometry args={[0.38, 0.024, 14, 48]} />
                  </mesh>
                  <mesh castShadow>
                    <sphereGeometry args={[0.28, 32, 32]} />
                    <primitive object={materials.smokedGlass} attach="material" />
                  </mesh>
                  <mesh>
                    <sphereGeometry args={[0.14, 24, 24]} />
                    <primitive object={active ? materials.satinChrome : materials.matteCeramic} attach="material" />
                  </mesh>
                  {/* Meridian pivot caps */}
                  {[-0.5, 0.5].map((my) => (
                    <mesh key={my} position={[0, my, 0]} material={active ? materials.rimGlint : materials.satinChrome}>
                      <sphereGeometry args={[0.042, 12, 12]} />
                    </mesh>
                  ))}
                </group>
              )}
            </group>
          );
        })}
      </group>
    </>
  );
}

export function EcosystemOrbitalFallback({ activeSlug }: { activeSlug: PackageSlug }) {
  return (
    <div className="flex h-full w-full items-center justify-center p-8">
      <div className="grid w-full max-w-sm grid-cols-3 gap-3">
        {(['atum-ui', 'atum-icons', 'atum-localization'] as PackageSlug[]).map((slug, idx) => (
          <div
            key={slug}
            className={`flex h-28 flex-col justify-between rounded-lg border p-3 ${
              activeSlug === slug
                ? 'border-white/30 bg-[#181D27] text-[#E6E8EE]'
                : 'border-white/[0.09] bg-[#101318] text-[#8B92A1]'
            }`}
          >
            <span className="font-mono text-[10px]">0{idx + 1}</span>
            <span className="font-mono text-[11px] leading-tight">{slug}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
