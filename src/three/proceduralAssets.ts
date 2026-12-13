import * as THREE from 'three';

let cachedSoftwareGl: boolean | null = null;

/**
 * Detects software WebGL renderers (SwiftShader, llvmpipe, WARP) from the GPU renderer string.
 * Frees the temporary probe context immediately.
 */
export function detectSoftwareGl(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

export interface ProceduralMarbleTextures {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates a high-resolution dark obsidian marble albedo + roughness texture pair with subtle champagne gold veins.
 */
export function createObsidianMarbleTextures(maxAnisotropy: number): ProceduralMarbleTextures {
  const size = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#0a0a0d');
  grad.addColorStop(0.5, '#111116');
  grad.addColorStop(1, '#08080b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(212, 175, 110, 0.08)';
  ctx.lineWidth = 1.5;
  const step = size / 4;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * step, 0);
    ctx.lineTo(i * step, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i * step);
    ctx.lineTo(size, i * step);
    ctx.stroke();
  }

  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let v = 0; v < 18; v++) {
    ctx.beginPath();
    let x = rand() * size;
    let y = rand() * size;
    ctx.moveTo(x, y);
    const isGoldVein = v % 3 === 0;
    ctx.strokeStyle = isGoldVein
      ? `rgba(212, 175, 110, ${0.07 + rand() * 0.1})`
      : `rgba(180, 178, 190, ${0.03 + rand() * 0.05})`;
    ctx.lineWidth = isGoldVein ? 0.8 + rand() * 1.1 : 1.2 + rand() * 2.2;

    for (let s = 0; s < 14; s++) {
      x += (rand() - 0.35) * 65;
      y += (rand() - 0.35) * 65;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d')!;
  rctx.fillStyle = '#2d2d2d';
  rctx.fillRect(0, 0, size, size);

  rctx.strokeStyle = '#686868';
  rctx.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    rctx.beginPath();
    rctx.moveTo(i * step, 0);
    rctx.lineTo(i * step, size);
    rctx.stroke();
    rctx.beginPath();
    rctx.moveTo(0, i * step);
    rctx.lineTo(size, i * step);
    rctx.stroke();
  }

  for (let n = 0; n < 40; n++) {
    rctx.fillStyle = `rgba(95, 95, 95, ${0.04 + rand() * 0.08})`;
    rctx.beginPath();
    rctx.arc(rand() * size, rand() * size, 16 + rand() * 52, 0, Math.PI * 2);
    rctx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(8, 34);
  map.anisotropy = Math.min(8, maxAnisotropy);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(8, 34);
  roughnessMap.anisotropy = Math.min(8, maxAnisotropy);

  return {
    map,
    roughnessMap,
    dispose: () => {
      map.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Generates a soft warm radial sprite texture for floating champagne-gold embers.
 */
export function createGoldDustTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255, 245, 214, 1)');
  g.addColorStop(0.28, 'rgba(224, 185, 114, 0.85)');
  g.addColorStop(0.65, 'rgba(176, 134, 62, 0.25)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates an extruded beveled architectural arch geometry (bottom-center grounded at y = 0).
 */
export function createArchGeometry(
  outerRadius: number,
  innerRadius: number,
  legHeight: number,
  depth: number,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-outerRadius, 0);
  shape.lineTo(-outerRadius, legHeight);
  shape.absarc(0, legHeight, outerRadius, Math.PI, 0, true);
  shape.lineTo(outerRadius, 0);
  shape.lineTo(innerRadius, 0);
  shape.lineTo(innerRadius, legHeight);
  shape.absarc(0, legHeight, innerRadius, 0, Math.PI, false);
  shape.lineTo(-innerRadius, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.055,
    bevelThickness: 0.055,
    curveSegments: 36,
  });

  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a classical sculpted luxury column using LatheGeometry (bottom-center grounded at y = 0).
 */
export function createSculptedColumnGeometry(height = 7.4, radius = 0.28): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(radius * 1.55, 0),
    new THREE.Vector2(radius * 1.55, 0.28),
    new THREE.Vector2(radius * 1.32, 0.42),
    new THREE.Vector2(radius * 1.15, 0.58),
    new THREE.Vector2(radius * 1.0, 0.72),
    new THREE.Vector2(radius * 0.92, height * 0.5),
    new THREE.Vector2(radius * 0.86, height - 0.75),
    new THREE.Vector2(radius * 1.1, height - 0.55),
    new THREE.Vector2(radius * 1.45, height - 0.28),
    new THREE.Vector2(radius * 1.52, height),
    new THREE.Vector2(0.01, height),
  ];

  const geo = new THREE.LatheGeometry(pts, 28);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a sculpted pedestal table base using LatheGeometry (bottom-center grounded at y = 0).
 */
export function createBanquetPedestalGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(0.55, 0),
    new THREE.Vector2(0.52, 0.08),
    new THREE.Vector2(0.24, 0.18),
    new THREE.Vector2(0.14, 0.45),
    new THREE.Vector2(0.16, 0.75),
    new THREE.Vector2(0.32, 0.9),
    new THREE.Vector2(0.95, 0.95),
    new THREE.Vector2(0.95, 1.02),
    new THREE.Vector2(0.01, 1.02),
  ];
  const geo = new THREE.LatheGeometry(pts, 24);
  geo.computeVertexNormals();
  return geo;
}
