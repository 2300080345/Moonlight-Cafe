import CartItem from "./CartItem";

export default function CartPanel({ open, onClose, cart, updateQty }) {
  if (!open) return null;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: 360,
        height: "100vh",
        background: "#111",
        color: "#fff",
        padding: 20,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        boxShadow: "-10px 0 30px rgba(0,0,0,0.6)",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <h2 style={{ margin: 0 }}>Cart</h2>
        <button
          onClick={onClose}
          style={{
            background: "transparent",
            border: "none",
            color: "#fff",
            fontSize: 20,
            cursor: "pointer",
          }}
        >
          ✕
        </button>
      </div>

      {/* ITEMS */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {cart.length === 0 && (
          <p style={{ opacity: 0.7 }}>
            Cart is empty
          </p>
        )}

        {cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            updateQty={updateQty}
          />
        ))}
      </div>

      {/* FOOTER */}
      <div
        style={{
          borderTop: "1px solid #333",
          paddingTop: 16,
        }}
      >
        <div style={{ marginBottom: 12 }}>
          <strong>Total: ₹{total}</strong>
        </div>

        <button
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 6,
            border: "none",
            background: "#f5f1eb",
            color: "#111",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
