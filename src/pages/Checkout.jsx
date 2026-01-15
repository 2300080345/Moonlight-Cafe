export default function Checkout({ cart, onConfirm }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#111",
        color: "#f5f1eb",
        padding: 40,
      }}
    >
      <h1>Checkout</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div style={{ marginTop: 30 }}>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <span>
                  {item.name} × {item.qty}
                </span>
                <span>₹{item.price * item.qty}</span>
              </div>
            ))}
          </div>

          <hr style={{ margin: "30px 0", opacity: 0.2 }} />

          <h3>Total: ₹{total}</h3>

          <button
            onClick={onConfirm}
            style={{
              marginTop: 20,
              padding: "12px 24px",
              borderRadius: 20,
              border: "none",
              background: "#f5f1eb",
              color: "#111",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}
