import { useState } from "react";
import Background from "./Background";
import MenuGrid from "./Menu/MenuGrid";
import { menuItems } from "../data/menu";

export default function Menu({ onAddToCart }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredItems = menuItems.filter((item) => {
    const matchCategory =
      category === "All" || item.category === category;

    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <Background variant="warm">
      <section id="menu-section">
        <h2>Our Menu</h2>

        {/* FILTERS */}
        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 20,
            flexWrap: "wrap",
          }}
        >
          {["All", "Coffee", "Tea", "Dessert"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={{
                padding: "8px 16px",
                borderRadius: 20,
                border: "none",
                cursor: "pointer",
                background:
                  category === cat
                    ? "#f5f1eb"
                    : "rgba(255,255,255,0.15)",
                color:
                  category === cat ? "#111" : "#f5f1eb",
                fontWeight: 500,
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            marginTop: 20,
            padding: "10px 16px",
            borderRadius: 20,
            border: "1px solid rgba(255,255,255,0.2)",
            background: "rgba(0,0,0,0.3)",
            color: "#f5f1eb",
            width: "100%",
            maxWidth: 320,
          }}
        />

        {/* MENU GRID */}
        <MenuGrid items={filteredItems} onAdd={onAddToCart} />

        {filteredItems.length === 0 && (
          <p style={{ marginTop: 30, opacity: 0.6 }}>
            No items found.
          </p>
        )}
      </section>
    </Background>
  );
}
