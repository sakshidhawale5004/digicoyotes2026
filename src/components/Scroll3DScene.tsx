import { Component, ReactNode, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface Scroll3DSceneProps {
  isRtl?: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const StudioEnvironment = () => {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const renderTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = renderTarget.texture;
    scene.environmentIntensity = 0.85;

    return () => {
      scene.environment = null;
      renderTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
};

function interpolateKeyframes(t: number, keys: number[], values: number[]): number {
  if (t <= keys[0]) return values[0];
  const last = keys.length - 1;
  if (t >= keys[last]) return values[last];
  for (let i = 0; i < last; i++) {
    if (t >= keys[i] && t <= keys[i + 1]) {
      const local = (t - keys[i]) / (keys[i + 1] - keys[i]);
      // Smoothstep easing between waypoints
      const eased = local * local * (3 - 2 * local);
      return THREE.MathUtils.lerp(values[i], values[i + 1], eased);
    }
  }
  return values[last];
}

const KineticSculpture = ({ isRtl }: { isRtl: boolean }) => {
  const rootRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const scrollState = useRef({
    targetProgress: 0,
    smoothProgress: 0,
    lastY: 0,
    velocity: 0,
    pointerX: 0,
    pointerY: 0,
  });

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const currentY = window.scrollY || 0;
      const raw = THREE.MathUtils.clamp(currentY / maxScroll, 0, 1);
      const delta = currentY - scrollState.current.lastY;
      scrollState.current.lastY = currentY;
      scrollState.current.targetProgress = raw;
      scrollState.current.velocity = THREE.MathUtils.clamp(
        scrollState.current.velocity + delta * 0.0008,
        -0.45,
        0.45
      );
    };

    const handlePointer = (e: PointerEvent) => {
      scrollState.current.pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      scrollState.current.pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    window.addEventListener("pointermove", handlePointer, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("pointermove", handlePointer);
    };
  }, []);

  const orbitalNodes = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = (i / 6) * Math.PI * 2;
      const radius = i % 2 === 0 ? 2.15 : 2.55;
      return {
        angle,
        radius,
        yOffset: (i % 3 - 1) * 0.35,
      };
    });
  }, []);

  const particlePositions = useMemo(() => {
    const count = 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic golden-spiral distribution so SSR/CSR match and pattern is balanced
      const t = i / count;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 3.1 + (i % 5) * 0.38;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const { size } = useThree();
  const isCompact = size.width < 768;

  useFrame((state, dt) => {
    const clampedDt = Math.min(dt, 0.05);
    const s = scrollState.current;
    s.smoothProgress = THREE.MathUtils.lerp(
      s.smoothProgress,
      s.targetProgress,
      1 - Math.exp(-5.5 * clampedDt)
    );
    s.velocity *= Math.exp(-4.5 * clampedDt);

    const p = s.smoothProgress;
    const time = state.clock.elapsedTime;
    const dirSign = isRtl ? -1 : 1;

    if (rootRef.current) {
      const baseX =
        dirSign *
        interpolateKeyframes(
          p,
          [0, 0.22, 0.48, 0.74, 1],
          [2.05, -2.05, 2.15, -1.8, 0]
        );
      const targetX = isCompact ? dirSign * (0.95 - p * 0.95) : baseX;
      const targetY =
        interpolateKeyframes(p, [0, 0.3, 0.65, 1], [0.1, -0.18, 0.12, 0.04]) +
        Math.sin(time * 0.75) * 0.08;
      const targetZ =
        (isCompact ? -1.4 : 0) + interpolateKeyframes(p, [0, 0.5, 1], [0, -0.6, 0.25]);
      const baseScale = interpolateKeyframes(
        p,
        [0, 0.28, 0.65, 1],
        [1.04, 0.9, 0.95, 1.12]
      );
      const targetScale = isCompact ? baseScale * 0.72 : baseScale;

      rootRef.current.position.set(
        targetX + s.pointerX * 0.18,
        targetY - s.pointerY * 0.14,
        targetZ
      );
      rootRef.current.scale.setScalar(targetScale + Math.abs(s.velocity) * 0.12);

      // Scroll-choreographed rotation + velocity impulse + pointer tilt
      rootRef.current.rotation.y =
        p * Math.PI * 3.1 + time * 0.12 + s.pointerX * 0.22;
      rootRef.current.rotation.x =
        p * Math.PI * 1.15 + s.velocity * 0.65 + s.pointerY * 0.16;
    }

    if (knotRef.current) {
      knotRef.current.rotation.z = time * 0.08 + p * Math.PI * 1.5;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = -time * 0.28 - p * Math.PI * 2;
      coreRef.current.rotation.x = time * 0.18;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = time * 0.14 + p * 2.2;
      const ringExpand = 1 + Math.abs(s.velocity) * 0.15;
      ringARef.current.scale.setScalar(ringExpand);
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z = -time * 0.11 - p * 1.8;
    }

    if (nodesRef.current) {
      nodesRef.current.rotation.y = time * 0.18 + p * Math.PI * 2.4;
      nodesRef.current.rotation.x = Math.sin(time * 0.4) * 0.18;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = -time * 0.04 + p * 0.8;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Main sculpted metallic burnt-orange torus knot */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[1.08, 0.31, 200, 32, 2, 3]} />
        <meshPhysicalMaterial
          color="#ff5a1f"
          metalness={0.58}
          roughness={0.22}
          clearcoat={0.9}
          clearcoatRoughness={0.12}
          reflectivity={0.9}
        />
      </mesh>

      {/* Inner faceted satin-obsidian prism core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.66, 0]} />
        <meshPhysicalMaterial
          color="#1b1614"
          metalness={0.78}
          roughness={0.24}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Precision gimbal ring 1 — warm bronze */}
      <mesh ref={ringARef} rotation={[0.65, 0.25, 0]}>
        <torusGeometry args={[2.05, 0.024, 24, 128]} />
        <meshPhysicalMaterial
          color="#e88a4a"
          metalness={0.85}
          roughness={0.2}
          clearcoat={0.7}
        />
      </mesh>

      {/* Precision gimbal ring 2 — warm graphite */}
      <mesh ref={ringBRef} rotation={[-0.55, 0.78, 0.35]}>
        <torusGeometry args={[2.45, 0.015, 20, 128]} />
        <meshPhysicalMaterial
          color="#3a302c"
          metalness={0.82}
          roughness={0.28}
        />
      </mesh>

      {/* Orbital satellite octahedrons */}
      <group ref={nodesRef}>
        {orbitalNodes.map((node, idx) => (
          <mesh
            key={idx}
            position={[
              Math.cos(node.angle) * node.radius,
              node.yOffset,
              Math.sin(node.angle) * node.radius,
            ]}
          >
            <octahedronGeometry args={[0.095, 0]} />
            <meshPhysicalMaterial
              color={idx % 2 === 0 ? "#ff6d38" : "#27211f"}
              metalness={0.75}
              roughness={0.2}
              clearcoat={0.8}
            />
          </mesh>
        ))}
      </group>

      {/* Subtle ambient spatial constellation */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ff6d38"
          size={0.032}
          transparent
          opacity={0.45}
          depthWrite={false}
        />
      </points>
    </group>
  );
};

const Scroll3DScene = ({ isRtl = false }: Scroll3DSceneProps) => {
  return (
    <CanvasErrorBoundary>
      <div className="absolute inset-0 pointer-events-none opacity-40 md:opacity-90">
        <Canvas
          camera={{ position: [0, 0, 7.6], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <StudioEnvironment />
          <ambientLight intensity={0.45} color="#fff3ea" />
          <directionalLight position={[6, 8, 6]} intensity={2.1} color="#fff7f0" />
          <directionalLight position={[-6, -4, 4]} intensity={1.1} color="#ff7a45" />
          <pointLight position={[0, 3, -4]} intensity={1.4} color="#ff5a1f" />
          <KineticSculpture isRtl={isRtl} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
};

export default Scroll3DScene;
