import { motion } from "framer-motion";

export default function MenuItem({ title, price }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -12, scale: 1.05 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(6px)",
        padding: 30,
        borderRadius: 14,
        width: 220,
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
      }}
    >
      <h3>{title}</h3>
      <p>{price}</p>
    </motion.div>
  );
}
