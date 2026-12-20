import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { getStudioMaterials } from './materials';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';

/**
 * Compact precision hardware artifact rendered above the hero lockup.
 * Lightweight (no EffectComposer/ContactShadows pass) so hero LCP stays sharp
 * while showcasing brushed titanium + smoked glass reflections immediately on load.
 */
export function HeroArtifactScene() {
  const { isMobile } = useDeviceCapabilities();
  const materials = useMemo(() => getStudioMaterials(isMobile), [isMobile]);

  const outerRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const targetX = state.pointer.y * 0.24;
    const targetY = state.pointer.x * 0.36;

    if (outerRef.current) {
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        0.28 + targetX,
        1 - Math.exp(-dt * 4),
      );
      outerRef.current.rotation.y = THREE.MathUtils.lerp(
        outerRef.current.rotation.y,
        t * 0.16 + targetY,
        1 - Math.exp(-dt * 4),
      );
      outerRef.current.position.y = Math.sin(t * 0.85) * 0.05;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = t * 0.22;
      ringRef.current.rotation.z = Math.sin(t * 0.4) * 0.35;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.28;
    }
  });

  return (
    <>
      <color attach="background" args={['#090A0D']} />
      <ambientLight intensity={0.28} color="#dce2ec" />
      <directionalLight position={[4, 6, 4]} intensity={2.0} color="#f5f7fb" />
      <directionalLight position={[-4, 1, -3]} intensity={1.1} color="#e6e1d9" />

      <Environment resolution={256} frames={1} environmentIntensity={1.0}>
        <Lightformer
          form="rect"
          intensity={3.8}
          color="#f4f7fc"
          position={[0, 6, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#eae4da"
          position={[-6, 1.5, -1]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 2, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.6}
          color="#dbe2ee"
          position={[0, 1, -6]}
          scale={5}
        />
      </Environment>

      <group ref={outerRef} scale={1.1}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.brushedTitanium}>
          <torusGeometry args={[1.05, 0.085, 24, 64]} />
        </mesh>
        <mesh ref={ringRef} material={materials.anodizedAluminum}>
          <torusGeometry args={[0.82, 0.052, 20, 64]} />
        </mesh>
        <group ref={innerRef}>
          <RoundedBox args={[0.78, 0.78, 0.78]} radius={0.18} smoothness={4}>
            <primitive object={materials.smokedGlass} attach="material" />
          </RoundedBox>
          <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.09} smoothness={3}>
            <primitive object={materials.matteCeramic} attach="material" />
          </RoundedBox>
        </group>
        {[-1.05, 1.05].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.satinChrome}>
            <cylinderGeometry args={[0.045, 0.045, 0.24, 16]} />
          </mesh>
        ))}
      </group>
    </>
  );
}
