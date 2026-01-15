import MenuCard from "./MenuCard";

export default function MenuGrid({ items, onAdd }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: 32,
        marginTop: 40,
      }}
    >
      {items.map((item) => (
        <MenuCard
          key={item.id}
          item={item}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}
