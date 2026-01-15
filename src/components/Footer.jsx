export default function Footer() {
  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <footer
      style={{
        background: "#0d0d0d",
        color: "#f5f1eb",
        padding: "60px 40px 40px",
        borderTop: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 40,
          alignItems: "center",
        }}
      >
        {/* LEFT */}
        <div>
          <h3 style={{ margin: 0, letterSpacing: "0.05em" }}>
            Moonlight Café
          </h3>

          <p
            style={{
              marginTop: 8,
              opacity: 0.65,
              maxWidth: 360,
            }}
          >
            Crafted coffee and calm moments under soft moonlight.
          </p>
        </div>

        {/* RIGHT LINKS */}
        <div
          style={{
            display: "flex",
            gap: 24,
            fontSize: 14,
            opacity: 0.8,
          }}
        >
          <button onClick={() => scrollTo("top")} style={linkStyle}>
            Home
          </button>
          <button onClick={() => scrollTo("menu-section")} style={linkStyle}>
            Menu
          </button>
          <button onClick={() => scrollTo("about-section")} style={linkStyle}>
            About
          </button>
        </div>
      </div>

      {/* BOTTOM */}
      <div
        style={{
          marginTop: 40,
          paddingTop: 20,
          borderTop: "1px solid rgba(255,255,255,0.08)",
          textAlign: "center",
          fontSize: 13,
          opacity: 0.5,
        }}
      >
        © {new Date().getFullYear()} Moonlight Café. All rights reserved.
      </div>
    </footer>
  );
}

const linkStyle = {
  background: "none",
  border: "none",
  color: "#f5f1eb",
  cursor: "pointer",
  padding: 0,
  fontSize: 14,
  opacity: 0.8,
};
