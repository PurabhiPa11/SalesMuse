import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import ProposalBook from './ProposalBook';

// Realistic Animated Open Mediterranean Ocean (NOT a pool) - High Performance
function MediterraneanOcean() {
  const oceanRef = useRef();

  // Create customized animated water geometry with precomputed base coordinates
  const { geom, basePositions } = useMemo(() => {
    const g = new THREE.PlaneGeometry(160, 140, 48, 48);
    const count = g.attributes.position.count;
    const base = new Float32Array(count * 2);
    const pos = g.attributes.position;
    for (let i = 0; i < count; i++) {
      base[i * 2] = pos.getX(i);
      base[i * 2 + 1] = pos.getY(i);
    }
    return { geom: g, basePositions: base };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (oceanRef.current) {
      const arr = oceanRef.current.geometry.attributes.position.array;
      const count = basePositions.length / 2;
      for (let i = 0; i < count; i++) {
        const u = basePositions[i * 2];
        const v = basePositions[i * 2 + 1];
        // Optimized vectorized ocean swells and crossing ripple waves
        arr[i * 3 + 2] = Math.sin(u * 0.15 + t * 1.1) * 0.22 +
                         Math.cos(v * 0.18 + t * 0.9) * 0.18 +
                         Math.sin((u + v) * 0.3 + t * 1.6) * 0.08;
      }
      oceanRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group position={[0, -2.4, -30]}>
      {/* Expansive Mediterranean Sea Surface */}
      <mesh
        ref={oceanRef}
        geometry={geom}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial
          color="#0a536b"
          emissive="#042838"
          roughness={0.12}
          metalness={0.7}
          flatShading={false}
        />
      </mesh>

      {/* Far Horizon Sea Plane extending to infinity */}
      <mesh position={[0, -0.4, -40]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[260, 80]} />
        <meshBasicMaterial color="#0c5b76" />
      </mesh>

      {/* Golden Hour Sun Glint Path on water */}
      <mesh position={[4, 0.05, -15]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 55]} />
        <meshBasicMaterial
          color="#ffd294"
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// Distant Mediterranean Coastline Cliffs & Atmospheric Golden-Hour Sky
const DistantCoastline = React.memo(function DistantCoastline() {
  const skyTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0.0, '#133a47');   // Deep Mediterranean upper twilight
    grad.addColorStop(0.45, '#2b6b72');  // Coastal cerulean
    grad.addColorStop(0.75, '#f2c199');  // Warm golden-hour glow
    grad.addColorStop(1.0, '#ffe6cc');   // Horizon mist
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle glowing sun halo above horizon
    const sunGrad = ctx.createRadialGradient(290, 385, 8, 290, 385, 140);
    sunGrad.addColorStop(0, 'rgba(255, 245, 224, 0.95)');
    sunGrad.addColorStop(0.25, 'rgba(255, 210, 148, 0.55)');
    sunGrad.addColorStop(1, 'rgba(255, 210, 148, 0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, 512, 512);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => () => skyTexture.dispose(), [skyTexture]);

  return (
    <group position={[0, 0, -55]}>
      {/* Promontory Mountain on Left */}
      <mesh position={[-32, 2.8, 0]} rotation={[0, 0.4, 0]}>
        <coneGeometry args={[22, 16, 7]} />
        <meshStandardMaterial color="#1b4d47" roughness={0.9} />
      </mesh>
      <mesh position={[-44, 4.2, -6]}>
        <coneGeometry args={[26, 20, 6]} />
        <meshStandardMaterial color="#133d37" roughness={0.95} />
      </mesh>

      {/* Distant Island Silhouette across Horizon */}
      <mesh position={[-8, 0.6, -24]} rotation={[0, 0.2, 0]}>
        <coneGeometry args={[16, 5.5, 6]} />
        <meshStandardMaterial color="#255452" roughness={0.92} />
      </mesh>

      {/* Distant Sea Stacks / Faraglioni on Right Horizon */}
      <mesh position={[28, 2.1, -12]}>
        <coneGeometry args={[7, 10, 5]} />
        <meshStandardMaterial color="#244d47" roughness={0.9} />
      </mesh>
      <mesh position={[35, 1.4, -14]}>
        <coneGeometry args={[5, 8, 5]} />
        <meshStandardMaterial color="#1a403a" roughness={0.9} />
      </mesh>

      {/* Golden Sunset Atmospheric Sky Backdrop */}
      <mesh position={[0, 18, -42]}>
        <planeGeometry args={[220, 80]} />
        <meshBasicMaterial map={skyTexture} fog={false} />
      </mesh>
    </group>
  );
});

// Warm Travertine Stone Terrace with Classical Arches & Balustrade
function MediterraneanArchitecture() {
  return (
    <group position={[0, -2.4, 0]}>
      {/* Travertine Stone Terrace Floor */}
      <mesh position={[0, 0, 1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[32, 20]} />
        <meshStandardMaterial
          color="#DCC8AD"
          roughness={0.7}
          metalness={0.05}
        />
      </mesh>

      {/* Terrace Edge Curb facing the ocean */}
      <mesh position={[0, 0.1, -4.5]}>
        <boxGeometry args={[32, 0.4, 0.8]} />
        <meshStandardMaterial
          color="#cfba9e"
          roughness={0.65}
        />
      </mesh>

      {/* Classical Stone Balustrade along terrace perimeter */}
      <group position={[0, 0.3, -4.3]}>
        {/* Handrail */}
        <mesh position={[0, 0.9, 0]}>
          <boxGeometry args={[30, 0.15, 0.35]} />
          <meshStandardMaterial color="#DCC8AD" roughness={0.6} />
        </mesh>
        {/* Base rail */}
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[30, 0.16, 0.3]} />
          <meshStandardMaterial color="#cfba9e" roughness={0.7} />
        </mesh>
        {/* Baluster pillars */}
        {[-14, -11.5, -9, -6.5, -4, -1.5, 1.5, 4, 6.5, 9, 11.5, 14].map((x, i) => (
          <mesh key={i} position={[x, 0.5, 0]}>
            <cylinderGeometry args={[0.08, 0.1, 0.72, 8]} />
            <meshStandardMaterial color="#d4c0a5" roughness={0.65} />
          </mesh>
        ))}
      </group>

      {/* Emerald Green Architectural Arch (Grand Mediterranean Frame) */}
      <group position={[-5.8, 3.8, -1.8]}>
        {/* Left Column */}
        <mesh position={[-2.4, -0.6, 0]}>
          <boxGeometry args={[0.9, 6.8, 0.9]} />
          <meshStandardMaterial color="#075B42" roughness={0.35} metalness={0.1} />
        </mesh>
        {/* Travertine Column Base & Capital */}
        <mesh position={[-2.4, -3.9, 0]}>
          <boxGeometry args={[1.2, 0.4, 1.2]} />
          <meshStandardMaterial color="#DCC8AD" roughness={0.6} />
        </mesh>
        <mesh position={[-2.4, 2.7, 0]}>
          <boxGeometry args={[1.15, 0.35, 1.15]} />
          <meshStandardMaterial color="#DCC8AD" roughness={0.6} />
        </mesh>

        {/* Right Column */}
        <mesh position={[2.4, -0.6, 0]}>
          <boxGeometry args={[0.9, 6.8, 0.9]} />
          <meshStandardMaterial color="#075B42" roughness={0.35} metalness={0.1} />
        </mesh>
        {/* Travertine Column Base & Capital */}
        <mesh position={[2.4, -3.9, 0]}>
          <boxGeometry args={[1.2, 0.4, 1.2]} />
          <meshStandardMaterial color="#DCC8AD" roughness={0.6} />
        </mesh>
        <mesh position={[2.4, 2.7, 0]}>
          <boxGeometry args={[1.15, 0.35, 1.15]} />
          <meshStandardMaterial color="#DCC8AD" roughness={0.6} />
        </mesh>

        {/* Arch Vault Top */}
        <mesh position={[0, 2.9, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[2.4, 0.45, 12, 28, Math.PI]} />
          <meshStandardMaterial color="#075B42" roughness={0.35} metalness={0.1} />
        </mesh>

        {/* Arch Keystone in Travertine */}
        <mesh position={[0, 5.3, 0]}>
          <boxGeometry args={[0.6, 0.7, 1.05]} />
          <meshStandardMaterial color="#DCC8AD" roughness={0.5} />
        </mesh>
      </group>

      {/* Secondary Arch on Far Right framing perspective */}
      <group position={[7.5, 3.8, -2.5]}>
        <mesh position={[1.8, -0.6, 0]}>
          <boxGeometry args={[0.8, 6.8, 0.8]} />
          <meshStandardMaterial color="#075B42" roughness={0.35} metalness={0.1} />
        </mesh>
        <mesh position={[1.8, 2.7, 0]}>
          <boxGeometry args={[1.05, 0.3, 1.05]} />
          <meshStandardMaterial color="#DCC8AD" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

// Deterministic pseudo-random generator for pure floral cluster generation
function seededRandom(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// Hot-Pink Bougainvillea Floral Clusters cascading over the emerald arch
const BougainvilleaVines = React.memo(function BougainvilleaVines() {
  const flowerRef = useRef();

  const { flowerPetals, sharedAssets } = useMemo(() => {
    const list = [];
    // Generate organic clusters of bougainvillea blooms around the emerald arch
    for (let i = 0; i < 84; i++) {
      const t = i / 84;
      const angle = Math.PI * 0.15 + t * Math.PI * 0.85;
      const radius = 2.45 + (seededRandom(i * 7 + 1) - 0.5) * 0.8;
      const x = -5.8 + Math.cos(angle) * radius + (seededRandom(i * 7 + 2) - 0.5) * 0.4;
      const y = 1.4 + Math.sin(angle) * radius + (seededRandom(i * 7 + 3) - 0.5) * 0.5;
      const z = -1.6 + (seededRandom(i * 7 + 4) - 0.5) * 0.6;
      const scale = 0.08 + seededRandom(i * 7 + 5) * 0.14;
      const isHotPink = seededRandom(i * 7 + 6) > 0.25;
      const rot = [seededRandom(i * 7 + 7) * Math.PI, seededRandom(i * 7 + 8) * Math.PI, 0];
      list.push({ x, y, z, scale, isHotPink, rot });
    }

    const petalGeo = new THREE.DodecahedronGeometry(1, 0);
    const leafGeo = new THREE.BoxGeometry(1, 1, 1);
    const hotPinkMat = new THREE.MeshStandardMaterial({ color: '#F32683', roughness: 0.4, metalness: 0.1 });
    const softRoseMat = new THREE.MeshStandardMaterial({ color: '#E9A5BD', roughness: 0.4, metalness: 0.1 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#0b3e30', roughness: 0.8 });

    return {
      flowerPetals: list,
      sharedAssets: { petalGeo, leafGeo, hotPinkMat, softRoseMat, leafMat }
    };
  }, []);

  useEffect(() => {
    return () => {
      sharedAssets.petalGeo.dispose();
      sharedAssets.leafGeo.dispose();
      sharedAssets.hotPinkMat.dispose();
      sharedAssets.softRoseMat.dispose();
      sharedAssets.leafMat.dispose();
    };
  }, [sharedAssets]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (flowerRef.current) {
      flowerRef.current.position.y = Math.sin(time * 1.5) * 0.02;
    }
  });

  return (
    <group ref={flowerRef}>
      {flowerPetals.map((petal, idx) => (
        <mesh
          key={idx}
          geometry={sharedAssets.petalGeo}
          material={petal.isHotPink ? sharedAssets.hotPinkMat : sharedAssets.softRoseMat}
          position={[petal.x, petal.y, petal.z]}
          scale={petal.scale}
          rotation={petal.rot}
        />
      ))}

      {/* Bougainvillea foliage leaves (Deep emerald green) */}
      {flowerPetals.slice(0, 42).map((petal, idx) => (
        <mesh
          key={`leaf-${idx}`}
          geometry={sharedAssets.leafGeo}
          material={sharedAssets.leafMat}
          position={[petal.x + 0.1, petal.y - 0.08, petal.z - 0.08]}
          scale={[petal.scale * 1.2, petal.scale * 0.7, petal.scale * 0.3]}
          rotation={[0.3, 0.4, 0.5]}
        />
      ))}
    </group>
  );
});

// Scene Camera & Lighting Controller
function SceneController({ mouseRef, pageIndex, onBookClick }) {
  useFrame((state, delta) => {
    const mouse = mouseRef.current;
    // Frame-rate independent smooth camera glide
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, mouse.x * 0.65, 5.5, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 0.4 + mouse.y * 0.35, 5.5, delta);
    state.camera.lookAt(0.3, 0.1, 0);
  });

  return (
    <>

      {/* Golden Hour Sunlight & Atmospheric Lights */}
      <ambientLight intensity={1.2} color="#FFF1E3" />
      
      {/* Warm Golden Hour Sun casting realistic shadows */}
      <directionalLight
        position={[14, 10, 8]}
        intensity={2.8}
        color="#ffe2be"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Sea Horizon Backlight */}
      <directionalLight
        position={[-8, 6, -18]}
        intensity={1.4}
        color="#aae5f5"
      />

      {/* Pink accent bounce light from bougainvillea */}
      <pointLight
        position={[-5, 2.5, 0]}
        intensity={1.8}
        color="#F32683"
        distance={6}
      />

      <ProposalBook
        mouseRef={mouseRef}
        pageIndex={pageIndex}
        onBookClick={onBookClick}
      />
    </>
  );
}

class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.error('Three.js Scene Error:', error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full relative overflow-hidden bg-brand-forest">
          <img
            src="https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=2400&auto=format&fit=crop"
            alt="Mediterranean Vista"
            className="w-full h-full object-cover opacity-60"
          />
        </div>
      );
    }
    return this.props.children;
  }
}

export default function MediterraneanScene({ pageIndex, onBookClick, isVisible = true }) {
  const mouseRef = useRef({ x: 0, y: 0 });
  const [fov, setFov] = useState(42);

  useEffect(() => {
    const updateFov = () => {
      setFov(window.innerWidth < 768 ? 50 : window.innerWidth < 1024 ? 46 : 42);
    };
    updateFov();

    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', updateFov, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', updateFov);
    };
  }, []);

  return (
    <div
  className="w-full h-full relative overflow-hidden cursor-grab active:cursor-grabbing select-none"
  style={{
    backgroundImage: "url('/assets/mediterranean-hero.png')",
    backgroundSize: 'cover',
    backgroundPosition: 'center center',
    backgroundRepeat: 'no-repeat',
  }}
>
      <SceneErrorBoundary>
        <Canvas
  camera={{ position: [0, 0.4, 6.2], fov }}
  frameloop={isVisible ? 'always' : 'never'}
  dpr={[1, 1.75]}
  shadows
  gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
  onCreated={({ gl }) => {
    gl.setClearColor(0x000000, 0);
  }}
>
          <SceneController
            mouseRef={mouseRef}
            pageIndex={pageIndex}
            onBookClick={onBookClick}
          />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
