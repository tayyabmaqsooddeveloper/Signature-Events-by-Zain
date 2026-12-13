import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export type StageTheme = 'wedding' | 'gala' | 'soiree';

interface ThemePalette {
  keyLight: string;
  rimLight: string;
  accentGlow: string;
  goldTint: string;
  fogColor: string;
}

const THEME_PALETTES: Record<StageTheme, ThemePalette> = {
  wedding: {
    keyLight: '#ffe4b5',
    rimLight: '#9db4d8',
    accentGlow: '#f6d285',
    goldTint: '#e2bd74',
    fogColor: '#070709',
  },
  gala: {
    keyLight: '#ffd98e',
    rimLight: '#6b9be8',
    accentGlow: '#8bb8ff',
    goldTint: '#d8b467',
    fogColor: '#06070b',
  },
  soiree: {
    keyLight: '#ffcfb0',
    rimLight: '#c4839e',
    accentGlow: '#f3a683',
    goldTint: '#dca477',
    fogColor: '#080608',
  },
};

const _targetCam = new THREE.Vector3();
const _targetLook = new THREE.Vector3(0, 2.8, -4);

function createRadialEmberTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 244, 214, 1)');
    grad.addColorStop(0.35, 'rgba(229, 189, 114, 0.72)');
    grad.addColorStop(1, 'rgba(212, 175, 110, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function GoldenEmbers({ count = 140 }: { count?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const spriteTex = useMemo(() => createRadialEmberTexture(), []);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    let seed = 4242;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 22;
      arr[i * 3 + 1] = 0.5 + rand() * 10;
      arr[i * 3 + 2] = 6 - rand() * 24;
    }
    return arr;
  }, [count]);

  useEffect(() => () => spriteTex.dispose(), [spriteTex]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.025;
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.22;
  });

  return (
    <group ref={groupRef}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={spriteTex}
          color="#f6d893"
          size={0.24}
          sizeAttenuation
          transparent
          opacity={0.72}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

function ChandelierAstrolabe({
  goldMat,
  glowMat,
  crystalMat,
}: {
  goldMat: THREE.MeshStandardMaterial;
  glowMat: THREE.MeshStandardMaterial;
  crystalMat: THREE.MeshStandardMaterial;
}) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const chandelierRef = useRef<THREE.Group>(null);

  const dropPositions = useMemo(() => {
    const pts: Array<[number, number, number, number]> = [];
    const tiers = [
      { radius: 2.35, count: 14, y: -0.45, scale: 1.0 },
      { radius: 1.55, count: 10, y: -0.9, scale: 0.85 },
      { radius: 0.8, count: 6, y: -1.35, scale: 0.72 },
    ];
    for (const tier of tiers) {
      for (let i = 0; i < tier.count; i++) {
        const angle = (i / tier.count) * Math.PI * 2;
        pts.push([
          Math.cos(angle) * tier.radius,
          tier.y,
          Math.sin(angle) * tier.radius,
          tier.scale,
        ]);
      }
    }
    return pts;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (chandelierRef.current) {
      chandelierRef.current.rotation.y = t * 0.12;
      chandelierRef.current.position.y = 6.3 + Math.sin(t * 0.7) * 0.08;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.08;
      outerRingRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.35) * 0.08;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.14;
    }
  });

  return (
    <group ref={chandelierRef} position={[0, 6.3, -4.2]}>
      {/* Central illuminated crown */}
      <mesh material={goldMat}>
        <torusGeometry args={[2.5, 0.055, 12, 56]} />
      </mesh>
      <mesh position={[0, -0.45, 0]} material={goldMat}>
        <torusGeometry args={[1.65, 0.045, 12, 48]} />
      </mesh>
      <mesh position={[0, -0.95, 0]} material={glowMat}>
        <torusGeometry args={[0.85, 0.035, 10, 36]} />
      </mesh>

      {/* Astrolabe kinetic rings */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 2, 0, 0]} material={goldMat}>
        <torusGeometry args={[3.35, 0.025, 10, 64]} />
      </mesh>
      <mesh ref={innerRingRef} rotation={[Math.PI / 3, 0.3, 0]} material={glowMat}>
        <torusGeometry args={[2.95, 0.018, 8, 56]} />
      </mesh>

      {/* Crystal drops */}
      {dropPositions.map(([x, y, z, s], idx) => (
        <mesh key={idx} position={[x, y, z]} scale={[s, s * 1.9, s]} material={crystalMat}>
          <octahedronGeometry args={[0.14, 0]} />
        </mesh>
      ))}
    </group>
  );
}

function RoyalProsceniumStage({
  goldMat,
  obsidianMat,
  glowMat,
}: {
  goldMat: THREE.MeshStandardMaterial;
  obsidianMat: THREE.MeshStandardMaterial;
  glowMat: THREE.MeshStandardMaterial;
}) {
  const columnPositions = useMemo(
    () => [
      [-6.8, -2.5],
      [6.8, -2.5],
      [-5.6, -6.5],
      [5.6, -6.5],
      [-4.6, -10.5],
      [4.6, -10.5],
    ],
    [],
  );

  return (
    <group>
      {/* Reflective Obsidian Ballroom Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]} material={obsidianMat}>
        <planeGeometry args={[42, 42]} />
      </mesh>

      {/* Ceremonial Champagne-Gold Aisle Runner */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.5]} material={goldMat}>
        <planeGeometry args={[2.3, 18]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0.5]} material={obsidianMat}>
        <planeGeometry args={[1.95, 17.6]} />
      </mesh>

      {/* Stepped Ceremonial Dais */}
      <mesh position={[0, 0.22, -6.2]} material={obsidianMat}>
        <cylinderGeometry args={[4.8, 5.1, 0.44, 48]} />
      </mesh>
      <mesh position={[0, 0.44, -6.2]} material={goldMat}>
        <torusGeometry args={[4.82, 0.045, 10, 64]} />
      </mesh>
      <mesh position={[0, 0.56, -6.2]} material={obsidianMat}>
        <cylinderGeometry args={[3.4, 3.6, 0.28, 40]} />
      </mesh>
      <mesh position={[0, 0.7, -6.2]} material={glowMat}>
        <torusGeometry args={[3.42, 0.03, 10, 48]} />
      </mesh>

      {/* Three Nested Monumental Proscenium Arches */}
      {[
        { z: -3.2, radius: 5.8, tube: 0.14 },
        { z: -6.0, radius: 4.9, tube: 0.12 },
        { z: -8.8, radius: 4.0, tube: 0.1 },
      ].map((arch, idx) => (
        <group key={idx} position={[0, 0.4, arch.z]}>
          <mesh material={goldMat}>
            <torusGeometry args={[arch.radius, arch.tube, 14, 64, Math.PI]} />
          </mesh>
          <mesh material={glowMat}>
            <torusGeometry args={[arch.radius - 0.22, 0.028, 8, 64, Math.PI]} />
          </mesh>
        </group>
      ))}

      {/* Flanking Fluted Architectural Columns */}
      {columnPositions.map(([x, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh position={[0, 3.6, 0]} material={obsidianMat}>
            <cylinderGeometry args={[0.26, 0.34, 7.2, 16]} />
          </mesh>
          <mesh position={[0, 0.25, 0]} material={goldMat}>
            <cylinderGeometry args={[0.42, 0.48, 0.5, 16]} />
          </mesh>
          <mesh position={[0, 7.2, 0]} material={goldMat}>
            <cylinderGeometry args={[0.45, 0.34, 0.42, 16]} />
          </mesh>
          <mesh position={[0, 3.6, 0]} material={glowMat}>
            <torusGeometry args={[0.31, 0.02, 8, 24]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function FastLuxuryStage({
  mode,
  theme,
}: {
  mode: 'stage' | 'ambient';
  theme: StageTheme;
}) {
  const { camera, scene, size } = useThree();
  const palette = THEME_PALETTES[theme];
  const pointerRef = useRef({ x: 0, y: 0, sx: 0, sy: 0 });
  const isPortrait = size.width < size.height;

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = isPortrait ? 62 : 46;
      if (camera.fov !== targetFov) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
    }
  }, [camera, isPortrait]);

  useEffect(() => {
    scene.background = new THREE.Color(palette.fogColor);
    scene.fog = new THREE.FogExp2(palette.fogColor, mode === 'stage' ? 0.032 : 0.045);
  }, [scene, palette.fogColor, mode]);

  const materials = useMemo(() => {
    const goldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.goldTint),
      metalness: 0.9,
      roughness: 0.22,
    });
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#101015'),
      metalness: 0.28,
      roughness: 0.24,
    });
    const glowMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ffefc9'),
      emissive: new THREE.Color(palette.accentGlow),
      emissiveIntensity: 1.65,
      roughness: 0.2,
    });
    const crystalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#fff5dc'),
      emissive: new THREE.Color(palette.accentGlow),
      emissiveIntensity: 0.85,
      metalness: 0.35,
      roughness: 0.1,
      transparent: true,
      opacity: 0.9,
    });
    return { goldMat, obsidianMat, glowMat, crystalMat };
  }, [palette.accentGlow, palette.goldTint]);

  useEffect(() => {
    return () => {
      materials.goldMat.dispose();
      materials.obsidianMat.dispose();
      materials.glowMat.dispose();
      materials.crystalMat.dispose();
    };
  }, [materials]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = pointerRef.current;
    p.sx = THREE.MathUtils.damp(p.sx, p.x, 4.5, dt);
    p.sy = THREE.MathUtils.damp(p.sy, p.y, 4.5, dt);

    const t = state.clock.elapsedTime;
    if (mode === 'stage') {
      const baseZ = isPortrait ? 13.8 : 10.2;
      const baseY = isPortrait ? 3.55 : 3.15;
      _targetCam.set(
        p.sx * (isPortrait ? 0.45 : 0.95) + Math.sin(t * 0.28) * (isPortrait ? 0.55 : 0.35),
        baseY + p.sy * 0.38,
        baseZ + Math.cos(t * 0.2) * 0.28,
      );
      _targetLook.set(0, isPortrait ? 3.2 : 2.9, -4.5);
    } else {
      _targetCam.set(p.sx * 0.5, 4.8 + p.sy * 0.3, isPortrait ? 14.2 : 11.5);
      _targetLook.set(0, 5.2, -4.2);
    }

    camera.position.lerp(_targetCam, 0.08);
    camera.lookAt(_targetLook);
  });

  return (
    <>
      <hemisphereLight args={[palette.rimLight, '#1a140b', 0.85]} />
      <directionalLight position={[10, 14, 12]} intensity={2.2} color={palette.keyLight} />
      <directionalLight position={[-10, 8, -8]} intensity={1.1} color={palette.rimLight} />
      <pointLight position={[0, 6.2, -3.5]} color={palette.accentGlow} intensity={36} distance={28} decay={1.7} />

      <ChandelierAstrolabe
        goldMat={materials.goldMat}
        glowMat={materials.glowMat}
        crystalMat={materials.crystalMat}
      />

      {mode === 'stage' && (
        <RoyalProsceniumStage
          goldMat={materials.goldMat}
          obsidianMat={materials.obsidianMat}
          glowMat={materials.glowMat}
        />
      )}

      <GoldenEmbers count={mode === 'stage' ? 140 : 75} />
    </>
  );
}
