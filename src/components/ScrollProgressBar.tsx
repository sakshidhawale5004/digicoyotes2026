import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgressInner = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[70] h-[3px] bg-transparent pointer-events-none"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-[#ff5a1f] via-[#ff8c42] to-[#ff5a1f] shadow-[0_0_12px_rgba(255,90,31,0.75)]"
        style={{ scaleX }}
      />
    </div>
  );
};

const ScrollProgressBar = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  return <ScrollProgressInner />;
};

export default ScrollProgressBar;
