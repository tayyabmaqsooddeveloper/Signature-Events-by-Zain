import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { PORTFOLIO_ITEMS } from '../data/brandData';
import {
  createArchGeometry,
  createBanquetPedestalGeometry,
  createGoldDustTexture,
  createObsidianMarbleTextures,
  createSculptedColumnGeometry,
} from './proceduralAssets';
import { scrollState } from './scrollState';

// Reusable module-scope math objects (zero GC inside useFrame)
const _camPos = new THREE.Vector3();
const _lookPos = new THREE.Vector3();
const _dummy = new THREE.Object3D();

interface SharedMaterials {
  goldPolished: THREE.MeshPhysicalMaterial;
  goldAntique: THREE.MeshStandardMaterial;
  obsidianGloss: THREE.MeshStandardMaterial;
  obsidianMatte: THREE.MeshStandardMaterial;
  crystal: THREE.MeshPhysicalMaterial;
  warmGlow: THREE.MeshStandardMaterial;
  ivoryFloral: THREE.MeshStandardMaterial;
  dispose: () => void;
}

function useSharedMaterials(isSoftwareGl: boolean): SharedMaterials {
  return useMemo(() => {
    const goldPolished = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ddb974'),
      metalness: 0.94,
      roughness: 0.17,
      clearcoat: 0.35,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.35,
    });

    const goldAntique = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#a68344'),
      metalness: 0.88,
      roughness: 0.36,
      envMapIntensity: 1.05,
    });

    const obsidianGloss = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#101015'),
      metalness: 0.22,
      roughness: 0.14,
      envMapIntensity: 1.1,
    });

    const obsidianMatte = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#16161c'),
      metalness: 0.12,
      roughness: 0.62,
      envMapIntensity: 0.65,
    });

    const crystal = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#fff4d8'),
      metalness: 0.1,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.65 : 0.95,
      ior: 1.85,
      thickness: 0.4,
      emissive: new THREE.Color('#f7d58b'),
      emissiveIntensity: 0.45,
      depthWrite: false,
    });

    const warmGlow = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ffebc2'),
      emissive: new THREE.Color('#f3c76e'),
      emissiveIntensity: 1.9,
      roughness: 0.2,
      metalness: 0.1,
    });

    const ivoryFloral = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#f0eae0'),
      roughness: 0.78,
      metalness: 0.02,
      emissive: new THREE.Color('#3b2f1c'),
      emissiveIntensity: 0.12,
    });

    return {
      goldPolished,
      goldAntique,
      obsidianGloss,
      obsidianMatte,
      crystal,
      warmGlow,
      ivoryFloral,
      dispose: () => {
        goldPolished.dispose();
        goldAntique.dispose();
        obsidianGloss.dispose();
        obsidianMatte.dispose();
        crystal.dispose();
        warmGlow.dispose();
        ivoryFloral.dispose();
      },
    };
  }, [isSoftwareGl]);
}

/**
 * Sets up RoomEnvironment IBL, fog, background, and RectAreaLight studio softbox.
 */
function StudioEnvironmentRig({ isSoftwareGl }: { isSoftwareGl: boolean }) {
  const { gl, scene } = useThree();
  const rectLightRef = useRef<THREE.RectAreaLight | null>(null);

  useEffect(() => {
    scene.background = new THREE.Color('#070709');
    scene.fog = new THREE.FogExp2('#070709', 0.0155);

    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    let rectLight: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      rectLight = new THREE.RectAreaLight('#ffe8be', 3.4, 14, 3.2);
      rectLight.position.set(0, 9.2, -2);
      rectLight.lookAt(0, 1.5, -5);
      scene.add(rectLight);
      rectLightRef.current = rectLight;
    }

    return () => {
      scene.environment = null;
      envRT.dispose();
      if (rectLight) {
        scene.remove(rectLight);
        rectLight.dispose();
      }
    };
  }, [gl, scene, isSoftwareGl]);

  return null;
}

/**
 * Reflective Obsidian Marble Ballroom Floor with inlaid champagne gold ceremonial aisle runner.
 */
function GrandBallroomFloor({ materials }: { materials: SharedMaterials }) {
  const { gl } = useThree();
  const marble = useMemo(
    () => createObsidianMarbleTextures(gl.capabilities.getMaxAnisotropy()),
    [gl],
  );

  useEffect(() => () => marble.dispose(), [marble]);

  return (
    <group position={[0, 0, -76]}>
      {/* Main reflective dark obsidian floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[52, 210]} />
        <meshStandardMaterial
          map={marble.map}
          roughnessMap={marble.roughnessMap}
          roughness={0.34}
          metalness={0.28}
          envMapIntensity={0.95}
        />
      </mesh>

      {/* Center ceremonial aisle gold trim inlays (offset +0.025 Y to prevent Z-fighting) */}
      <mesh position={[-2.4, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.075, 195]} />
        <meshStandardMaterial
          color="#d4af6e"
          metalness={0.95}
          roughness={0.2}
          emissive="#70511c"
          emissiveIntensity={0.35}
          polygonOffset
          polygonOffsetFactor={-1}
          polygonOffsetUnits={-1}
        />
      </mesh>
      <mesh position={[2.4, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.075, 195]} />
        <meshStandardMaterial
          color="#d4af6e"
          metalness={0.95}
          roughness={0.2}
          emissive="#70511c"
          emissiveIntensity={0.35}
          polygonOffset
          polygonOffsetFactor={-1}
          polygonOffsetUnits={-1}
        />
      </mesh>

      {/* Reflective obsidian central catwalk */}
      <mesh position={[0, 0.018, 0]} rotation={[-Math.PI / 2, 0, 0]} material={materials.obsidianGloss}>
        <planeGeometry args={[4.6, 195]} />
      </mesh>
    </group>
  );
}

/**
 * ACT 0: Grand Royal Wedding Stage + Multi-Tiered Crystal Chandelier (Composite 3-12 part THREE.Group).
 */
function HeroRoyalStage({ materials }: { materials: SharedMaterials }) {
  const haloRef = useRef<THREE.Mesh>(null);
  const chandelierRef = useRef<THREE.Group>(null);
  const crystalInstRef = useRef<THREE.InstancedMesh>(null);

  const geometries = useMemo(() => {
    const outerArch = createArchGeometry(5.8, 5.15, 3.8, 0.48);
    const midArch = createArchGeometry(4.45, 4.02, 3.3, 0.34);
    const innerArch = createArchGeometry(3.25, 2.95, 2.8, 0.24);
    const column = createSculptedColumnGeometry(7.2, 0.27);
    const crystalPrism = new THREE.OctahedronGeometry(0.085, 0);
    return {
      outerArch,
      midArch,
      innerArch,
      column,
      crystalPrism,
      dispose: () => {
        outerArch.dispose();
        midArch.dispose();
        innerArch.dispose();
        column.dispose();
        crystalPrism.dispose();
      },
    };
  }, []);

  useEffect(() => () => geometries.dispose(), [geometries]);

  // Populate 144 chandelier crystal prisms in 3 descending rings
  const crystalCount = 144;
  useEffect(() => {
    const inst = crystalInstRef.current;
    if (!inst) return;
    const tiers = [
      { radius: 2.35, y: 0, count: 60, drop: 0.55 },
      { radius: 1.55, y: -0.75, count: 48, drop: 0.45 },
      { radius: 0.82, y: -1.4, count: 36, drop: 0.35 },
    ];
    let idx = 0;
    for (const tier of tiers) {
      for (let i = 0; i < tier.count; i++) {
        const angle = (i / tier.count) * Math.PI * 2;
        const x = Math.cos(angle) * tier.radius;
        const z = Math.sin(angle) * tier.radius;
        const staggerY = tier.y - (i % 3) * (tier.drop * 0.45);
        _dummy.position.set(x, staggerY, z);
        _dummy.rotation.set(0, angle, 0);
        _dummy.scale.set(0.75, 2.3 + (i % 3) * 0.45, 0.75);
        _dummy.updateMatrix();
        inst.setMatrixAt(idx++, _dummy.matrix);
      }
    }
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    if (haloRef.current && !scrollState.reducedMotion) {
      haloRef.current.rotation.z += dt * 0.08;
    }
    if (chandelierRef.current && !scrollState.reducedMotion) {
      chandelierRef.current.rotation.y = Math.sin(t * 0.22) * 0.14;
    }
  });

  return (
    <group position={[0, 0, -5.5]}>
      {/* 3-Tier Stepped Ceremonial Obsidian Marble Stage Dais */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.14, 0]} material={materials.obsidianGloss} receiveShadow castShadow>
          <cylinderGeometry args={[6.4, 6.6, 0.28, 48]} />
        </mesh>
        <mesh position={[0, 0.285, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.goldPolished}>
          <torusGeometry args={[6.4, 0.032, 12, 64]} />
        </mesh>

        <mesh position={[0, 0.4, -0.35]} material={materials.obsidianMatte} receiveShadow castShadow>
          <cylinderGeometry args={[5.1, 5.3, 0.24, 48]} />
        </mesh>
        <mesh position={[0, 0.525, -0.35]} rotation={[Math.PI / 2, 0, 0]} material={materials.goldPolished}>
          <torusGeometry args={[5.1, 0.028, 12, 64]} />
        </mesh>

        <mesh position={[0, 0.64, -0.7]} material={materials.obsidianGloss} receiveShadow>
          <cylinderGeometry args={[3.7, 3.85, 0.24, 48]} />
        </mesh>
        <mesh position={[0, 0.765, -0.7]} rotation={[Math.PI / 2, 0, 0]} material={materials.warmGlow}>
          <torusGeometry args={[3.7, 0.024, 10, 64]} />
        </mesh>
      </group>

      {/* Concentric Beveled Champagne-Gold Proscenium Arches */}
      <mesh
        geometry={geometries.outerArch}
        material={materials.goldPolished}
        position={[0, 0.26, -0.5]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={geometries.midArch}
        material={materials.goldAntique}
        position={[0, 0.5, -1.65]}
        castShadow
      />
      <mesh
        geometry={geometries.innerArch}
        material={materials.goldPolished}
        position={[0, 0.74, -2.75]}
      />

      {/* Glowing Architectural Halo Crest Behind Stage */}
      <mesh ref={haloRef} position={[0, 4.3, -3.35]} material={materials.goldPolished}>
        <torusGeometry args={[2.35, 0.045, 16, 64]} />
      </mesh>
      <mesh position={[0, 4.3, -3.42]} material={materials.warmGlow}>
        <torusGeometry args={[2.1, 0.018, 12, 64]} />
      </mesh>

      {/* Four Classical Sculpted Columns Flanking the Grand Stage */}
      {([-7.3, -5.9, 5.9, 7.3] as const).map((x, idx) => (
        <group key={x} position={[x, 0, idx === 0 || idx === 3 ? 1.8 : -0.2]}>
          <mesh geometry={geometries.column} material={materials.obsidianMatte} castShadow receiveShadow />
          <mesh position={[0, 0.34, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.goldPolished}>
            <torusGeometry args={[0.38, 0.035, 10, 28]} />
          </mesh>
          <mesh position={[0, 6.85, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.goldPolished}>
            <torusGeometry args={[0.38, 0.038, 10, 28]} />
          </mesh>
          {/* Warm architectural floor uplight emitter */}
          <mesh position={[0, 0.04, 0.55]} material={materials.warmGlow}>
            <cylinderGeometry args={[0.14, 0.18, 0.06, 16]} />
          </mesh>
        </group>
      ))}

      {/* Grand Suspended Multi-Tier Crystal & Champagne Gold Chandelier */}
      <group ref={chandelierRef} position={[0, 8.2, 2.3]}>
        {/* Brass suspension rod */}
        <mesh position={[0, 1.8, 0]} material={materials.goldAntique}>
          <cylinderGeometry args={[0.035, 0.035, 3.6, 12]} />
        </mesh>
        {/* Three concentric brushed gold chandelier rings */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.15, 0]} material={materials.goldPolished}>
          <torusGeometry args={[2.35, 0.055, 14, 64]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.6, 0]} material={materials.goldPolished}>
          <torusGeometry args={[1.55, 0.045, 14, 48]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.25, 0]} material={materials.goldPolished}>
          <torusGeometry args={[0.82, 0.038, 12, 40]} />
        </mesh>
        {/* Warm luminous chandelier core */}
        <mesh position={[0, -0.65, 0]} material={materials.warmGlow}>
          <sphereGeometry args={[0.24, 16, 16]} />
        </mesh>
        {/* Instanced crystal prisms */}
        <instancedMesh
          ref={crystalInstRef}
          args={[geometries.crystalPrism, materials.crystal, crystalCount]}
          frustumCulled={false}
        />
      </group>
    </group>
  );
}

/**
 * ACT 1: Atrium of Gilded Ribs — 7 architectural portal frames & kinetic rings the camera travels through.
 */
function AtriumColonnade({ materials }: { materials: SharedMaterials }) {
  const ringsRef = useRef<THREE.Group>(null);
  const archGeo = useMemo(() => createArchGeometry(5.1, 4.78, 3.5, 0.22), []);
  useEffect(() => () => archGeo.dispose(), [archGeo]);

  useFrame((state, delta) => {
    if (!ringsRef.current || scrollState.reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const p = scrollState.progress;
    ringsRef.current.children.forEach((child, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      child.rotation.z += dt * 0.14 * dir;
      child.rotation.y = Math.sin(state.clock.elapsedTime * 0.35 + i) * 0.18 + p * Math.PI * 1.2 * dir;
    });
  });

  const portalZ = [-15, -19.5, -24, -28.5, -33];

  return (
    <group>
      {portalZ.map((z, idx) => (
        <group key={z} position={[0, 0, z]}>
          <mesh
            geometry={archGeo}
            material={idx % 2 === 0 ? materials.goldPolished : materials.goldAntique}
            castShadow={false}
          />
          {/* Base plinth markers */}
          <mesh position={[-4.95, 0.18, 0]} material={materials.obsidianMatte}>
            <boxGeometry args={[0.72, 0.36, 0.72]} />
          </mesh>
          <mesh position={[4.95, 0.18, 0]} material={materials.obsidianMatte}>
            <boxGeometry args={[0.72, 0.36, 0.72]} />
          </mesh>
        </group>
      ))}

      {/* Kinetic floating brushed gold halo rings along the atrium */}
      <group ref={ringsRef} position={[0, 4.4, -24]}>
        <mesh position={[0, 0, 3.2]} material={materials.goldPolished}>
          <torusGeometry args={[3.4, 0.032, 12, 64]} />
        </mesh>
        <mesh position={[0, 0, 0]} material={materials.goldAntique}>
          <torusGeometry args={[2.75, 0.026, 12, 56]} />
        </mesh>
        <mesh position={[0, 0, -3.2]} material={materials.goldPolished}>
          <torusGeometry args={[3.15, 0.032, 12, 64]} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * ACT 2: Services Orbital Pavilion — Sculpted light totems and orbital gold ellipses framing the Services showcase.
 */
function ServicesPavilion({ materials }: { materials: SharedMaterials }) {
  const orbitRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!orbitRef.current || scrollState.reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    orbitRef.current.rotation.y += dt * 0.16;
    orbitRef.current.rotation.x = Math.sin(scrollState.progress * Math.PI * 2) * 0.12;
  });

  const totems = [
    [-7.2, -41],
    [7.2, -41],
    [-8.0, -48],
    [8.0, -48],
    [-7.2, -55],
    [7.2, -55],
  ] as const;

  return (
    <group>
      {totems.map(([x, z]) => (
        <group key={`${x}-${z}`} position={[x, 0, z]}>
          {/* Composite 4-part architectural light totem */}
          <mesh position={[0, 0.2, 0]} material={materials.obsidianGloss}>
            <boxGeometry args={[0.9, 0.4, 0.9]} />
          </mesh>
          <mesh position={[0, 2.7, 0]} material={materials.obsidianMatte}>
            <boxGeometry args={[0.56, 4.6, 0.56]} />
          </mesh>
          <mesh position={[0, 2.7, 0.29]} material={materials.warmGlow}>
            <boxGeometry args={[0.055, 4.2, 0.02]} />
          </mesh>
          <mesh position={[0, 5.15, 0]} material={materials.goldPolished}>
            <boxGeometry args={[0.7, 0.26, 0.7]} />
          </mesh>
        </group>
      ))}

      {/* Floating orbital gold sculpture above the services salon */}
      <group ref={orbitRef} position={[0, 5.4, -48]}>
        <mesh rotation={[Math.PI / 3, 0, 0]} material={materials.goldPolished}>
          <torusGeometry args={[4.4, 0.036, 14, 72]} />
        </mesh>
        <mesh rotation={[-Math.PI / 3, Math.PI / 4, 0]} material={materials.goldAntique}>
          <torusGeometry args={[3.5, 0.028, 14, 64]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.warmGlow}>
          <torusGeometry args={[2.2, 0.018, 12, 48]} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * ACT 3: Grand Reception Venue Showcase — Composite banquet tables, glowing candle votives & suspended floral halo.
 */
function VenueReceptionHall({ materials }: { materials: SharedMaterials }) {
  const floralHaloRef = useRef<THREE.Group>(null);
  const pedestalGeo = useMemo(() => createBanquetPedestalGeometry(), []);
  const blossomGeo = useMemo(() => new THREE.DodecahedronGeometry(0.19, 1), []);
  const blossomInstRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => () => {
    pedestalGeo.dispose();
    blossomGeo.dispose();
  }, [pedestalGeo, blossomGeo]);

  const blossomCount = 96;
  useEffect(() => {
    const inst = blossomInstRef.current;
    if (!inst) return;
    let seed = 9183;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < blossomCount; i++) {
      const angle = (i / blossomCount) * Math.PI * 2;
      const r = 3.25 + (rand() - 0.5) * 0.65;
      const y = (rand() - 0.5) * 0.45;
      _dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      _dummy.rotation.set(rand() * Math.PI, rand() * Math.PI, 0);
      const s = 0.72 + rand() * 0.65;
      _dummy.scale.set(s, s * 0.85, s);
      _dummy.updateMatrix();
      inst.setMatrixAt(i, _dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
  }, []);

  useFrame((_, delta) => {
    if (floralHaloRef.current && !scrollState.reducedMotion) {
      floralHaloRef.current.rotation.y += Math.min(delta, 0.05) * 0.1;
    }
  });

  const tables = [
    [-4.8, -66],
    [4.8, -66],
    [-5.2, -73],
    [5.2, -73],
    [-4.8, -80],
    [4.8, -80],
  ] as const;

  return (
    <group>
      {/* Suspended Circular Floral & Gold Chandelier Halo */}
      <group ref={floralHaloRef} position={[0, 6.2, -73]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.goldPolished}>
          <torusGeometry args={[3.35, 0.07, 14, 64]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.28, 0]} material={materials.warmGlow}>
          <torusGeometry args={[2.9, 0.02, 10, 64]} />
        </mesh>
        <instancedMesh
          ref={blossomInstRef}
          args={[blossomGeo, materials.ivoryFloral, blossomCount]}
          frustumCulled={false}
        />
      </group>

      {/* Six Composite Banquet Tables with Gold Candelabras */}
      {tables.map(([x, z]) => (
        <group key={`${x}-${z}`} position={[x, 0, z]}>
          <mesh geometry={pedestalGeo} material={materials.obsidianGloss} />
          {/* Gold table rim */}
          <mesh position={[0, 1.02, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.goldPolished}>
            <torusGeometry args={[0.95, 0.022, 10, 32]} />
          </mesh>
          {/* Brass centerpiece stem */}
          <mesh position={[0, 1.42, 0]} material={materials.goldPolished}>
            <cylinderGeometry args={[0.028, 0.055, 0.8, 12]} />
          </mesh>
          {/* Warm glowing candle votive */}
          <mesh position={[0, 1.88, 0]} material={materials.warmGlow}>
            <cylinderGeometry args={[0.065, 0.065, 0.16, 12]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * ACT 4: 3D Floating Cinema Portfolio Gallery — 6 real beveled gold frames displaying our generated photographs in 3D space.
 */
function PortfolioGallery3D({ materials }: { materials: SharedMaterials }) {
  const { gl } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const texturesRef = useRef<THREE.Texture[]>([]);

  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const maxAniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    const loaded = PORTFOLIO_ITEMS.map((item) => {
      const tex = loader.load(item.image);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      return tex;
    });
    texturesRef.current = loaded;
    return loaded;
  }, [gl]);

  useEffect(() => {
    return () => {
      texturesRef.current.forEach((t) => t.dispose());
    };
  }, []);

  const frameLayout = useMemo(
    () => [
      { pos: [-4.6, 3.1, -90], rotY: 0.38 },
      { pos: [4.6, 3.6, -95], rotY: -0.38 },
      { pos: [-4.9, 2.9, -100.5], rotY: 0.34 },
      { pos: [4.8, 3.5, -106], rotY: -0.34 },
      { pos: [-4.4, 3.2, -111.5], rotY: 0.32 },
      { pos: [4.5, 3.0, -116.5], rotY: -0.32 },
    ],
    [],
  );

  useFrame((state) => {
    if (!groupRef.current || scrollState.reducedMotion) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((frame, i) => {
      const base = frameLayout[i];
      if (!base) return;
      frame.position.y = base.pos[1] + Math.sin(t * 0.7 + i * 1.1) * 0.18;
      frame.rotation.y = base.rotY + Math.sin(t * 0.4 + i) * 0.05;
    });
  });

  return (
    <group ref={groupRef}>
      {PORTFOLIO_ITEMS.map((item, idx) => {
        const cfg = frameLayout[idx];
        return (
          <group key={item.id} position={cfg.pos as [number, number, number]} rotation={[0, cfg.rotY, 0]}>
            {/* Outer beveled champagne-gold picture frame */}
            <mesh material={materials.goldPolished}>
              <boxGeometry args={[4.45, 2.92, 0.14]} />
            </mesh>
            {/* Recessed obsidian matte backing */}
            <mesh position={[0, 0, 0.04]} material={materials.obsidianMatte}>
              <boxGeometry args={[4.22, 2.68, 0.09]} />
            </mesh>
            {/* High-resolution event photography canvas */}
            <mesh position={[0, 0, 0.092]}>
              <planeGeometry args={[4.06, 2.52]} />
              <meshStandardMaterial
                map={textures[idx]}
                roughness={0.32}
                metalness={0.08}
                envMapIntensity={0.45}
              />
            </mesh>
            {/* Subtle top picture gallery light bar */}
            <mesh position={[0, 1.56, 0.18]} material={materials.goldAntique}>
              <boxGeometry args={[1.6, 0.05, 0.16]} />
            </mesh>
            <mesh position={[0, 1.53, 0.22]} material={materials.warmGlow}>
              <boxGeometry args={[1.45, 0.02, 0.04]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/**
 * ACT 5-7: House of Zain Monumental Golden Astrolabe & Horizon Finale Portal.
 */
function AtelierAstrolabeAndFinale({ materials }: { materials: SharedMaterials }) {
  const astroRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const finaleArchGeo = useMemo(() => createArchGeometry(6.8, 6.2, 4.4, 0.45), []);

  useEffect(() => () => finaleArchGeo.dispose(), [finaleArchGeo]);

  useFrame((_, delta) => {
    if (scrollState.reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (astroRef.current) astroRef.current.rotation.y += dt * 0.12;
    if (ring1Ref.current) ring1Ref.current.rotation.x += dt * 0.22;
    if (ring2Ref.current) ring2Ref.current.rotation.y -= dt * 0.28;
    if (ring3Ref.current) ring3Ref.current.rotation.z += dt * 0.18;
  });

  return (
    <group>
      {/* Monumental House of Zain Armillary Sculpture (About section) */}
      <group ref={astroRef} position={[0, 4.4, -129]}>
        <mesh ref={ring1Ref} material={materials.goldPolished}>
          <torusGeometry args={[3.2, 0.055, 16, 72]} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]} material={materials.goldAntique}>
          <torusGeometry args={[2.55, 0.042, 14, 64]} />
        </mesh>
        <mesh ref={ring3Ref} rotation={[0, Math.PI / 4, Math.PI / 2.5]} material={materials.goldPolished}>
          <torusGeometry args={[1.9, 0.032, 12, 56]} />
        </mesh>
        {/* Faceted Obsidian & Gold Core */}
        <mesh material={materials.obsidianGloss}>
          <octahedronGeometry args={[0.75, 0]} />
        </mesh>
        <mesh material={materials.warmGlow}>
          <octahedronGeometry args={[0.38, 0]} />
        </mesh>
      </group>

      {/* Grand Horizon Finale Portal (Booking & Contact) */}
      <group position={[0, 0, -156]}>
        <mesh geometry={finaleArchGeo} material={materials.goldPolished} />
        <mesh position={[0, 5.4, -1.6]} material={materials.warmGlow}>
          <torusGeometry args={[3.8, 0.03, 14, 72]} />
        </mesh>
        <mesh position={[0, 0.16, -0.5]} material={materials.obsidianGloss}>
          <cylinderGeometry args={[7.4, 7.6, 0.32, 48]} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Floating Golden Champagne Embers spanning the entire 175-unit luxury corridor.
 */
function GoldenEmbers() {
  const pointsRef = useRef<THREE.Points>(null);
  const spriteTex = useMemo(() => createGoldDustTexture(), []);
  const count = 520;

  const { positions, baseY, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const by = new Float32Array(count);
    const ph = new Float32Array(count);
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 26;
      const y = 0.6 + rand() * 11.5;
      pos[i * 3 + 1] = y;
      by[i] = y;
      pos[i * 3 + 2] = 14 - rand() * 182;
      ph[i] = rand() * Math.PI * 2;
    }
    return { positions: pos, baseY: by, phases: ph };
  }, []);

  useEffect(() => () => spriteTex.dispose(), [spriteTex]);

  useFrame((state) => {
    if (!pointsRef.current || scrollState.reducedMotion) return;
    const t = state.clock.elapsedTime;
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] = baseY[i] + Math.sin(t * 0.45 + phases[i]) * 0.42;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={spriteTex}
        color="#f6d893"
        size={0.28}
        sizeAttenuation
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Scroll-Choreographed Camera Rail + Dynamic Moving Golden Key Light + Software WebGL Frame Pacer.
 */
function CinematicCameraRig({ isSoftwareGl }: { isSoftwareGl: boolean }) {
  const { camera, gl, invalidate } = useThree();
  const travelerLightRef = useRef<THREE.PointLight>(null);

  // Smooth architectural spline traveling from Hero -> Atrium -> Services -> Experience -> Portfolio -> About -> Booking -> Contact
  const { camCurve, lookCurve } = useMemo(() => {
    const camCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 3.25, 11.2), // 0.00 Hero establishing shot of Grand Wedding Stage
        new THREE.Vector3(0.45, 3.0, -7.8), // 0.14 Gliding through proscenium arch
        new THREE.Vector3(-1.1, 3.4, -24.5), // 0.28 Atrium of Gilded Ribs
        new THREE.Vector3(1.4, 3.65, -44.0), // 0.43 Services Orbital Pavilion
        new THREE.Vector3(-0.85, 3.3, -64.5), // 0.57 Grand Reception & Floral Halo
        new THREE.Vector3(0.6, 3.25, -86.0), // 0.70 Entering 3D Floating Portfolio Gallery
        new THREE.Vector3(-0.55, 3.35, -108.5), // 0.82 Sweeping past 3D Gallery Frames
        new THREE.Vector3(0.75, 4.1, -120.5), // 0.90 Ascending toward House of Zain Astrolabe
        new THREE.Vector3(0, 3.7, -141.5), // 1.00 Grand Horizon Booking & Contact Finale
      ],
      false,
      'catmullrom',
      0.5,
    );

    const lookCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 3.2, -5.5),
        new THREE.Vector3(0, 3.3, -24.0),
        new THREE.Vector3(0, 3.7, -45.0),
        new THREE.Vector3(0, 3.5, -62.0),
        new THREE.Vector3(0, 3.8, -76.0),
        new THREE.Vector3(0, 3.2, -102.0),
        new THREE.Vector3(0, 3.5, -124.0),
        new THREE.Vector3(0, 4.3, -132.0),
        new THREE.Vector3(0, 4.1, -158.0),
      ],
      false,
      'catmullrom',
      0.5,
    );

    return { camCurve, lookCurve };
  }, []);

  // Software WebGL demand pacer using WebGL2 fenceSync + 80ms breathing room so headless/CPU browsers never stall
  useEffect(() => {
    if (!isSoftwareGl) return;
    let timerId = 0;
    let disposed = false;

    const scheduleNext = () => {
      if (disposed) return;
      const ctx = gl.getContext() as WebGL2RenderingContext;
      if (ctx && typeof ctx.fenceSync === 'function') {
        const sync = ctx.fenceSync(ctx.SYNC_GPU_COMMANDS_COMPLETE, 0);
        ctx.flush();
        const poll = () => {
          if (disposed) {
            if (sync) ctx.deleteSync(sync);
            return;
          }
          const status = sync ? ctx.getSyncParameter(sync, ctx.SYNC_STATUS) : ctx.SIGNALED;
          if (status === ctx.UNSIGNALED) {
            timerId = window.setTimeout(poll, 8);
          } else {
            if (sync) ctx.deleteSync(sync);
            timerId = window.setTimeout(() => {
              if (!disposed) {
                invalidate();
                scheduleNext();
              }
            }, 95);
          }
        };
        timerId = window.setTimeout(poll, 8);
      } else {
        timerId = window.setTimeout(() => {
          if (!disposed) {
            invalidate();
            scheduleNext();
          }
        }, 120);
      }
    };

    scrollState.onWake = () => {
      invalidate();
    };
    invalidate();
    scheduleNext();

    return () => {
      disposed = true;
      window.clearTimeout(timerId);
      scrollState.onWake = undefined;
    };
  }, [gl, invalidate, isSoftwareGl]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const dampLambda = scrollState.reducedMotion ? 16 : 5.2;

    scrollState.progress = THREE.MathUtils.damp(
      scrollState.progress,
      scrollState.targetProgress,
      dampLambda,
      dt,
    );
    scrollState.smoothPointerX = THREE.MathUtils.damp(
      scrollState.smoothPointerX,
      scrollState.pointerX,
      4.0,
      dt,
    );
    scrollState.smoothPointerY = THREE.MathUtils.damp(
      scrollState.smoothPointerY,
      scrollState.pointerY,
      4.0,
      dt,
    );

    const t = THREE.MathUtils.clamp(scrollState.progress, 0, 0.9999);
    camCurve.getPointAt(t, _camPos);
    lookCurve.getPointAt(t, _lookPos);

    // Subtle luxury interactive pointer parallax
    const parallaxScale = scrollState.reducedMotion ? 0 : 1;
    _camPos.x += scrollState.smoothPointerX * 0.65 * parallaxScale;
    _camPos.y += scrollState.smoothPointerY * 0.32 * parallaxScale;

    camera.position.copy(_camPos);
    camera.lookAt(_lookPos);

    // Velocity-driven subtle cinematic FOV breathing
    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = 45 + Math.min(4.5, Math.abs(scrollState.velocity) * 2.2) * parallaxScale;
      if (Math.abs(camera.fov - targetFov) > 0.02) {
        camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 4, dt);
        camera.updateProjectionMatrix();
      }
    }

    // Dynamic warm champagne key light traveling just ahead of the camera
    if (travelerLightRef.current) {
      travelerLightRef.current.position.set(_camPos.x * 0.5, _camPos.y + 3.4, _camPos.z - 8.5);
    }
  });

  return (
    <pointLight
      ref={travelerLightRef}
      color="#ffe0a6"
      intensity={38}
      distance={36}
      decay={1.85}
    />
  );
}

export function LuxuryScene({ isSoftwareGl }: { isSoftwareGl: boolean }) {
  const materials = useSharedMaterials(isSoftwareGl);

  useEffect(() => () => materials.dispose(), [materials]);

  return (
    <>
      <StudioEnvironmentRig isSoftwareGl={isSoftwareGl} />

      {/* Warm/Cool Balanced 3-Point Architectural Lighting */}
      <hemisphereLight args={['#52658f', '#1a140b', 0.68]} />
      <directionalLight
        position={[12, 18, 14]}
        intensity={2.1}
        color="#ffe6bc"
        castShadow={!isSoftwareGl}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-camera-near={1}
        shadow-camera-far={48}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-10, 8, -12]} intensity={0.85} color="#9db4d8" />

      {/* Dedicated Hero Chandelier Glow */}
      <pointLight position={[0, 7.6, -3.2]} color="#ffdfa3" intensity={46} distance={28} decay={1.7} />

      {/* Dedicated Reception Floral Halo Glow */}
      <pointLight position={[0, 6.0, -73]} color="#ffdfa3" intensity={42} distance={32} decay={1.75} />

      {/* Dedicated Astrolabe Rim Glow */}
      <pointLight position={[0, 5.5, -127]} color="#f5cf86" intensity={40} distance={32} decay={1.75} />

      <CinematicCameraRig isSoftwareGl={isSoftwareGl} />
      <GrandBallroomFloor materials={materials} />
      <HeroRoyalStage materials={materials} />
      <AtriumColonnade materials={materials} />
      <ServicesPavilion materials={materials} />
      <VenueReceptionHall materials={materials} />
      <PortfolioGallery3D materials={materials} />
      <AtelierAstrolabeAndFinale materials={materials} />
      <GoldenEmbers />
    </>
  );
}
