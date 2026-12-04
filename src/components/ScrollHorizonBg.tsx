import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const ScrollHorizonLayers = () => {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });

  // Eclipse ring transforms across scroll milestones (0 -> 0.35 -> 0.7 -> 1.0)
  const ringScale = useTransform(smooth, [0, 0.35, 0.7, 1], [0.85, 1.25, 0.95, 1.35]);
  const ringX = useTransform(smooth, [0, 0.35, 0.7, 1], ["14%", "-18%", "10%", "0%"]);
  const ringY = useTransform(smooth, [0, 0.35, 0.7, 1], ["-8%", "12%", "-4%", "6%"]);
  const ringRotate = useTransform(smooth, [0, 1], [0, 140]);

  // Secondary orbital ring counter-rotates & shifts differently so design evolves on scroll
  const innerRotate = useTransform(smooth, [0, 1], [0, -180]);
  const innerScale = useTransform(smooth, [0, 0.5, 1], [1.1, 0.78, 1.15]);

  // Horizontal accretion beam tilts and stretches across scroll
  const beamRotate = useTransform(smooth, [0, 0.4, 0.75, 1], [-4, 8, -6, 0]);
  const beamScaleX = useTransform(smooth, [0, 0.5, 1], [0.75, 1.15, 1.3]);
  const beamY = useTransform(smooth, [0, 0.5, 1], ["18vh", "48vh", "42vh"]);

  // Bright warm-cream at hero -> amber glow mid-page -> deep warm eclipse near bottom
  const darkTintOpacity = useTransform(smooth, [0, 0.28, 0.68, 1], [0, 0.14, 0.32, 0.72]);
  const coreOpacity = useTransform(smooth, [0, 0.35, 0.75, 1], [0.18, 0.45, 0.7, 0.95]);
  const gridY = useTransform(smooth, [0, 1], ["0px", "-80px"]);

  return (
    <>
      <motion.div className="absolute inset-0 bg-[#090707]" style={{ opacity: darkTintOpacity }} />

      <motion.div className="absolute inset-0 bg-grid-pattern opacity-45" style={{ y: gridY }} />

      {/* Primary Eclipse / Corona Ring */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{ x: ringX, y: ringY, scale: ringScale, rotate: ringRotate }}
      >
        <div className="relative w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] md:w-[680px] md:h-[680px]">
          <div
            className="absolute inset-0 rounded-full blur-[34px]"
            style={{
              background:
                "conic-gradient(from 15deg, rgba(255,90,31,0.45), rgba(255,180,90,0.55), rgba(255,90,31,0.18), rgba(255,140,50,0.5), rgba(255,90,31,0.45))",
            }}
          />

          <div
            className="absolute inset-4 rounded-full p-[3px]"
            style={{
              background:
                "conic-gradient(from 90deg, rgba(255,120,40,0.9), rgba(255,215,150,0.95), rgba(255,90,31,0.25), rgba(255,165,80,0.85), rgba(255,120,40,0.9))",
              WebkitMask:
                "radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 4px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 4px))",
            }}
          />

          <motion.div
            className="absolute inset-[28px] rounded-full shadow-[inset_0_0_60px_rgba(255,90,31,0.35)]"
            style={{
              opacity: coreOpacity,
              background:
                "radial-gradient(circle at 50% 50%, #090605 58%, rgba(255,90,31,0.32) 88%, transparent 100%)",
            }}
          />
        </div>
      </motion.div>

      {/* Secondary Counter-Rotating Dashed Orbital Ring */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{ x: ringX, y: ringY, scale: innerScale, rotate: innerRotate }}
      >
        <div className="w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] md:w-[860px] md:h-[860px] rounded-full border border-dashed border-[#ff5a1f]/25" />
      </motion.div>

      {/* Horizontal Accretion Disk Light Beam */}
      <motion.div
        className="absolute left-[-15%] right-[-15%] h-24 sm:h-32 will-change-transform"
        style={{ top: beamY, rotate: beamRotate, scaleX: beamScaleX }}
      >
        <div
          className="w-full h-full blur-[18px] opacity-65"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 50%, rgba(255,180,100,0.55) 0%, rgba(255,90,31,0.35) 45%, transparent 80%)",
          }}
        />
        <div
          className="absolute inset-x-[8%] top-1/2 -translate-y-1/2 h-[2px] opacity-80"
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
 * Full-page fixed ambient backdrop inspired by an orange-gold eclipse & horizon beam.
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
