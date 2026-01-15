import { motion } from "framer-motion";
import Background from "./Background";

export default function Hero({ moonOn = true }) {
  function scrollToMenu() {
    const menu = document.getElementById("menu-section");
    if (menu) menu.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <Background variant="dark">
      <section
        style={{
          minHeight: "100vh",
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          alignItems: "center",
          padding: "0 80px",
          position: "relative",
        }}
      >
        {/* LEFT CONTENT */}
        <motion.div
          animate={{ opacity: moonOn ? 1 : 0.6 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{
              fontSize: "clamp(3rem, 6vw, 5rem)",
              letterSpacing: "0.04em",
            }}
          >
            Moonlight Café
          </motion.h1>

          <p
            style={{
              marginTop: 16,
              maxWidth: 420,
              opacity: 0.75,
            }}
          >
            Fresh coffee. Calm vibes.  
            Crafted slowly under soft moonlight.
          </p>

          {/* CTA */}
          <motion.button
            onClick={scrollToMenu}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            style={{
              marginTop: 32,
              padding: "14px 28px",
              borderRadius: 999,
              border: "none",
              background: "#f5f1eb",
              color: "#111",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
            }}
          >
            Explore Menu
          </motion.button>
        </motion.div>

        {/* RIGHT VISUAL DEPTH */}
        <motion.div
          animate={{ opacity: moonOn ? 1 : 0.3 }}
          transition={{ duration: 0.6 }}
          style={{ position: "relative", height: 400 }}
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at center, rgba(255,255,255,0.12), transparent 60%)",
              filter: "blur(40px)",
            }}
          />
        </motion.div>

        {/* SCROLL HINT */}
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          style={{
            position: "absolute",
            bottom: 30,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 14,
            opacity: 0.6,
          }}
        >
          ↓ Scroll to explore
        </motion.div>
      </section>
    </Background>
  );
}
