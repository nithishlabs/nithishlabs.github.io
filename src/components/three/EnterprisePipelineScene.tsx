import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { StudioRig } from './StudioRig';
import { createBeveledFrameGeometry, getStudioMaterials } from './materials';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';

interface EnterprisePipelineSceneProps {
  progressRef: React.MutableRefObject<number>;
}

const SHEET_COUNT = 4;
const RAIL_Z = 0.86;
const RAIL_Y = -0.34;

/**
 * Generates a crisp procedural document sheet texture (margins, header rule,
 * structured text blocks, mini table, and faint optical scanline markers).
 */
function createDocumentSheetTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Soft studio-matte paper base (kept below bloom threshold)
  ctx.fillStyle = '#c8cdd6';
  ctx.fillRect(0, 0, w, h);

  // Subtle paper fiber grain
  for (let y = 0; y < h; y += 2) {
    const shade = y % 4 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(18,22,30,0.03)';
    ctx.fillStyle = shade;
    ctx.fillRect(0, y, w, 1);
  }

  // Crisp page margin border
  ctx.strokeStyle = 'rgba(28, 34, 46, 0.24)';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  // Top dark header strip & document title block
  ctx.fillStyle = '#202632';
  ctx.fillRect(58, 64, 152, 18);
  ctx.fillStyle = '#525b6d';
  ctx.fillRect(58, 92, 98, 9);

  // Document ref badge (top right)
  ctx.strokeStyle = '#3d4554';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(w - 152, 64, 94, 34);
  ctx.fillStyle = '#2d3442';
  ctx.fillRect(w - 140, 77, 70, 8);

  // Divider rule
  ctx.fillStyle = 'rgba(28, 34, 46, 0.35)';
  ctx.fillRect(58, 126, w - 116, 2);

  // Body text lines
  const lines = [
    { y: 152, w: 380, a: 0.72 },
    { y: 174, w: 344, a: 0.56 },
    { y: 196, w: 368, a: 0.56 },
    { y: 218, w: 290, a: 0.48 },
    { y: 256, w: 386, a: 0.68 },
    { y: 278, w: 320, a: 0.5 },
    { y: 300, w: 356, a: 0.5 },
  ];
  for (const l of lines) {
    ctx.fillStyle = `rgba(32, 38, 50, ${l.a})`;
    ctx.fillRect(58, l.y, l.w, 8);
  }

  // Mini structured data table block (relatable DMS / ETL record)
  ctx.strokeStyle = 'rgba(32, 38, 50, 0.42)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(58, 342, w - 116, 154);

  ctx.fillStyle = 'rgba(32, 38, 50, 0.16)';
  ctx.fillRect(58, 342, w - 116, 30);

  for (let row = 1; row < 5; row++) {
    const ry = 342 + row * 30;
    ctx.beginPath();
    ctx.moveTo(58, ry);
    ctx.lineTo(w - 58, ry);
    ctx.strokeStyle = 'rgba(32, 38, 50, 0.22)';
    ctx.stroke();

    ctx.fillStyle = 'rgba(32, 38, 50, 0.5)';
    ctx.fillRect(72, ry - 18, 92, 6);
    ctx.fillStyle = 'rgba(32, 38, 50, 0.36)';
    ctx.fillRect(204, ry - 18, 128, 6);
    ctx.fillRect(366, ry - 18, 64, 6);
  }

  // Vertical column ticks inside table
  [188, 348].forEach((cx) => {
    ctx.beginPath();
    ctx.moveTo(cx, 342);
    ctx.lineTo(cx, 496);
    ctx.strokeStyle = 'rgba(32, 38, 50, 0.22)';
    ctx.stroke();
  });

  // Lower scanline alignment ticks
  ctx.fillStyle = 'rgba(20, 26, 38, 0.45)';
  ctx.fillRect(58, 534, 140, 6);
  ctx.fillRect(58, 550, 210, 6);

  // Corner optical crop marks
  const mark = 16;
  ctx.strokeStyle = 'rgba(24, 30, 42, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w - 110, 526);
  ctx.lineTo(w - 58, 526);
  ctx.lineTo(w - 58, 526 + mark);
  ctx.moveTo(w - 110, 566);
  ctx.lineTo(w - 58, 566);
  ctx.lineTo(w - 58, 566 - mark);
  ctx.stroke();

  // Horizontal subtle optical scanlines across sheet
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  for (let sy = 140; sy < 520; sy += 28) {
    ctx.fillRect(42, sy, w - 84, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Generates a subtle laser-etched metal faceplate texture for the
 * Oracle-to-SAP ETL transfer cartridge.
 */
function createCartridgePlateTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 320;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#181c24';
  ctx.fillRect(0, 0, w, h);

  // Fine brushed aluminum sheen lines
  for (let y = 0; y < h; y++) {
    const a = (y % 3 === 0 ? 0.03 : 0.012);
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    ctx.fillRect(0, y, w, 1);
  }

  ctx.strokeStyle = 'rgba(230,232,238,0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  // Engraved typography (hardware plate, not floating UI)
  ctx.fillStyle = 'rgba(230,232,238,0.72)';
  ctx.font = '600 28px monospace';
  ctx.fillText('XPERT ETL', 44, 78);

  ctx.fillStyle = 'rgba(139,146,161,0.78)';
  ctx.font = '500 20px monospace';
  ctx.fillText('ORACLE  →  SAP', 44, 122);

  // Subtle recessed slot ticks
  ctx.fillStyle = 'rgba(230,232,238,0.22)';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(44 + i * 38, 178, 22, 6);
  }

  ctx.fillStyle = 'rgba(139,146,161,0.45)';
  ctx.font = '500 15px monospace';
  ctx.fillText('S4/HANA SYNC BUS · 01', 44, 248);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Evaluates a single sheet's pose along the 4 physical stages:
 *   [0.00..0.24] Input Tray (angled stack on left)
 *   [0.24..0.50] Optical Inspection Bar (flat feed under scanner gantry)
 *   [0.50..0.76] Smoked-Glass Viewing Platen (centered beneath glass bezel)
 *   [0.76..1.00] Oracle-to-SAP ETL Transfer Cartridge (docking into slot)
 */
function sampleSheetPose(
  u: number,
  stackIndex: number,
  outPos: THREE.Vector3,
  outRot: THREE.Euler,
  outScale: THREE.Vector3,
) {
  const clamped = THREE.MathUtils.clamp(u, 0, 1);

  if (clamped < 0.24) {
    const k = clamped / 0.24;
    const ease = THREE.MathUtils.smoothstep(k, 0, 1);
    const startX = -2.28 + stackIndex * 0.015;
    const startY = -0.02 + stackIndex * 0.032;
    outPos.set(
      THREE.MathUtils.lerp(startX, -1.62, ease),
      THREE.MathUtils.lerp(startY, -0.14, ease),
      (stackIndex - 1.5) * 0.015 * (1 - ease),
    );
    outRot.set(0, 0, THREE.MathUtils.lerp(0.26, 0.04, ease));
    outScale.set(1, 1, 1);
  } else if (clamped < 0.5) {
    const k = (clamped - 0.24) / 0.26;
    const ease = THREE.MathUtils.smoothstep(k, 0, 1);
    outPos.set(
      THREE.MathUtils.lerp(-1.62, -0.58, ease),
      THREE.MathUtils.lerp(-0.14, -0.12, ease) + Math.sin(k * Math.PI) * 0.02,
      0,
    );
    outRot.set(0, 0, THREE.MathUtils.lerp(0.04, 0, ease));
    outScale.set(1, 1, 1);
  } else if (clamped < 0.76) {
    const k = (clamped - 0.5) / 0.26;
    const ease = THREE.MathUtils.smoothstep(k, 0, 1);
    outPos.set(
      THREE.MathUtils.lerp(-0.58, 0.48, ease),
      THREE.MathUtils.lerp(-0.12, -0.06, ease) + Math.sin(k * Math.PI) * 0.04,
      0,
    );
    outRot.set(0, 0, 0);
    outScale.set(1.03, 1, 1.03);
  } else {
    const k = (clamped - 0.76) / 0.24;
    const ease = THREE.MathUtils.smoothstep(k, 0, 1);
    outPos.set(
      THREE.MathUtils.lerp(0.48, 2.24, ease),
      THREE.MathUtils.lerp(-0.06, -0.02, ease),
      0,
    );
    outRot.set(0, 0, THREE.MathUtils.lerp(0, 0.02, ease));
    const tuck = k > 0.62 ? THREE.MathUtils.lerp(1.0, 0.68, (k - 0.62) / 0.38) : 1.0;
    outScale.set(tuck, 1, THREE.MathUtils.lerp(1.03, 0.9, ease));
  }
}

export function EnterprisePipelineScene({ progressRef }: EnterprisePipelineSceneProps) {
  const { isMobile } = useDeviceCapabilities();
  const materials = useMemo(() => getStudioMaterials(isMobile), [isMobile]);

  const sheetTexture = useMemo(() => createDocumentSheetTexture(), []);
  const plateTexture = useMemo(() => createCartridgePlateTexture(), []);

  const sheetMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: sheetTexture,
        roughness: 0.86,
        metalness: 0.04,
        envMapIntensity: 0.55,
      }),
    [sheetTexture],
  );

  const plateMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: plateTexture,
        roughness: 0.46,
        metalness: 0.65,
        envMapIntensity: 1.05,
      }),
    [plateTexture],
  );

  const scanBarMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#eef2f8'),
        emissive: new THREE.Color('#dce6f5'),
        emissiveIntensity: 1.28,
        roughness: 0.15,
        metalness: 0.2,
        toneMapped: false,
      }),
    [],
  );

  // Machined beveled platen bezel (horizontal viewing frame lying over the rail)
  const viewerBezelGeo = useMemo(
    () => createBeveledFrameGeometry(1.78, 1.56, 1.44, 1.24, 0.055, 0.12, 0.06, 0.018),
    [],
  );

  // Machined rail & hardware geometries
  const railGeo = useMemo(() => new THREE.CylinderGeometry(0.036, 0.036, 6.1, 20), []);
  const pillarGeo = useMemo(() => new THREE.CylinderGeometry(0.042, 0.048, 0.82, 18), []);
  const footGeo = useMemo(() => new THREE.CylinderGeometry(0.11, 0.13, 0.14, 18), []);
  const boltGeo = useMemo(() => new THREE.CylinderGeometry(0.028, 0.028, 0.032, 12), []);
  const sheetGeo = useMemo(() => new THREE.BoxGeometry(0.92, 0.014, 1.16), []);

  useEffect(() => {
    return () => {
      sheetTexture.dispose();
      plateTexture.dispose();
      sheetMaterial.dispose();
      plateMaterial.dispose();
      scanBarMaterial.dispose();
      viewerBezelGeo.dispose();
      railGeo.dispose();
      pillarGeo.dispose();
      footGeo.dispose();
      boltGeo.dispose();
      sheetGeo.dispose();
    };
  }, [
    sheetTexture,
    plateTexture,
    sheetMaterial,
    plateMaterial,
    scanBarMaterial,
    viewerBezelGeo,
    railGeo,
    pillarGeo,
    footGeo,
    boltGeo,
    sheetGeo,
  ]);

  const rigRef = useRef<THREE.Group>(null);
  const scanBeamRef = useRef<THREE.Mesh>(null);
  const sheetsRef = useRef<THREE.InstancedMesh>(null);
  const smoothProgress = useRef(0.42);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpRot = useMemo(() => new THREE.Euler(), []);
  const tmpScale = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    smoothProgress.current = THREE.MathUtils.lerp(
      smoothProgress.current,
      progressRef.current,
      1 - Math.exp(-dt * 4.5),
    );
    const p = smoothProgress.current;
    const t = state.clock.elapsedTime;

    // Gentle idle breathing without overpowering drag orbit
    if (rigRef.current) {
      rigRef.current.position.y = Math.sin(t * 0.5) * 0.025;
    }

    // Subtle optical scanline intensity pulse while documents pass beneath the bar
    if (scanBeamRef.current) {
      const scanActive = Math.sin(p * Math.PI);
      scanBarMaterial.emissiveIntensity = 0.85 + scanActive * 0.65 + Math.sin(t * 3.2) * 0.08;
      scanBeamRef.current.position.x = Math.sin(t * 1.4) * 0.025;
    }

    // Update 4 instanced document sheets scrubbed cleanly from tray -> bar -> viewer -> ETL cartridge
    if (sheetsRef.current) {
      for (let i = 0; i < SHEET_COUNT; i++) {
        // Stagger sheets cleanly along scroll progress (0..1)
        const staggered = THREE.MathUtils.clamp(p * 1.32 - i * 0.14, 0, 1);
        sampleSheetPose(staggered, SHEET_COUNT - 1 - i, tmpPos, tmpRot, tmpScale);
        dummy.position.copy(tmpPos);
        dummy.rotation.copy(tmpRot);
        dummy.scale.copy(tmpScale);
        dummy.updateMatrix();
        sheetsRef.current.setMatrixAt(i, dummy.matrix);
      }
      sheetsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <StudioRig isMobile={isMobile} shadowY={-0.78} shadowScale={10.5} />

      {/* Gentle damped drag-to-orbit; zoom disabled so page scroll always scrubs */}
      <OrbitControls
        makeDefault
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minPolarAngle={Math.PI * 0.18}
        maxPolarAngle={Math.PI * 0.47}
        minAzimuthAngle={-0.82}
        maxAzimuthAngle={0.82}
      />

      <group ref={rigRef} position={[0, 0.04, 0]} scale={0.94}>
        {/* ── Machined Base Chassis Plinth ─────────────────────────── */}
        <RoundedBox
          args={[6.35, 0.24, 2.24]}
          radius={0.06}
          smoothness={3}
          position={[0, -0.58, 0]}
          receiveShadow
          castShadow
        >
          <primitive object={materials.brushedTitanium} attach="material" />
        </RoundedBox>

        {/* Recessed dark matte inner feed channel */}
        <RoundedBox
          args={[5.68, 0.06, 1.54]}
          radius={0.02}
          smoothness={2}
          position={[-0.08, -0.44, 0]}
          receiveShadow
        >
          <primitive object={materials.recessedDeck} attach="material" />
        </RoundedBox>

        {/* 4 Machined chassis support feet */}
        {[
          [-2.65, -0.73, -0.82],
          [2.65, -0.73, -0.82],
          [-2.65, -0.73, 0.82],
          [2.65, -0.73, 0.82],
        ].map(([fx, fy, fz]) => (
          <mesh
            key={`${fx}-${fz}`}
            geometry={footGeo}
            material={materials.matteCeramic}
            position={[fx, fy, fz]}
            castShadow
            receiveShadow
          />
        ))}

        {/* ── Dual Satin-Chrome Guide Rails ────────────────────────── */}
        {[-RAIL_Z, RAIL_Z].map((rz) => (
          <group key={rz}>
            <mesh
              geometry={railGeo}
              material={materials.satinChrome}
              position={[0, RAIL_Y, rz]}
              rotation={[0, 0, Math.PI / 2]}
              castShadow
            />
            {[-3.02, 3.02].map((ex) => (
              <RoundedBox
                key={ex}
                args={[0.2, 0.24, 0.24]}
                radius={0.035}
                smoothness={2}
                position={[ex, RAIL_Y, rz]}
                castShadow
              >
                <primitive object={materials.anodizedAluminum} attach="material" />
              </RoundedBox>
            ))}
          </group>
        ))}

        {/* ── Station 1 (Left): Angled Input Document Tray ─────────── */}
        <group position={[-2.24, -0.18, 0]} rotation={[0, 0, 0.24]}>
          <RoundedBox args={[1.18, 0.055, 1.38]} radius={0.02} smoothness={2} castShadow receiveShadow>
            <primitive object={materials.anodizedAluminum} attach="material" />
          </RoundedBox>
          {/* Side alignment guides */}
          {[-0.66, 0.66].map((gz) => (
            <RoundedBox
              key={gz}
              args={[1.08, 0.14, 0.05]}
              radius={0.015}
              smoothness={2}
              position={[0, 0.08, gz]}
              castShadow
            >
              <primitive object={materials.brushedTitanium} attach="material" />
            </RoundedBox>
          ))}
          {/* Back stop lip */}
          <RoundedBox args={[0.06, 0.18, 1.36]} radius={0.015} smoothness={2} position={[-0.56, 0.1, 0]}>
            <primitive object={materials.satinChrome} attach="material" />
          </RoundedBox>
        </group>

        {/* ── Station 2 (Center-Left): Optical Inspection Bar Gantry ─ */}
        <group position={[-0.68, 0, 0]}>
          {/* Twin vertical satin-chrome gantry pillars */}
          {[-RAIL_Z, RAIL_Z].map((pz) => (
            <group key={pz}>
              <mesh
                geometry={pillarGeo}
                material={materials.satinChrome}
                position={[0, 0.06, pz]}
                castShadow
              />
              <RoundedBox
                args={[0.24, 0.12, 0.24]}
                radius={0.025}
                smoothness={2}
                position={[0, -0.32, pz]}
              >
                <primitive object={materials.brushedTitanium} attach="material" />
              </RoundedBox>
            </group>
          ))}

          {/* Overhead machined optical scanner bridge */}
          <RoundedBox
            args={[0.42, 0.22, 2.02]}
            radius={0.04}
            smoothness={3}
            position={[0, 0.46, 0]}
            castShadow
            receiveShadow
          >
            <primitive object={materials.brushedTitanium} attach="material" />
          </RoundedBox>

          {/* Upper anodized cap trim */}
          <RoundedBox args={[0.26, 0.05, 1.66]} radius={0.018} smoothness={2} position={[0, 0.59, 0]}>
            <primitive object={materials.anodizedAluminum} attach="material" />
          </RoundedBox>

          {/* Optical glint indicator pip */}
          <mesh position={[0.14, 0.56, 0.72]} material={materials.rimGlint}>
            <sphereGeometry args={[0.026, 12, 12]} />
          </mesh>

          {/* Underside cool-white optical scan bar */}
          <mesh ref={scanBeamRef} position={[0, 0.34, 0]} material={scanBarMaterial}>
            <boxGeometry args={[0.055, 0.022, 1.38]} />
          </mesh>

          {/* Faint translucent optical scan curtain spanning the feed width */}
          <mesh position={[0, 0.1, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[1.38, 0.46]} />
            <meshBasicMaterial color="#dfe8f7" transparent opacity={0.09} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </group>

        {/* ── Station 3 (Center): Smoked-Glass Viewing Platen ──────── */}
        <group position={[0.46, 0.06, 0]}>
          {/* 4 support standoffs raising platen slightly over passing sheets */}
          {[
            [-0.78, -0.22, -0.66],
            [0.78, -0.22, -0.66],
            [-0.78, -0.22, 0.66],
            [0.78, -0.22, 0.66],
          ].map(([sx, sy, sz]) => (
            <RoundedBox
              key={`${sx}-${sz}`}
              args={[0.12, 0.38, 0.12]}
              radius={0.02}
              smoothness={2}
              position={[sx, sy, sz]}
              castShadow
            >
              <primitive object={materials.anodizedAluminum} attach="material" />
            </RoundedBox>
          ))}

          {/* Beveled machined aluminum bezel laid horizontally */}
          <mesh
            geometry={viewerBezelGeo}
            material={materials.brushedTitanium}
            rotation={[-Math.PI / 2, 0, 0]}
            castShadow
            receiveShadow
          />

          {/* Smoked-glass viewing platen catching studio Lightformer reflections */}
          <RoundedBox
            args={[1.46, 0.032, 1.26]}
            radius={0.012}
            smoothness={2}
            position={[0, 0.016, 0]}
          >
            <primitive object={materials.smokedGlass} attach="material" />
          </RoundedBox>

          {/* Corner satin-chrome fastener bolts */}
          {[
            [-0.8, 0.048, -0.69],
            [0.8, 0.048, -0.69],
            [-0.8, 0.048, 0.69],
            [0.8, 0.048, 0.69],
          ].map(([bx, by, bz]) => (
            <mesh key={`${bx}-${bz}`} geometry={boltGeo} material={materials.satinChrome} position={[bx, by, bz]} />
          ))}
        </group>

        {/* ── Station 4 (Right): Oracle-to-SAP ETL Transfer Cartridge ─ */}
        <group position={[2.28, 0.02, 0]}>
          {/* Main machined cartridge chassis */}
          <RoundedBox
            args={[1.36, 0.96, 1.82]}
            radius={0.06}
            smoothness={3}
            castShadow
            receiveShadow
          >
            <primitive object={materials.brushedTitanium} attach="material" />
          </RoundedBox>

          {/* Recessed front intake slot collar facing the guide rail */}
          <RoundedBox
            args={[0.14, 0.24, 1.38]}
            radius={0.025}
            smoothness={2}
            position={[-0.68, -0.04, 0]}
            castShadow
          >
            <primitive object={materials.anodizedAluminum} attach="material" />
          </RoundedBox>
          <mesh position={[-0.74, -0.04, 0]} material={materials.recessedDeck}>
            <boxGeometry args={[0.04, 0.1, 1.22]} />
          </mesh>

          {/* Top machined cartridge bay ridge (Oracle → SAP dual module seam) */}
          <RoundedBox
            args={[0.98, 0.08, 1.54]}
            radius={0.02}
            smoothness={2}
            position={[0.04, 0.5, 0]}
            castShadow
          >
            <primitive object={materials.anodizedAluminum} attach="material" />
          </RoundedBox>

          {/* Etched metallic faceplate on viewer-facing +Z side */}
          <mesh position={[0.02, 0.02, 0.92]} material={plateMaterial}>
            <planeGeometry args={[1.08, 0.68]} />
          </mesh>

          {/* Subtle satin-chrome latch handle */}
          <RoundedBox
            args={[0.08, 0.56, 0.14]}
            radius={0.025}
            smoothness={2}
            position={[0.68, 0.04, 0]}
            castShadow
          >
            <primitive object={materials.satinChrome} attach="material" />
          </RoundedBox>

          {/* Two cool-white optical status pips (source / target transfer bus) */}
          <mesh position={[-0.36, 0.32, 0.92]} material={materials.rimGlint}>
            <sphereGeometry args={[0.024, 12, 12]} />
          </mesh>
          <mesh position={[0.36, 0.32, 0.92]} material={materials.satinChrome}>
            <sphereGeometry args={[0.024, 12, 12]} />
          </mesh>
        </group>

        {/* ── 4 Instanced Document Sheets (Single Draw Call) ───────── */}
        <instancedMesh
          ref={sheetsRef}
          args={[sheetGeo, sheetMaterial, SHEET_COUNT]}
          castShadow
          receiveShadow
        />
      </group>
    </>
  );
}

export function EnterprisePipelineFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="grid w-full max-w-lg grid-cols-4 items-center gap-2.5">
        {[
          { step: '01', name: 'Input Tray' },
          { step: '02', name: 'Scan Bar' },
          { step: '03', name: 'Viewer' },
          { step: '04', name: 'XPERT ETL' },
        ].map((stage) => (
          <div
            key={stage.step}
            className="flex aspect-[3/4] flex-col justify-between rounded-lg border border-white/[0.12] bg-[#101318]/90 p-3 shadow-xl"
          >
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#5F6675]">
              {stage.step}
            </span>
            <div className="space-y-1.5">
              <div className="h-1 w-full rounded bg-white/[0.12]" />
              <div className="h-1 w-2/3 rounded bg-white/[0.08]" />
            </div>
            <span className="font-mono text-[10px] text-[#E6E8EE]">{stage.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
