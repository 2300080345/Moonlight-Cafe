import { motion } from "framer-motion";

export default function MenuCard({ item, onAdd }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      style={{
        background: "rgba(255,255,255,0.05)",
        borderRadius: 18,
        overflow: "hidden",
        width: 280,
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
      }}
    >
      {/* IMAGE */}
      <div style={{ position: "relative" }}>
        <img
          src={item.image}
          alt={item.name}
          style={{
            width: "100%",
            height: 170,
            objectFit: "cover",
            display: "block",
          }}
        />

        {/* IMAGE OVERLAY */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
          }}
        />
      </div>

      {/* CONTENT */}
      <div style={{ padding: 20 }}>
        <h3 style={{ marginBottom: 6 }}>{item.name}</h3>

        <p
          style={{
            fontSize: 14,
            opacity: 0.75,
            marginBottom: 14,
          }}
        >
          {item.description}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <strong>₹{item.price}</strong>

          <button
            onClick={() => onAdd(item)}
            style={{
              background: "#f5f1eb",
              color: "#111",
              border: "none",
              padding: "8px 16px",
              borderRadius: 20,
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}
