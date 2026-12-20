import * as THREE from 'three';

/**
 * Deterministic PRNG so procedural textures are identical across renders.
 */
function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function createBrushedMetalTextures(): {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const rand = mulberry32(1337);

  rCtx.fillStyle = '#4a4a4a';
  rCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Horizontal directional brushed streaks
  for (let y = 0; y < size; y++) {
    const streak = 0.72 + rand() * 0.56;
    const rVal = Math.min(255, Math.max(24, Math.round(74 * streak)));
    const bVal = Math.min(255, Math.max(40, Math.round(128 * streak)));
    rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
    rCtx.fillRect(0, y, size, 1);
    bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
    bCtx.fillRect(0, y, size, 1);
  }

  // Fine broken micro-scratches
  for (let i = 0; i < 160; i++) {
    const x = Math.floor(rand() * size);
    const y = Math.floor(rand() * size);
    const w = 18 + Math.floor(rand() * 90);
    const shade = 52 + Math.floor(rand() * 96);
    rCtx.fillStyle = `rgba(${shade},${shade},${shade},0.35)`;
    rCtx.fillRect(x, y, w, 1);
    const bShade = 100 + Math.floor(rand() * 75);
    bCtx.fillStyle = `rgba(${bShade},${bShade},${bShade},0.4)`;
    bCtx.fillRect(x, y, w, 1);
  }

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);
  roughnessMap.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);
  bumpMap.anisotropy = 4;

  return { roughnessMap, bumpMap };
}

function createMicroNoiseTextures(): {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const rand = mulberry32(4099);

  for (let i = 0; i < img.data.length; i += 4) {
    const v = 148 + Math.floor((rand() - 0.5) * 62);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);

  const bumpMap = new THREE.CanvasTexture(canvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 3);

  const roughnessMap = bumpMap.clone();
  roughnessMap.needsUpdate = true;

  return { roughnessMap, bumpMap };
}

export interface StudioMaterialSet {
  brushedTitanium: THREE.MeshStandardMaterial;
  anodizedAluminum: THREE.MeshStandardMaterial;
  satinChrome: THREE.MeshStandardMaterial;
  smokedGlass: THREE.MeshPhysicalMaterial;
  matteCeramic: THREE.MeshStandardMaterial;
  recessedDeck: THREE.MeshStandardMaterial;
  rimGlint: THREE.MeshStandardMaterial;
  warmSilverAccent: THREE.MeshStandardMaterial;
  dispose: () => void;
}

let cachedDesktop: StudioMaterialSet | null = null;
let cachedMobile: StudioMaterialSet | null = null;

/**
 * Lazily creates and caches a shared monochrome studio PBR material library
 * so textures and materials are reused across every 3D scene on the site.
 */
export function getStudioMaterials(isMobile = false): StudioMaterialSet {
  if (isMobile && cachedMobile) return cachedMobile;
  if (!isMobile && cachedDesktop) return cachedDesktop;

  const brushed = createBrushedMetalTextures();
  const noise = createMicroNoiseTextures();

  // Primary precision machined titanium housing
  const brushedTitanium = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#2c323d'),
    metalness: 0.9,
    roughness: 0.28,
    roughnessMap: brushed.roughnessMap,
    bumpMap: brushed.bumpMap,
    bumpScale: 0.008,
    envMapIntensity: 1.25,
  });

  // Lighter anodized aluminum trim & inner frames
  const anodizedAluminum = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#667082'),
    metalness: 0.92,
    roughness: 0.24,
    roughnessMap: brushed.roughnessMap,
    bumpMap: brushed.bumpMap,
    bumpScale: 0.005,
    envMapIntensity: 1.35,
  });

  // Machined satin chrome fasteners, collars & rails
  const satinChrome = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#cfd5e0'),
    metalness: 0.96,
    roughness: 0.16,
    envMapIntensity: 1.5,
  });

  // Frosted dark glass / smoked acrylic
  const smokedGlass = isMobile
    ? new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#1d2430'),
        metalness: 0.18,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        transparent: true,
        opacity: 0.62,
        envMapIntensity: 1.4,
      })
    : new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#1b2230'),
        transmission: 0.85,
        thickness: 0.5,
        ior: 1.5,
        roughness: 0.12,
        metalness: 0.04,
        attenuationColor: new THREE.Color('#141923'),
        attenuationDistance: 1.35,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        specularIntensity: 1.0,
        specularColor: new THREE.Color('#e6ecf5'),
        envMapIntensity: 1.35,
      });

  // Matte carbon / ceramic core with subtle micro-grain
  const matteCeramic = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#181c24'),
    metalness: 0.1,
    roughness: 0.78,
    roughnessMap: noise.roughnessMap,
    bumpMap: noise.bumpMap,
    bumpScale: 0.012,
    envMapIntensity: 0.65,
  });

  // Quiet dark slate plinth surface
  const recessedDeck = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#11141a'),
    metalness: 0.35,
    roughness: 0.68,
    roughnessMap: noise.roughnessMap,
    bumpMap: noise.bumpMap,
    bumpScale: 0.006,
    envMapIntensity: 0.55,
  });

  // Subtle un-tonemapped specular glint pips (catches restrained bloom >= 1.0)
  const rimGlint = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ffffff'),
    emissive: new THREE.Color('#eef2f8'),
    emissiveIntensity: 1.45,
    roughness: 0.12,
    metalness: 0.5,
    toneMapped: false,
  });

  // Warm-silver micro accent (still strictly monochrome studio palette)
  const warmSilverAccent = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#a7afbd'),
    metalness: 0.88,
    roughness: 0.3,
    roughnessMap: brushed.roughnessMap,
    envMapIntensity: 1.2,
  });

  const set: StudioMaterialSet = {
    brushedTitanium,
    anodizedAluminum,
    satinChrome,
    smokedGlass,
    matteCeramic,
    recessedDeck,
    rimGlint,
    warmSilverAccent,
    dispose: () => {
      brushed.roughnessMap.dispose();
      brushed.bumpMap.dispose();
      noise.roughnessMap.dispose();
      noise.bumpMap.dispose();
      brushedTitanium.dispose();
      anodizedAluminum.dispose();
      satinChrome.dispose();
      smokedGlass.dispose();
      matteCeramic.dispose();
      recessedDeck.dispose();
      rimGlint.dispose();
      warmSilverAccent.dispose();
    },
  };

  if (isMobile) {
    cachedMobile = set;
  } else {
    cachedDesktop = set;
  }

  return set;
}

/**
 * Helper to create a beveled rounded rectangular frame (bezel with recessed inner cutout)
 * using Three.js ExtrudeGeometry for precision chamfered hardware housings.
 */
export function createBeveledFrameGeometry(
  outerW: number,
  outerH: number,
  innerW: number,
  innerH: number,
  depth: number,
  outerRadius = 0.16,
  innerRadius = 0.08,
  bevelSize = 0.025,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  roundedRectPath(shape, outerW, outerH, outerRadius);

  const hole = new THREE.Path();
  roundedRectPath(hole, innerW, innerH, innerRadius);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 3,
    curveSegments: 12,
  });
  geo.center();
  return geo;
}

function roundedRectPath(target: THREE.Shape | THREE.Path, w: number, h: number, r: number) {
  const hw = w / 2;
  const hh = h / 2;
  const radius = Math.min(r, hw * 0.45, hh * 0.45);
  target.moveTo(-hw + radius, -hh);
  target.lineTo(hw - radius, -hh);
  target.quadraticCurveTo(hw, -hh, hw, -hh + radius);
  target.lineTo(hw, hh - radius);
  target.quadraticCurveTo(hw, hh, hw - radius, hh);
  target.lineTo(-hw + radius, hh);
  target.quadraticCurveTo(-hw, hh, -hw, hh - radius);
  target.lineTo(-hw, -hh + radius);
  target.quadraticCurveTo(-hw, -hh, -hw + radius, -hh);
}
