import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="
      fixed top-0 left-0 right-0
      h-[3px]
      bg-gradient-to-r
      from-[#39FF14]
      via-[#00ff88]
      to-[#ff7b00]
      origin-left
      z-[999]
      shadow-[0_0_20px_rgba(57,255,20,0.5)]
      "
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;