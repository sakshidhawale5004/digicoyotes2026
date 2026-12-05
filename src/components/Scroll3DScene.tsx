import { Component, ReactNode, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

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

function interpolateKeyframes(t: number, keys: number[], values: number[]): number {
  if (t <= keys[0]) return values[0];
  const last = keys.length - 1;
  if (t >= keys[last]) return values[last];
  for (let i = 0; i < last; i++) {
    if (t >= keys[i] && t <= keys[i + 1]) {
      const local = (t - keys[i]) / (keys[i + 1] - keys[i]);
      const eased = local * local * (3 - 2 * local);
      return THREE.MathUtils.lerp(values[i], values[i + 1], eased);
    }
  }
  return values[last];
}

const SubtleArchitecturalPrism = ({ isRtl }: { isRtl: boolean }) => {
  const rootRef = useRef<THREE.Group>(null);
  const outerShellRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);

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
        scrollState.current.velocity + delta * 0.00035,
        -0.18,
        0.18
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

  const orbitalMarkers = useMemo(() => {
    return Array.from({ length: 3 }, (_, i) => {
      const angle = (i / 3) * Math.PI * 2;
      return {
        x: Math.cos(angle) * 2.1,
        y: (i - 1) * 0.25,
        z: Math.sin(angle) * 2.1,
      };
    });
  }, []);

  const { size } = useThree();
  const isCompact = size.width < 768;

  useFrame((state, dt) => {
    const clampedDt = Math.min(dt, 0.05);
    const s = scrollState.current;
    s.smoothProgress = THREE.MathUtils.lerp(
      s.smoothProgress,
      s.targetProgress,
      1 - Math.exp(-4.0 * clampedDt)
    );
    s.velocity *= Math.exp(-4.0 * clampedDt);

    const p = s.smoothProgress;
    const time = state.clock.elapsedTime;
    const dirSign = isRtl ? -1 : 1;

    if (rootRef.current) {
      // Drift softly along page flanks so headings remain calm and unobstructed
      const baseX =
        dirSign *
        interpolateKeyframes(
          p,
          [0, 0.28, 0.55, 0.8, 1],
          [2.45, -2.35, 2.45, -2.1, 0.6]
        );
      const targetX = isCompact ? dirSign * (1.1 - p * 0.8) : baseX;
      const targetY =
        interpolateKeyframes(p, [0, 0.35, 0.7, 1], [0.1, -0.15, 0.12, 0.0]) +
        Math.sin(time * 0.45) * 0.06;
      const targetZ = isCompact ? -1.8 : -0.4;
      const baseScale = interpolateKeyframes(
        p,
        [0, 0.35, 0.7, 1],
        [0.95, 0.88, 0.92, 0.98]
      );
      const targetScale = isCompact ? baseScale * 0.68 : baseScale;

      rootRef.current.position.set(
        targetX + s.pointerX * 0.1,
        targetY - s.pointerY * 0.08,
        targetZ
      );
      rootRef.current.scale.setScalar(targetScale);

      // Slow, meditative scroll-reactive rotation
      rootRef.current.rotation.y =
        p * Math.PI * 1.85 + time * 0.05 + s.pointerX * 0.12;
      rootRef.current.rotation.x =
        p * Math.PI * 0.65 + s.velocity * 0.25 + s.pointerY * 0.08;
    }

    if (outerShellRef.current) {
      outerShellRef.current.rotation.z = time * 0.03 + p * Math.PI * 0.7;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -time * 0.09 - p * Math.PI * 1.1;
      innerCoreRef.current.rotation.x = time * 0.06;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = time * 0.06 + p * 1.2;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z = -time * 0.045 - p * 0.9;
    }

    if (nodesRef.current) {
      nodesRef.current.rotation.y = time * 0.07 + p * Math.PI * 1.2;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Delicate geodesic wireframe shell */}
      <mesh ref={outerShellRef}>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshBasicMaterial
          color="#d96b38"
          wireframe
          transparent
          opacity={0.44}
        />
      </mesh>

      {/* Soft translucent matte ceramic core */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[0.88, 0]} />
        <meshStandardMaterial
          color="#ecc7b0"
          roughness={0.58}
          metalness={0.12}
          transparent
          opacity={0.52}
        />
      </mesh>

      {/* Hairline orbital ring 1 */}
      <mesh ref={ringARef} rotation={[0.72, 0.28, 0]}>
        <torusGeometry args={[2.1, 0.011, 16, 128]} />
        <meshBasicMaterial color="#cf6532" transparent opacity={0.4} />
      </mesh>

      {/* Hairline orbital ring 2 */}
      <mesh ref={ringBRef} rotation={[-0.58, 0.82, 0.35]}>
        <torusGeometry args={[2.48, 0.008, 16, 128]} />
        <meshBasicMaterial color="#665b55" transparent opacity={0.32} />
      </mesh>

      {/* Minimal orbital accent markers */}
      <group ref={nodesRef}>
        {orbitalMarkers.map((pos, idx) => (
          <mesh key={idx} position={[pos.x, pos.y, pos.z]}>
            <octahedronGeometry args={[0.055, 0]} />
            <meshBasicMaterial color="#e0672b" transparent opacity={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const Scroll3DScene = ({ isRtl = false }: Scroll3DSceneProps) => {
  return (
    <CanvasErrorBoundary>
      <div className="absolute inset-0 pointer-events-none opacity-65 md:opacity-85">
        <Canvas
          camera={{ position: [0, 0, 7.8], fov: 40 }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "low-power",
          }}
        >
          <ambientLight intensity={0.9} color="#fff7f0" />
          <directionalLight position={[5, 6, 5]} intensity={0.85} color="#fff4eb" />
          <directionalLight position={[-4, -4, 3]} intensity={0.4} color="#ff8547" />
          <SubtleArchitecturalPrism isRtl={isRtl} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
};

export default Scroll3DScene;
