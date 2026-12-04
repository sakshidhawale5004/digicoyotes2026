import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const ScrollHorizonLayers = () => {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.5 });

  // Stage 1 (0-25%): Bright warm-cream light canvas with soft apricot glow
  // Stage 2 (25-68%): Subtle drifting architectural light rings on clean light backdrop
  // Stage 3 (68-100%): Smoothly deepens behind Process/Footer where the true un-inverted glowing GIF emerges
  const topGlowX = useTransform(smooth, [0, 0.5, 1], ["12%", "-15%", "8%"]);
  const topGlowY = useTransform(smooth, [0, 0.5, 1], ["-10%", "25%", "10%"]);
  const orbitRotate = useTransform(smooth, [0, 1], [0, 90]);
  const orbitScale = useTransform(smooth, [0, 0.5, 1], [0.9, 1.15, 1.05]);

  const darkBackdropOpacity = useTransform(smooth, [0, 0.45, 0.72, 1], [0, 0.04, 0.55, 0.9]);
  const gifOpacity = useTransform(smooth, [0, 0.55, 0.78, 1], [0, 0.08, 0.65, 0.9]);
  const gifScale = useTransform(smooth, [0.5, 1], [0.9, 1.12]);
  const gridY = useTransform(smooth, [0, 1], ["0px", "-60px"]);

  return (
    <>
      {/* Subtle architectural grid on bright cream canvas */}
      <motion.div className="absolute inset-0 bg-grid-pattern opacity-35" style={{ y: gridY }} />

      {/* Clean drifting warm-peach atmospheric glow for light sections */}
      <motion.div
        className="absolute right-[-12%] top-[-8%] w-[620px] h-[620px] rounded-full blur-[140px]"
        style={{
          x: topGlowX,
          y: topGlowY,
          background: "radial-gradient(circle, rgba(255,90,31,0.14) 0%, rgba(255,175,110,0.08) 55%, transparent 75%)",
        }}
      />

      {/* Minimalist subtle orbital arc visible during mid-page scroll */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ rotate: orbitRotate, scale: orbitScale }}
      >
        <div className="w-[760px] h-[760px] rounded-full border border-[#ff5a1f]/[0.08]" />
      </motion.div>

      {/* Smooth dark backdrop transition for lower sections & footer */}
      <motion.div
        className="absolute inset-0 bg-[#070506]"
        style={{ opacity: darkBackdropOpacity }}
      />

      {/* True un-inverted glowing 3D particle sphere GIF (blooms cleanly on dark lower canvas via screen blend + soft radial mask) */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{ opacity: gifOpacity, scale: gifScale }}
      >
        <div
          className="w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] md:w-[740px] md:h-[740px]"
          style={{
            WebkitMaskImage: "radial-gradient(circle, #000 42%, transparent 72%)",
            maskImage: "radial-gradient(circle, #000 42%, transparent 72%)",
          }}
        >
          <img
            src="/scroll-horizon-bg.gif"
            alt=""
            className="w-full h-full object-contain mix-blend-screen select-none"
            style={{ filter: "hue-rotate(14deg) saturate(1.3)" }}
          />
        </div>
      </motion.div>
    </>
  );
};

/**
 * Full-page fixed ambient backdrop: clean bright cream at hero, evolving smoothly
 * into the glowing 3D particle sphere as the user scrolls toward the lower sections.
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
