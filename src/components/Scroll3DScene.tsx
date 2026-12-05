import { Component, ReactNode, useEffect, useRef } from "react";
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

/**
 * Quiet, architectural hairline orbital sculpture anchored in the outer margin.
 * Reacts smoothly to scroll progress and subtle pointer tilt without competing
 * with foreground typography or cards.
 */
const SubtleOrbitalSculpture = ({ isRtl }: { isRtl: boolean }) => {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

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
        scrollState.current.velocity + delta * 0.0002,
        -0.1,
        0.1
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

  const { size } = useThree();
  const isCompact = size.width < 768;

  useFrame((state, dt) => {
    const clampedDt = Math.min(dt, 0.05);
    const s = scrollState.current;
    s.smoothProgress = THREE.MathUtils.lerp(
      s.smoothProgress,
      s.targetProgress,
      1 - Math.exp(-3.5 * clampedDt)
    );
    s.velocity *= Math.exp(-3.5 * clampedDt);

    const p = s.smoothProgress;
    const time = state.clock.elapsedTime;
    const dirSign = isRtl ? -1 : 1;

    if (rootRef.current) {
      // Keep positioned calmly near the outer margin so headlines and cards stay unobstructed
      const baseX =
        dirSign *
        interpolateKeyframes(p, [0, 0.35, 0.7, 1], [3.05, 2.55, 2.95, 2.65]);
      const targetX = isCompact ? dirSign * 1.45 : baseX;
      const targetY =
        interpolateKeyframes(p, [0, 0.4, 0.75, 1], [0.22, -0.18, 0.14, -0.05]) +
        Math.sin(time * 0.35) * 0.035;
      const targetZ = isCompact ? -2.2 : -1.2;
      const targetScale = isCompact ? 0.62 : 0.92;

      rootRef.current.position.set(
        targetX + s.pointerX * 0.06,
        targetY - s.pointerY * 0.05,
        targetZ
      );
      rootRef.current.scale.setScalar(targetScale);

      rootRef.current.rotation.y = p * Math.PI * 1.15 + time * 0.035 + s.pointerX * 0.07;
      rootRef.current.rotation.x = p * Math.PI * 0.42 + s.velocity * 0.14 + s.pointerY * 0.05;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = time * 0.025 + p * 0.8;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.z = -time * 0.03 - p * 0.65;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = time * 0.04 + p * 0.9;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Hairline outer stone contour */}
      <mesh ref={outerRingRef} rotation={[0.68, 0.25, 0]}>
        <torusGeometry args={[1.82, 0.0055, 12, 160]} />
        <meshBasicMaterial color="#bcae9f" transparent opacity={0.26} />
      </mesh>

      {/* Hairline muted terracotta accent arc */}
      <mesh ref={midRingRef} rotation={[-0.55, 0.78, 0.3]}>
        <torusGeometry args={[1.45, 0.006, 12, 160]} />
        <meshBasicMaterial color="#d98760" transparent opacity={0.28} />
      </mesh>

      {/* Hairline inner ring */}
      <mesh ref={innerRingRef} rotation={[1.05, -0.45, 0.2]}>
        <torusGeometry args={[1.08, 0.0045, 12, 140]} />
        <meshBasicMaterial color="#9e9087" transparent opacity={0.22} />
      </mesh>

      {/* Soft translucent matte pearl core — smooth, zero dark polygon facets */}
      <mesh>
        <sphereGeometry args={[0.68, 48, 48]} />
        <meshStandardMaterial
          color="#efe3da"
          roughness={0.8}
          metalness={0.04}
          transparent
          opacity={0.18}
        />
      </mesh>
    </group>
  );
};

const Scroll3DScene = ({ isRtl = false }: Scroll3DSceneProps) => {
  return (
    <CanvasErrorBoundary>
      <div className="absolute inset-0 pointer-events-none opacity-35 md:opacity-45">
        <Canvas
          camera={{ position: [0, 0, 8.2], fov: 36 }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "low-power",
          }}
        >
          <ambientLight intensity={1.0} color="#fff9f4" />
          <directionalLight position={[5, 6, 5]} intensity={0.75} color="#fff6ef" />
          <directionalLight position={[-4, -4, 3]} intensity={0.3} color="#ffb38a" />
          <SubtleOrbitalSculpture isRtl={isRtl} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
};

export default Scroll3DScene;
