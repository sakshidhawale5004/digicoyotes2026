import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import coyoteLogo from "@/assets/logo.png";

const CustomCursorInner = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const isVisibleRef = useRef(false);

  const cursorX = useMotionValue(-120);
  const cursorY = useMotionValue(-120);

  const trailX = useSpring(cursorX, { damping: 24, stiffness: 260, mass: 0.45 });
  const trailY = useSpring(cursorY, { damping: 24, stiffness: 260, mass: 0.45 });

  const velocityX = useVelocity(trailX);
  const tilt = useTransform(velocityX, [-1200, 0, 1200], [-16, 0, 16]);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const active = finePointer && desktop && !reduced;
    setEnabled(active);
    if (!active) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
    };
    const handleMouseEnter = () => {
      isVisibleRef.current = true;
      setIsVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          "a, button, [role='button'], input, textarea, select, label, [data-cursor-hover]"
        )
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    document.body.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden hidden md:block"
    >
      {/* Trailing Digital Coyotes emblem ring with velocity tilt */}
      <motion.div
        className="absolute will-change-transform rounded-full flex items-center justify-center border border-primary/45 bg-white/85 backdrop-blur-sm shadow-[0_6px_20px_-4px_rgba(255,90,31,0.35)]"
        style={{
          x: trailX,
          y: trailY,
          rotate: tilt,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovering ? 46 : 36,
          height: isHovering ? 46 : 36,
          scale: isClicking ? 0.84 : 1,
          borderColor: isHovering ? "rgba(255, 90, 31, 0.9)" : "rgba(255, 90, 31, 0.45)",
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      >
        <img
          src={coyoteLogo}
          alt=""
          className={`object-contain select-none transition-all duration-150 ${
            isHovering ? "w-6 h-6" : "w-5 h-5"
          }`}
        />
      </motion.div>

      {/* Crisp zero-lag anchor dot */}
      <motion.div
        className="absolute rounded-full bg-primary shadow-[0_0_8px_rgba(255,90,31,0.85)]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovering ? 4 : 5,
          height: isHovering ? 4 : 5,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
};

const CustomCursor = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  return <CustomCursorInner />;
};

export default CustomCursor;
