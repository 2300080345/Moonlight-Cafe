import { motion, useScroll, useTransform } from "framer-motion";

export default function Moon({ isOn }) {
  const { scrollYProgress } = useScroll();

  const glowStrength = useTransform(
    scrollYProgress,
    [0, 1],
    isOn ? [0.6, 1] : [0, 0]
  );

  const lightSpread = useTransform(
    scrollYProgress,
    [0, 1],
    isOn ? [300, 420] : [0, 0]
  );

  return (
    <>
      {/* MOON BULB */}
      <motion.div
        animate={{
          opacity: isOn ? 1 : 0,
        }}
        transition={{ duration: 0.6 }}
        style={{
          position: "fixed",
          top: 30,
          left: "50%",
          transform: "translateX(-50%)",
          width: 90,
          height: 90,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 30% 30%, #ffffff, #dcd6cc)",
          boxShadow: "0 0 60px rgba(255,255,255,0.8)",
          zIndex: 6,
          pointerEvents: "none",
        }}
      />

      {/* LIGHT CONE */}
      <motion.div
        style={{
          position: "fixed",
          top: 90,
          left: "50%",
          transform: "translateX(-50%)",
          width: lightSpread,
          height: "100vh",
          background:
            "radial-gradient(circle at top, rgba(255,255,255,0.25), transparent 70%)",
          opacity: glowStrength,
          filter: "blur(40px)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
    </>
  );
}
