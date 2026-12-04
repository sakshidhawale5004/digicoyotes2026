import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const ScrollHorizonLayers = () => {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });

  // Scroll-reactive motion: sphere + rings shift, scale, tilt, and rotate as user scrolls
  const sphereX = useTransform(smooth, [0, 0.35, 0.7, 1], ["16%", "-18%", "10%", "0%"]);
  const sphereY = useTransform(smooth, [0, 0.35, 0.7, 1], ["-6%", "10%", "-4%", "4%"]);
  const sphereScale = useTransform(smooth, [0, 0.35, 0.7, 1], [0.88, 1.28, 0.96, 1.32]);
  const sphereRotate = useTransform(smooth, [0, 1], [0, 110]);

  // Secondary orbital ring counter-rotates
  const innerRotate = useTransform(smooth, [0, 1], [0, -180]);
  const innerScale = useTransform(smooth, [0, 0.5, 1], [1.08, 0.82, 1.18]);

  // Horizontal accretion beam tilts and stretches across scroll
  const beamRotate = useTransform(smooth, [0, 0.4, 0.75, 1], [-4, 8, -6, 0]);
  const beamScaleX = useTransform(smooth, [0, 0.5, 1], [0.75, 1.15, 1.3]);
  const beamY = useTransform(smooth, [0, 0.5, 1], ["20vh", "48vh", "44vh"]);

  // Bright warm-cream hero at top (0%) -> deepens gradually as user scrolls toward footer (100%)
  const darkTintOpacity = useTransform(smooth, [0, 0.25, 0.65, 1], [0, 0.16, 0.45, 0.78]);
  const lightGifOpacity = useTransform(smooth, [0, 0.35, 0.65], [0.42, 0.28, 0.08]);
  const darkGifOpacity = useTransform(smooth, [0.15, 0.5, 0.85, 1], [0, 0.45, 0.78, 0.92]);
  const gridY = useTransform(smooth, [0, 1], ["0px", "-80px"]);

  return (
    <>
      {/* Smooth dark tint that deepens below the bright hero */}
      <motion.div className="absolute inset-0 bg-[#080606]" style={{ opacity: darkTintOpacity }} />

      {/* Drifting subtle grid */}
      <motion.div className="absolute inset-0 bg-grid-pattern opacity-40" style={{ y: gridY }} />

      {/* Scroll-reactive 3D Particle Sphere GIF (/scroll-horizon-bg.gif) + Eclipse Halo */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{ x: sphereX, y: sphereY, scale: sphereScale, rotate: sphereRotate }}
      >
        <div className="relative w-[400px] h-[400px] sm:w-[540px] sm:h-[540px] md:w-[660px] md:h-[660px]">
          {/* Soft golden-orange outer corona */}
          <div
            className="absolute inset-4 rounded-full blur-[36px] opacity-60"
            style={{
              background:
                "conic-gradient(from 15deg, rgba(255,90,31,0.35), rgba(255,180,90,0.45), rgba(255,90,31,0.12), rgba(255,140,50,0.4), rgba(255,90,31,0.35))",
            }}
          />

          {/* Light-mode GIF layer (inverted & multiplied so black BG becomes invisible on #FFF9F5) */}
          <motion.img
            src="/scroll-horizon-bg.gif"
            alt=""
            className="absolute inset-0 w-full h-full object-contain mix-blend-multiply select-none"
            style={{
              opacity: lightGifOpacity,
              filter: "invert(1) hue-rotate(185deg) saturate(1.9) contrast(1.15)",
            }}
          />

          {/* Dark/twilight luminous GIF layer (screen blend removes black BG as scroll deepens) */}
          <motion.img
            src="/scroll-horizon-bg.gif"
            alt=""
            className="absolute inset-0 w-full h-full object-contain mix-blend-screen select-none"
            style={{
              opacity: darkGifOpacity,
              filter: "hue-rotate(14deg) saturate(1.35) brightness(1.1)",
            }}
          />

          {/* Luminous thin outer eclipse ring */}
          <div
            className="absolute inset-6 rounded-full p-[2px] opacity-65"
            style={{
              background:
                "conic-gradient(from 90deg, rgba(255,120,40,0.8), rgba(255,215,150,0.9), rgba(255,90,31,0.2), rgba(255,165,80,0.8), rgba(255,120,40,0.8))",
              WebkitMask:
                "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 2px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 2px))",
            }}
          />
        </div>
      </motion.div>

      {/* Secondary Counter-Rotating Orbital Ring */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{ x: sphereX, y: sphereY, scale: innerScale, rotate: innerRotate }}
      >
        <div className="w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] md:w-[860px] md:h-[860px] rounded-full border border-dashed border-[#ff5a1f]/25" />
      </motion.div>

      {/* Horizontal Accretion Disk Light Beam */}
      <motion.div
        className="absolute left-[-15%] right-[-15%] h-24 sm:h-32 will-change-transform"
        style={{ top: beamY, rotate: beamRotate, scaleX: beamScaleX }}
      >
        <div
          className="w-full h-full blur-[18px] opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 50%, rgba(255,180,100,0.5) 0%, rgba(255,90,31,0.32) 45%, transparent 80%)",
          }}
        />
        <div
          className="absolute inset-x-[8%] top-1/2 -translate-y-1/2 h-[2px] opacity-75"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,150,70,0.7), rgba(255,235,200,0.95), rgba(255,150,70,0.7), transparent)",
          }}
        />
      </motion.div>
    </>
  );
};

/**
 * Full-page fixed ambient backdrop featuring the animated 3D particle sphere GIF
 * combined with scroll-reactive corona rings and horizon beam.
 * Renders cleanly on SSR without useLayoutEffect warnings and animates smoothly on client scroll.
 */
const ScrollHorizonBg = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FFF9F5]"
    >
      {mounted && <ScrollHorizonLayers />}
    </div>
  );
};

export default ScrollHorizonBg;
