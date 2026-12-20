import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';

interface StudioRigProps {
  isMobile?: boolean;
  shadowY?: number;
  shadowScale?: number;
  enablePost?: boolean;
}

/**
 * Shared monochrome studio lighting & post-processing rig:
 * - Procedural <Environment> with cool-white overhead strip, warm-silver rim, subtle dark bounce
 * - Crisp shadowed key directional light + cool-silver back rim light
 * - Soft <ContactShadows> grounding floating rigs
 * - Restrained <Bloom mipmapBlur luminanceThreshold={1.0} intensity={0.25} /> + faint <Vignette>
 */
export function StudioRig({
  isMobile = false,
  shadowY = -1.65,
  shadowScale = 10,
  enablePost = true,
}: StudioRigProps) {
  return (
    <>
      <color attach="background" args={['#090A0D']} />
      <fog attach="fog" args={['#090A0D', 9.5, 21]} />

      {/* Low ambient fill so obsidian crevices keep physical depth */}
      <ambientLight intensity={0.22} color="#d9dfe8" />

      {/* Soft overhead directional key light with crisp shadows */}
      <directionalLight
        position={[4.5, 7.5, 5.5]}
        intensity={2.1}
        color="#f4f6fa"
        castShadow={!isMobile}
        shadow-mapSize={isMobile ? [512, 512] : [1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />

      {/* Subtle warm-silver rim light separating silhouettes from #090A0D */}
      <directionalLight
        position={[-5.5, 2.8, -4.5]}
        intensity={1.15}
        color="#e6e1d9"
      />

      {/* Quiet cool side bounce */}
      <directionalLight
        position={[5, -2.5, -3]}
        intensity={0.45}
        color="#b8c4d6"
      />

      {/* Procedural monochrome studio HDR environment (rendered once, 0 downloads) */}
      <Environment resolution={256} frames={1} environmentIntensity={0.95}>
        {/* Primary cool-white overhead softbox strip */}
        <Lightformer
          form="rect"
          intensity={3.6}
          color="#f2f6fc"
          position={[0, 7, 1.5]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[14, 2.4, 1]}
        />
        {/* Secondary angled overhead fill strip */}
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#dce3ee"
          position={[5.5, 4.5, 4]}
          rotation={[Math.PI / 3, -Math.PI / 4, 0]}
          scale={[6, 2, 1]}
        />
        {/* Soft warm-silver left rim strip */}
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#ebe6dc"
          position={[-7, 1.8, -1.5]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 2.6, 1]}
        />
        {/* Crisp rear edge ring reflection */}
        <Lightformer
          form="ring"
          intensity={1.45}
          color="#e2e7f0"
          position={[0, 1.5, -8]}
          rotation={[0, 0, 0]}
          scale={7}
        />
        {/* Right subtle specular kicker */}
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#cfd7e6"
          position={[7.5, 0.5, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[5, 1.8, 1]}
        />
        {/* Dark subtle bottom bounce for realistic lower metallic roll-off */}
        <Lightformer
          form="rect"
          intensity={0.35}
          color="#2a313d"
          position={[0, -5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[18, 18, 1]}
        />
      </Environment>

      {/* Soft grounded contact shadows beneath floating assemblies */}
      <ContactShadows
        position={[0, shadowY, 0]}
        opacity={0.58}
        scale={shadowScale}
        blur={2.4}
        far={5.5}
        resolution={isMobile ? 256 : 512}
        color="#020305"
      />

      {/* Restrained post-processing: only sharp specular glints bloom + gentle vignette */}
      {enablePost && !isMobile ? (
        <EffectComposer multisampling={4}>
          <Bloom
            mipmapBlur
            luminanceThreshold={1.0}
            intensity={0.25}
            radius={0.45}
          />
          <Vignette eskil={false} offset={0.22} darkness={0.48} />
        </EffectComposer>
      ) : null}
    </>
  );
}
