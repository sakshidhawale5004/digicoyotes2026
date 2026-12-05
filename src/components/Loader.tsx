import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader({
  onLoadingComplete,
}: {
  onLoadingComplete?: () => void;
}) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const displayDuration = reduced ? 250 : 1050;

    const timer = window.setTimeout(() => {
      setShow(false);
      if (onLoadingComplete) {
        window.setTimeout(onLoadingComplete, 420);
      }
    }, displayDuration);

    return () => window.clearTimeout(timer);
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="dc-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#090808] text-white select-none pointer-events-auto"
          aria-label="Loading Digital Coyotes"
        >
          {/* Ambient radial copper warmth */}
          <div
            aria-hidden="true"
            className="absolute w-[340px] h-[340px] rounded-full blur-[110px] opacity-25 pointer-events-none"
            style={{
              background: "radial-gradient(circle, #ff5a1f 0%, transparent 70%)",
            }}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="bg-white rounded-2xl px-6 h-20 w-[230px] sm:w-[250px] overflow-hidden flex items-center justify-center shadow-[0_18px_45px_-12px_rgba(255,90,31,0.4)]">
              <img
                src="/LOGOFINAL.png"
                alt="The Digital Coyotes"
                className="w-[210px] h-[210px] max-w-none object-contain"
              />
            </div>
            <p className="mt-4 font-display text-[10px] md:text-[11px] font-medium tracking-[0.28em] uppercase text-white/55">
              Mumbai · Dubai · London · New York
            </p>
          </motion.div>

          <div className="mt-8 w-44 md:w-56 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
            <motion.div
              className="h-full bg-gradient-to-r from-[#ff5a1f] via-[#ff8c42] to-[#ff5a1f] rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
