import { useEffect, useState } from "react";
import Lenis from "@studio-freight/lenis";


import Moon from "./components/Moon";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import Footer from "./components/Footer";
import CartPanel from "./components/Cart/CartPanel";
import Checkout from "./pages/Checkout";

export default function App() {
  const [moonOn, setMoonOn] = useState(true);

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smooth: true });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setCartOpen(true);
  }

  function updateQty(id, delta) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function placeOrder() {
    alert("Order placed successfully!");
    setCart([]);
    setCheckoutOpen(false);
  }

  return (
    <>
      {/* 🌙 TOP RIGHT GLASSY CONTROLS */}
      <div
        style={{
          position: "fixed",
          top: 20,
          right: 20,
          display: "flex",
          gap: 12,
          zIndex: 120,
        }}
      >
        {/* CART */}
        <button
          onClick={() => setCartOpen(true)}
          style={{
            background: "rgba(255,255,255,0.15)",
            color: "#f5f1eb",
            border: "1px solid rgba(255,255,255,0.25)",
            borderRadius: 999,
            padding: "8px 16px",
            cursor: "pointer",
            backdropFilter: "blur(10px)",
            fontWeight: 500,
            boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
          }}
        >
          Cart{" "}
          {cart.length > 0 &&
            `(${cart.reduce((s, i) => s + i.qty, 0)})`}
        </button>

        {/* MOON TOGGLE */}
        <button
          onClick={() => setMoonOn((p) => !p)}
          style={{
            background: "rgba(255,255,255,0.1)",
            color: "#f5f1eb",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 999,
            padding: "8px 16px",
            cursor: "pointer",
            backdropFilter: "blur(10px)",
            fontWeight: 500,
          }}
        >
          {moonOn ? "Moon ON" : "Moon OFF"}
        </button>
      </div>

      {/* 🌕 MOON */}
      <Moon isOn={moonOn} />

      <div id="top"></div>
      <Hero moonOn={moonOn} />

      <div id="menu-section"></div>
      <Menu onAddToCart={addToCart} />

      <div id="about-section"></div>

      <About />

      <Footer />

      
      {/* CART PANEL */}
      <CartPanel
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        updateQty={updateQty}
      />

      {/* CHECKOUT OVERLAY */}
      {checkoutOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            background: "#111",
          }}
        >
          <Checkout cart={cart} onConfirm={placeOrder} />

          <button
            onClick={() => setCheckoutOpen(false)}
            style={{
              position: "fixed",
              top: 20,
              left: 20,
              zIndex: 300,
              background: "rgba(255,255,255,0.15)",
              color: "#f5f1eb",
              border: "1px solid rgba(255,255,255,0.25)",
              borderRadius: 999,
              padding: "8px 14px",
              cursor: "pointer",
              backdropFilter: "blur(8px)",
            }}
          >
            ← Back
          </button>
        </div>
      )}

      {/* GO TO CHECKOUT */}
      {cart.length > 0 && !checkoutOpen && (
        <button
          onClick={() => {
            setCartOpen(false);
            setCheckoutOpen(true);
          }}
          style={{
            position: "fixed",
            bottom: 30,
            right: 30,
            padding: "14px 20px",
            borderRadius: 30,
            background: "#f5f1eb",
            color: "#111",
            border: "none",
            cursor: "pointer",
            fontWeight: 600,
            zIndex: 100,
          }}
        >
          Go to Checkout
        </button>
      )}
      
    </>
  );
}
