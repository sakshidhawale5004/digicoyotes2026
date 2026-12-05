import { ComponentType, useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useLocale } from "@/lib/locale";

const ScrollAmbientBackdrop = () => {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.5 });

  const topGlowX = useTransform(smooth, [0, 0.5, 1], ["10%", "-14%", "8%"]);
  const topGlowY = useTransform(smooth, [0, 0.5, 1], ["-8%", "24%", "10%"]);
  const darkBackdropOpacity = useTransform(smooth, [0, 0.72, 0.86, 0.96, 1], [0, 0.03, 0.18, 0.88, 0.96]);
  const gridY = useTransform(smooth, [0, 1], ["0px", "-56px"]);

  return (
    <>
      <motion.div className="absolute inset-0 bg-grid-pattern opacity-35" style={{ y: gridY }} />

      <motion.div
        className="absolute right-[-12%] top-[-8%] w-[580px] h-[580px] rounded-full blur-[130px]"
        style={{
          x: topGlowX,
          y: topGlowY,
          background:
            "radial-gradient(circle, rgba(255,90,31,0.14) 0%, rgba(255,175,110,0.08) 55%, transparent 75%)",
        }}
      />

      <motion.div
        className="absolute inset-0 bg-[#090707]"
        style={{ opacity: darkBackdropOpacity }}
      />
    </>
  );
};

/**
 * Full-page fixed 3D scroll canvas + smooth light-to-dark ambient backdrop.
 * Dynamically loads Three.js / React Three Fiber strictly on the client so
 * static SSR prerendering stays fast and Node-safe.
 */
const ScrollHorizonBg = () => {
  const [mounted, setMounted] = useState(false);
  const [Scene3D, setScene3D] = useState<ComponentType<{ isRtl?: boolean }> | null>(null);
  const { meta } = useLocale();

  useEffect(() => {
    setMounted(true);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let active = true;
    import("./Scroll3DScene")
      .then((mod) => {
        if (active) setScene3D(() => mod.default);
      })
      .catch(() => {
        // Gracefully keep CSS ambient backdrop if WebGL fails to initialize
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FFF9F5]"
    >
      {mounted && <ScrollAmbientBackdrop />}
      {mounted && Scene3D && <Scene3D isRtl={meta.dir === "rtl"} />}
    </div>
  );
};

export default ScrollHorizonBg;
