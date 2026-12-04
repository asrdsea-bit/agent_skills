import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from 'react';
import * as THREE from 'three';

/* ------------------------------------------------------------------ *
 * Scene constants — the whole model is simple, optimized geometry.
 * ------------------------------------------------------------------ */

const FLOORS = 6;
const FLOOR_H = 1.42;
const HALF_W = 2.15;
const HALF_D = 1.85;
const BUILDING_TOP = FLOORS * FLOOR_H;
const CRANE_H = 9.4;

const COLUMN_XS = [-1.95, -0.65, 0.65, 1.95];
const COLUMN_ZS = [-1.6, 0, 1.6];

const clamp01 = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);

type Part = {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  floor: number;
};

type Reveal = (progress: number, floor: number) => number;

/* Stage timings, all in scroll progress (0–1). */
const columnReveal: Reveal = (p, floor) => clamp01((p - (0.35 + floor * 0.04)) / 0.045);
const slabReveal: Reveal = (p, floor) => clamp01((p - (0.375 + floor * 0.04)) / 0.035);
const brickReveal: Reveal = (p, floor) => clamp01((p - (0.6 + floor * 0.04)) / 0.045);
const windowReveal: Reveal = (p, floor) => clamp01((p - (0.66 + floor * 0.04)) / 0.045);
const balconyReveal: Reveal = (p, floor) => clamp01((p - (0.62 + floor * 0.04)) / 0.045);
const rebarReveal: Reveal = (p) => clamp01((p - 0.23) / 0.07) * (1 - clamp01((p - 0.35) / 0.05));

/* ------------------------------------------------------------------ *
 * Instanced parts: one draw call per repeated element family.
 * ------------------------------------------------------------------ */

type InstancedPartsProps = {
  parts: Part[];
  progressRef: RefObject<number>;
  color: string;
  roughness?: number;
  metalness?: number;
  reveal: Reveal;
  spread?: Reveal;
  emissive?: string;
  glow?: (progress: number) => number;
  transparent?: boolean;
  opacity?: number;
  castShadow?: boolean;
};

function InstancedParts({
  parts,
  progressRef,
  color,
  roughness = 0.85,
  metalness = 0.04,
  reveal,
  spread,
  emissive,
  glow,
  transparent = false,
  opacity = 1,
  castShadow = true,
}: InstancedPartsProps) {
  const mesh = useRef<THREE.InstancedMesh | null>(null);
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness,
        metalness,
        transparent,
        opacity,
        emissive: new THREE.Color(emissive ?? '#000000'),
        emissiveIntensity: 0,
        depthWrite: !transparent,
      }),
    [color, roughness, metalness, transparent, opacity, emissive],
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const last = useRef(-1);

  const apply = useCallback(
    (progress: number) => {
      const target = mesh.current;
      if (!target) return;
      for (let i = 0; i < parts.length; i += 1) {
        const part = parts[i];
        const grow = Math.max(0.0001, reveal(progress, part.floor));
        const scale = spread ? spread(progress, part.floor) : 1;
        dummy.position.set(part.x, part.y + (part.h * grow) / 2, part.z);
        dummy.scale.set(part.w * scale, part.h * grow, part.d * scale);
        dummy.updateMatrix();
        target.setMatrixAt(i, dummy.matrix);
      }
      target.instanceMatrix.needsUpdate = true;
      if (glow) material.emissiveIntensity = glow(progress);
    },
    [parts, reveal, spread, glow, material, dummy],
  );

  useLayoutEffect(() => {
    apply(progressRef.current ?? 0);
  }, [apply, progressRef]);

  useFrame(() => {
    const progress = progressRef.current ?? 0;
    if (Math.abs(progress - last.current) < 0.0001) return;
    last.current = progress;
    apply(progress);
  });

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  return (
    <instancedMesh
      ref={mesh}
      args={[geometry, material, parts.length]}
      frustumCulled={false}
      castShadow={castShadow}
      receiveShadow={castShadow}
    />
  );
}

/* ------------------------------------------------------------------ *
 * Geometry data (built once).
 * ------------------------------------------------------------------ */

const COLUMNS: Part[] = (() => {
  const parts: Part[] = [];
  for (let floor = 0; floor < FLOORS; floor += 1) {
    for (const x of COLUMN_XS) {
      for (const z of COLUMN_ZS) {
        parts.push({ x, y: floor * FLOOR_H, z, w: 0.26, h: FLOOR_H, d: 0.26, floor });
      }
    }
  }
  return parts;
})();

const SLABS: Part[] = (() => {
  const parts: Part[] = [];
  for (let level = 0; level <= FLOORS; level += 1) {
    parts.push({
      x: 0,
      y: level * FLOOR_H - 0.1,
      z: 0,
      w: 4.72,
      h: 0.2,
      d: 4.02,
      floor: Math.max(0, level - 1),
    });
  }
  return parts;
})();

const BRICK: Part[] = (() => {
  const parts: Part[] = [];
  for (let floor = 0; floor < FLOORS; floor += 1) {
    const base = floor * FLOOR_H + 0.1;
    const inner = FLOOR_H - 0.1;

    for (const z of [HALF_D + 0.08, -HALF_D - 0.08]) {
      parts.push({ x: 0, y: base, z, w: 4.4, h: 0.42, d: 0.16, floor });
      parts.push({ x: 0, y: base + inner - 0.36, z, w: 4.4, h: 0.36, d: 0.16, floor });
      for (const x of [-1.98, -0.62, 0.62, 1.98]) {
        parts.push({ x, y: base + 0.42, z, w: 0.24, h: inner - 0.78, d: 0.16, floor });
      }
    }

    for (const x of [HALF_W + 0.08, -HALF_W - 0.08]) {
      parts.push({ x, y: base, z: 0, w: 0.16, h: 0.42, d: 3.4, floor });
      parts.push({ x, y: base + inner - 0.36, z: 0, w: 0.16, h: 0.36, d: 3.4, floor });
      for (const z of [-1.62, 0, 1.62]) {
        parts.push({ x, y: base + 0.42, z, w: 0.16, h: inner - 0.78, d: 0.24, floor });
      }
    }
  }

  // Roof parapet.
  const roof = BUILDING_TOP + 0.02;
  parts.push({ x: 0, y: roof, z: HALF_D + 0.08, w: 4.4, h: 0.42, d: 0.18, floor: FLOORS - 1 });
  parts.push({ x: 0, y: roof, z: -HALF_D - 0.08, w: 4.4, h: 0.42, d: 0.18, floor: FLOORS - 1 });
  parts.push({ x: HALF_W + 0.08, y: roof, z: 0, w: 0.18, h: 0.42, d: 3.4, floor: FLOORS - 1 });
  parts.push({ x: -HALF_W - 0.08, y: roof, z: 0, w: 0.18, h: 0.42, d: 3.4, floor: FLOORS - 1 });

  return parts;
})();

const WINDOWS: Part[] = (() => {
  const parts: Part[] = [];
  for (let floor = 0; floor < FLOORS; floor += 1) {
    const y = floor * FLOOR_H + 0.58;
    for (const z of [HALF_D + 0.1, -HALF_D - 0.1]) {
      for (const x of [-1.3, 0, 1.3]) {
        parts.push({ x, y, z, w: 0.94, h: 0.8, d: 0.06, floor });
      }
    }
    for (const x of [HALF_W + 0.1, -HALF_W - 0.1]) {
      for (const z of [-0.84, 0.84]) {
        parts.push({ x, y, z, w: 0.06, h: 0.8, d: 0.94, floor });
      }
    }
  }
  return parts;
})();

const BALCONIES: Part[] = (() => {
  const parts: Part[] = [];
  for (let floor = 1; floor < FLOORS; floor += 1) {
    const base = floor * FLOOR_H;
    for (const x of [-1.16, 1.16]) {
      parts.push({ x, y: base + 0.02, z: HALF_D + 0.52, w: 1.7, h: 0.12, d: 0.92, floor });
    }
  }
  return parts;
})();

const RAILINGS: Part[] = (() => {
  const parts: Part[] = [];
  for (let floor = 1; floor < FLOORS; floor += 1) {
    const base = floor * FLOOR_H;
    for (const x of [-1.16, 1.16]) {
      parts.push({ x, y: base + 0.08, z: HALF_D + 0.95, w: 1.7, h: 0.56, d: 0.05, floor });
    }
  }
  return parts;
})();

const REBAR: Part[] = (() => {
  const parts: Part[] = [];
  for (let i = 0; i < 6; i += 1) {
    for (let j = 0; j < 5; j += 1) {
      parts.push({
        x: -1.85 + i * 0.74,
        y: 0.12,
        z: -1.5 + j * 0.75,
        w: 0.035,
        h: 0.9,
        d: 0.035,
        floor: 0,
      });
    }
  }
  return parts;
})();

/* ------------------------------------------------------------------ *
 * Sky, atmosphere and light.
 * ------------------------------------------------------------------ */

const SKY_VERTEX = `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SKY_FRAGMENT = `
uniform vec3 uTop;
uniform vec3 uBottom;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform float uSunAmt;
varying vec3 vDir;
void main() {
  float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 col = mix(uBottom, uTop, smoothstep(0.4, 1.0, h));
  float towardSun = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
  col += uSunColor * (pow(towardSun, 120.0) * 2.4 + pow(towardSun, 7.0) * 0.28) * uSunAmt;
  gl_FragColor = vec4(col, 1.0);
}
`;

function SkyDome({ progressRef }: { progressRef: RefObject<number> }) {
  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color('#0b1017') },
      uBottom: { value: new THREE.Color('#2b2530') },
      uSunColor: { value: new THREE.Color('#ffb46b') },
      uSunDir: { value: new THREE.Vector3(-0.42, 0.08, -1).normalize() },
      uSunAmt: { value: 0 },
    }),
    [],
  );

  const dayTop = useMemo(() => new THREE.Color('#0b1017'), []);
  const dayBottom = useMemo(() => new THREE.Color('#2c2632'), []);
  const duskTop = useMemo(() => new THREE.Color('#25111a'), []);
  const duskBottom = useMemo(() => new THREE.Color('#c05a2c'), []);

  useFrame(() => {
    const sunset = clamp01(((progressRef.current ?? 0) - 0.76) / 0.2);
    uniforms.uTop.value.lerpColors(dayTop, duskTop, sunset);
    uniforms.uBottom.value.lerpColors(dayBottom, duskBottom, sunset);
    uniforms.uSunAmt.value = sunset;
  });

  return (
    <mesh scale={70}>
      <sphereGeometry args={[1, 32, 24]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={SKY_VERTEX}
        fragmentShader={SKY_FRAGMENT}
        side={THREE.BackSide}
        depthWrite={false}
        fog={false}
      />
    </mesh>
  );
}

function Atmosphere({ progressRef, quality }: { progressRef: RefObject<number>; quality: string }) {
  const scene = useThree((state) => state.scene);
  const ambient = useRef<THREE.AmbientLight | null>(null);
  const hemi = useRef<THREE.HemisphereLight | null>(null);
  const sun = useRef<THREE.DirectionalLight | null>(null);
  const interior = useRef<THREE.PointLight | null>(null);

  const dayFog = useMemo(() => new THREE.Color('#151320'), []);
  const duskFog = useMemo(() => new THREE.Color('#3a1d19'), []);
  const daySun = useMemo(() => new THREE.Color('#ffe6c4'), []);
  const duskSun = useMemo(() => new THREE.Color('#ff8f4d'), []);
  const fog = useMemo(() => new THREE.Fog('#151320', 18, 74), []);

  useEffect(() => {
    scene.fog = fog;
    return () => {
      scene.fog = null;
    };
  }, [scene, fog]);

  useFrame(() => {
    const p = progressRef.current ?? 0;
    const sunset = clamp01((p - 0.76) / 0.2);

    if (ambient.current) ambient.current.intensity = 0.55 - sunset * 0.34;
    if (hemi.current) hemi.current.intensity = 0.75 - sunset * 0.32;
    if (sun.current) {
      sun.current.intensity = 1.55 + sunset * 1.5;
      sun.current.color.lerpColors(daySun, duskSun, sunset);
      sun.current.position.set(-7 - sunset * 5, 12 - sunset * 8.4, 7 - sunset * 1.5);
    }
    if (interior.current) interior.current.intensity = clamp01((p - 0.82) / 0.1) * 3.4;
    fog.color.lerpColors(dayFog, duskFog, sunset);
  });

  return (
    <>
      <ambientLight ref={ambient} intensity={0.55} />
      <hemisphereLight ref={hemi} args={['#9fb6c6', '#2a1b16', 0.75]} />
      <directionalLight
        ref={sun}
        position={[-7, 12, 7]}
        intensity={1.55}
        color="#ffe6c4"
        castShadow={quality === 'high'}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={12}
        shadow-camera-bottom={-4}
        shadow-camera-near={0.5}
        shadow-camera-far={45}
        shadow-bias={-0.0006}
      />
      <pointLight ref={interior} position={[0, 3.4, 0]} color="#ffb46a" intensity={0} distance={14} decay={1.6} />
      <pointLight position={[7.5, 3.2, 5]} color="#b91c1c" intensity={1.5} distance={22} decay={2} />
      <pointLight position={[-6, 1.4, 5]} color="#2dd4bf" intensity={1.1} distance={16} decay={2} />
    </>
  );
}

/* ------------------------------------------------------------------ *
 * Site: ground, blueprint grid, excavation, foundation, rebar.
 * ------------------------------------------------------------------ */

function Site({ progressRef }: { progressRef: RefObject<number> }) {
  const grid = useRef<THREE.GridHelper | null>(null);
  const ghost = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#2dd4bf', transparent: true, opacity: 0.55 }),
    [],
  );
  const ghostGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(4.6, 0.06, 3.9)), []);
  const pit = useRef<THREE.Group | null>(null);
  const slab = useRef<THREE.Group | null>(null);

  useEffect(() => {
    const helper = grid.current;
    if (!helper) return;
    const mat = helper.material as THREE.LineBasicMaterial;
    mat.transparent = true;
    mat.opacity = 0.5;
  }, []);

  useEffect(
    () => () => {
      ghost.dispose();
      ghostGeo.dispose();
    },
    [ghost, ghostGeo],
  );

  useFrame(() => {
    const p = progressRef.current ?? 0;
    if (grid.current) {
      const mat = grid.current.material as THREE.Material;
      mat.opacity = Math.max(0, 1 - p * 4.6) * 0.5;
      grid.current.visible = mat.opacity > 0.01;
    }
    ghost.opacity = Math.max(0, 1 - p * 3.8) * 0.5;

    const dig = clamp01((p - 0.2) / 0.1);
    if (pit.current) {
      pit.current.visible = dig > 0.01;
      pit.current.scale.set(1, Math.max(0.001, dig), 1);
    }
    const pour = clamp01((p - 0.245) / 0.1);
    if (slab.current) {
      slab.current.visible = pour > 0.01;
      slab.current.position.y = -0.5 + pour * 0.56;
      slab.current.scale.set(0.94 + pour * 0.06, Math.max(0.001, pour), 0.94 + pour * 0.06);
    }
  });

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.04} receiveShadow>
        <circleGeometry args={[34, 56]} />
        <meshStandardMaterial color="#171310" roughness={1} metalness={0} />
      </mesh>

      <gridHelper ref={grid} args={[34, 68, "#2dd4bf", "#2b3f3d"]} position-y={0.005} />

      {/* Blueprint ghost of the finished building. */}
      <group position={[0, 0.04, 0]}>
        {Array.from({ length: FLOORS + 1 }).map((_, index) => (
          <lineSegments key={index} geometry={ghostGeo} material={ghost} position-y={index * FLOOR_H} />
        ))}
        {[0, 1, 2, 3].map((index) => (
          <lineSegments
            key={`v${index}`}
            geometry={ghostGeo}
            material={ghost}
            position={[index % 2 === 0 ? -2.3 : 2.3, 0, index < 2 ? -1.95 : 1.95]}
            rotation-y={Math.PI / 2}
          />
        ))}
      </group>

      {/* Excavation pit + poured foundation. */}
      <group ref={pit}>
        <mesh position-y={-0.02} receiveShadow>
          <boxGeometry args={[5.6, 0.06, 4.9]} />
          <meshStandardMaterial color="#241a14" roughness={1} />
        </mesh>
        <mesh position-y={0.04}>
          <boxGeometry args={[5.6, 0.14, 4.9]} />
          <meshStandardMaterial color="#3a2a1f" roughness={1} />
        </mesh>
      </group>

      <group ref={slab}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[5.3, 0.34, 4.6]} />
          <meshStandardMaterial color="#8b8884" roughness={0.9} metalness={0.02} />
        </mesh>
      </group>

      <InstancedParts
        parts={REBAR}
        progressRef={progressRef}
        color="#7d6550"
        roughness={0.7}
        metalness={0.4}
        reveal={rebarReveal}
      />
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * Building: core, columns, slabs, brick facade, windows, balconies.
 * ------------------------------------------------------------------ */

function Building({ progressRef, quality }: { progressRef: RefObject<number>; quality: string }) {
  const core = useRef<THREE.Group | null>(null);

  useFrame(() => {
    const p = progressRef.current ?? 0;
    const grow = clamp01((p - 0.36) / 0.2);
    if (core.current) {
      core.current.visible = grow > 0.01;
      core.current.scale.set(1, Math.max(0.001, grow), 1);
      core.current.position.y = (BUILDING_TOP * grow) / 2;
    }
  });

  const slabSpread: Reveal = (p, floor) => 0.9 + slabReveal(p, floor) * 0.1;

  return (
    <group>
      <group ref={core} position-y={BUILDING_TOP / 2}>
        <mesh castShadow>
          <boxGeometry args={[0.66, BUILDING_TOP, 0.66]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.55} metalness={0.1} emissive="#7f1414" emissiveIntensity={0.25} />
        </mesh>
      </group>

      <InstancedParts
        parts={COLUMNS}
        progressRef={progressRef}
        color="#9c9994"
        roughness={0.82}
        reveal={columnReveal}
        castShadow={quality === 'high'}
      />
      <InstancedParts
        parts={SLABS}
        progressRef={progressRef}
        color="#8b8984"
        roughness={0.9}
        reveal={slabReveal}
        spread={slabSpread}
        castShadow={quality === 'high'}
      />
      <InstancedParts
        parts={BRICK}
        progressRef={progressRef}
        color="#b5634b"
        roughness={0.92}
        reveal={brickReveal}
        castShadow={quality === 'high'}
      />
      <InstancedParts
        parts={WINDOWS}
        progressRef={progressRef}
        color="#13252a"
        roughness={0.16}
        metalness={0.45}
        emissive="#ffb066"
        glow={(p) => clamp01((p - 0.83) / 0.1) * 2.1}
        reveal={windowReveal}
        castShadow={false}
      />
      <InstancedParts
        parts={BALCONIES}
        progressRef={progressRef}
        color="#a9a6a0"
        roughness={0.88}
        reveal={balconyReveal}
        castShadow={quality === 'high'}
      />
      <InstancedParts
        parts={RAILINGS}
        progressRef={progressRef}
        color="#8fd6cd"
        roughness={0.12}
        metalness={0.2}
        reveal={balconyReveal}
        transparent
        opacity={0.3}
        castShadow={false}
      />
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * Tower crane.
 * ------------------------------------------------------------------ */

function Crane({ progressRef }: { progressRef: RefObject<number> }) {
  const group = useRef<THREE.Group | null>(null);
  const mast = useRef<THREE.Mesh | null>(null);
  const head = useRef<THREE.Group | null>(null);
  const hook = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    const p = progressRef.current ?? 0;
    const rise = clamp01((p - 0.3) / 0.15);
    if (group.current) group.current.visible = rise > 0.01;
    if (mast.current) {
      mast.current.scale.y = Math.max(0.001, rise);
      mast.current.position.y = (CRANE_H * rise) / 2;
    }
    if (head.current) {
      head.current.position.y = CRANE_H * rise;
      head.current.rotation.y = 2.35 + Math.sin(state.clock.elapsedTime * 0.16) * 0.34;
    }
    if (hook.current) {
      hook.current.position.y = -2.4 - Math.sin(state.clock.elapsedTime * 0.5) * 0.35;
    }
  });

  return (
    <group ref={group} position={[3.5, 0, -2.4]} visible={false}>
      <mesh ref={mast} castShadow>
        <boxGeometry args={[0.22, 1, 0.22]} />
        <meshStandardMaterial color="#a82725" roughness={0.6} metalness={0.25} />
      </mesh>
      <group ref={head}>
        <mesh position={[1.9, 0.06, 0]} castShadow>
          <boxGeometry args={[5.4, 0.12, 0.12]} />
          <meshStandardMaterial color="#a82725" roughness={0.6} metalness={0.25} />
        </mesh>
        <mesh position={[-1.15, 0.02, 0]}>
          <boxGeometry args={[2.2, 0.1, 0.1]} />
          <meshStandardMaterial color="#a82725" roughness={0.6} metalness={0.25} />
        </mesh>
        <mesh position={[-2.0, -0.16, 0]}>
          <boxGeometry args={[0.55, 0.44, 0.5]} />
          <meshStandardMaterial color="#3d3a37" roughness={0.85} />
        </mesh>
        <mesh position={[0.42, -0.34, 0]}>
          <boxGeometry args={[0.5, 0.5, 0.46]} />
          <meshStandardMaterial color="#c9c6c0" roughness={0.7} metalness={0.15} />
        </mesh>
        <mesh position={[-0.1, 0.42, 0]}>
          <boxGeometry args={[0.06, 0.9, 0.06]} />
          <meshStandardMaterial color="#a82725" roughness={0.6} metalness={0.25} />
        </mesh>
        <group ref={hook} position={[4.2, -2.4, 0]}>
          <mesh position={[0, 1.2, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 2.4, 4]} />
            <meshStandardMaterial color="#d9d4cc" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[0.24, 0.3, 0.16]} />
            <meshStandardMaterial color="#4a4340" roughness={0.7} metalness={0.3} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * Smaller factory building beside the tower.
 * ------------------------------------------------------------------ */

function Factory({ progressRef }: { progressRef: RefObject<number> }) {
  const group = useRef<THREE.Group | null>(null);

  useFrame(() => {
    const p = progressRef.current ?? 0;
    const build = clamp01((p - 0.5) / 0.16);
    if (!group.current) return;
    group.current.visible = build > 0.01;
    group.current.scale.set(1, Math.max(0.001, build), 1);
  });

  return (
    <group ref={group} position={[-5.9, 0, -1.9]} visible={false}>
      <mesh position-y={1.25} castShadow receiveShadow>
        <boxGeometry args={[4.4, 2.5, 3.2]} />
        <meshStandardMaterial color="#a35a45" roughness={0.94} />
      </mesh>
      <mesh position-y={2.56}>
        <boxGeometry args={[4.56, 0.16, 3.36]} />
        <meshStandardMaterial color="#8e8b86" roughness={0.9} />
      </mesh>
      {[-1.45, 0, 1.45].map((x, index) => (
        <mesh key={x} position={[x, 2.9, 0]} rotation-z={index % 2 === 0 ? 0.42 : -0.42}>
          <boxGeometry args={[1.72, 0.1, 3.3]} />
          <meshStandardMaterial color="#6f6b66" roughness={0.85} metalness={0.1} />
        </mesh>
      ))}
      <mesh position={[1.75, 3.6, -1.1]}>
        <cylinderGeometry args={[0.17, 0.19, 2.1, 10]} />
        <meshStandardMaterial color="#7c6a60" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.3, 1.61]}>
        <boxGeometry args={[3.2, 0.7, 0.06]} />
        <meshStandardMaterial color="#173034" roughness={0.2} metalness={0.4} emissive="#ffb066" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * Distant city + sunset.
 * ------------------------------------------------------------------ */

function Horizon({ progressRef }: { progressRef: RefObject<number> }) {
  const sun = useRef<THREE.Mesh | null>(null);
  const blocks = useMemo(
    () => [
      [-13, 2.2, -26, 3.4, 4.4],
      [-9, 1.6, -30, 2.6, 3.2],
      [-5.5, 1.2, -27, 2.2, 2.4],
      [-1.5, 1.9, -32, 3, 3.8],
      [2.5, 1.4, -28, 2.4, 2.8],
      [6, 1.1, -31, 2.8, 2.2],
      [10, 1.7, -27, 3.2, 3.4],
      [14, 1.2, -30, 2.4, 2.4],
    ] as const,
    [],
  );

  useFrame(() => {
    const p = progressRef.current ?? 0;
    if (sun.current) {
      const sunset = clamp01((p - 0.78) / 0.18);
      sun.current.visible = sunset > 0.02;
      const scale = 0.6 + sunset * 2.4;
      sun.current.scale.setScalar(scale);
      const mat = sun.current.material as THREE.MeshBasicMaterial;
      mat.opacity = sunset * 0.95;
    }
  });

  return (
    <group>
      <mesh ref={sun} position={[-13, 3.4, -34]} visible={false}>
        <sphereGeometry args={[0.9, 20, 20]} />
        <meshBasicMaterial color="#fff2cf" transparent opacity={0} toneMapped={false} />
      </mesh>
      {blocks.map(([x, y, z, w, h]) => (
        <mesh key={`${x}-${z}`} position={[x, y, z]}>
          <boxGeometry args={[w, h, 2]} />
          <meshStandardMaterial color="#191317" roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * Camera: slow cinematic orbit, pull back for the finished project.
 * ------------------------------------------------------------------ */

function CameraRig({ progressRef, quality }: { progressRef: RefObject<number>; quality: string }) {
  const camera = useThree((state) => state.camera);
  const desired = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = quality === 'low' ? 50 : 45;
    cam.near = 0.1;
    cam.far = 160;
    cam.updateProjectionMatrix();
  }, [camera, quality]);

  useFrame((_, delta) => {
    const p = progressRef.current ?? 0;
    const mobile = quality === 'low';
    const azimuth = (mobile ? -0.3 : -0.44) + p * 0.84;
    const pull = clamp01((p - 0.84) / 0.16);
    const radius = (mobile ? 14.6 : 15.4) + pull * 5.6;
    const height = (mobile ? 6.6 : 5.1) + Math.sin(p * Math.PI) * 0.4 + pull * 2.4;

    desired.set(Math.sin(azimuth) * radius, height, Math.cos(azimuth) * radius);
    const ease = 1 - Math.pow(0.0015, delta);
    camera.position.lerp(desired, ease);
    look.set(0, mobile ? 4.6 : 4.3, 0);
    camera.lookAt(look);
  });

  return null;
}

/* ------------------------------------------------------------------ *
 * Canvas entry point.
 * ------------------------------------------------------------------ */

type HeroSceneProps = {
  progressRef: RefObject<number>;
  quality: 'low' | 'high';
  frameloop: 'always' | 'never';
  onReady: () => void;
};

export default function HeroScene({ progressRef, quality, frameloop, onReady }: HeroSceneProps) {
  return (
    <Canvas
      frameloop={frameloop}
      dpr={quality === 'low' ? [1, 1.5] : [1, 1.85]}
      shadows={quality === 'high'}
      gl={{ antialias: quality === 'high', powerPreference: 'high-performance' }}
      camera={{ position: [6.5, 6.4, 12], fov: 45, near: 0.1, far: 160 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
        gl.outputColorSpace = THREE.SRGBColorSpace;
        onReady();
      }}
    >
      <SkyDome progressRef={progressRef} />
      <Atmosphere progressRef={progressRef} quality={quality} />
      <Site progressRef={progressRef} />
      <Building progressRef={progressRef} quality={quality} />
      <Crane progressRef={progressRef} />
      <Factory progressRef={progressRef} />
      <Horizon progressRef={progressRef} />
      <CameraRig progressRef={progressRef} quality={quality} />
    </Canvas>
  );
}
