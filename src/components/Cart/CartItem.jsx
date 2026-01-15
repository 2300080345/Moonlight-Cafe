export default function CartItem({ item, updateQty }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
        paddingBottom: 12,
        borderBottom: "1px solid #333",
        color: "#fff",
      }}
    >
      {/* ITEM INFO */}
      <div>
        <div style={{ fontWeight: "bold" }}>{item.name}</div>
        <div style={{ fontSize: 14, opacity: 0.8 }}>
          ₹{item.price}
        </div>
      </div>

      {/* QTY CONTROLS */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <button
          onClick={() => updateQty(item.id, -1)}
          style={{
            width: 28,
            height: 28,
            borderRadius: 4,
            border: "none",
            background: "#555",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          -
        </button>

        <span>{item.qty}</span>

        <button
          onClick={() => updateQty(item.id, 1)}
          style={{
            width: 28,
            height: 28,
            borderRadius: 4,
            border: "none",
            background: "#555",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}
