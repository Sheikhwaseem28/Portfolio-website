import { motion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useSmoothScroll } from "../context/SmoothScrollContext";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  const { scrollToTop } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.button
      onClick={() => scrollToTop(false)}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
      }}
      transition={{ duration: 0.28 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Back to top"
      className="fixed bottom-8 right-8 z-50 w-11 h-11 rounded-full glass-card border border-champagne/30 flex items-center justify-center text-champagne hover:text-ivory hover:border-champagne transition-colors shadow-xl"
    >
      <FaArrowUp className="text-sm" />
    </motion.button>
  );
};

export default BackToTop;
