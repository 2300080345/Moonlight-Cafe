export default function Background({ variant = "dark", children }) {
  const themes = {
    dark: {
      background:
        "radial-gradient(circle at top, #2a2a2a, #0b0b0b)",
    },
    warm: {
      background:
        "linear-gradient(to bottom, #2b1a12, #140c08)",
    },
    light: {
      background:
        "linear-gradient(to bottom, #f7f3ee, #e8dfd4)",
      color: "#111",
    },
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        ...themes[variant],
      }}
    >
      {/* Soft animated glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.12), transparent 60%)",
          animation: "floatGlow 10s ease-in-out infinite alternate",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
}
