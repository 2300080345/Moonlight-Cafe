export default function About() {
  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "120px 80px",
        color: "#f5f1eb",
        background: "linear-gradient(#111, #0d0d0d)",
      }}
    >
      {/* TITLE */}
      <h2
        style={{
          fontSize: "clamp(2.2rem, 4vw, 3rem)",
          letterSpacing: "0.05em",
        }}
      >
        About Moonlight Café
      </h2>

      {/* DESCRIPTION */}
      <p
        style={{
          marginTop: 20,
          maxWidth: 560,
          opacity: 0.75,
          lineHeight: 1.6,
        }}
      >
        Moonlight Café was created as a quiet escape from the noise of the
        city. We believe great coffee is best enjoyed slowly — under soft
        lights, calm music, and a peaceful atmosphere.
      </p>

      {/* DIVIDER */}
      <div
        style={{
          margin: "60px 0",
          height: 1,
          width: 120,
          background: "rgba(255,255,255,0.15)",
        }}
      />

      {/* FEATURES */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 40,
          maxWidth: 900,
        }}
      >
        <Feature
          title="Handcrafted Coffee"
          text="Every cup is prepared with care using carefully selected beans."
          icon="☕"
        />

        <Feature
          title="Calm Ambience"
          text="A space designed for comfort, conversation, and quiet moments."
          icon="🌙"
        />

        <Feature
          title="Fresh Ingredients"
          text="Only fresh milk, natural flavors, and quality ingredients."
          icon="🌿"
        />
      </div>
    </section>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div
      style={{
        padding: 24,
        borderRadius: 16,
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div style={{ fontSize: 28 }}>{icon}</div>

      <h4 style={{ marginTop: 16 }}>{title}</h4>

      <p style={{ marginTop: 8, opacity: 0.7, lineHeight: 1.5 }}>
        {text}
      </p>
    </div>
  );
}
