// src/components/DishList.jsx
import React from "react";
import DishCard from "./DishCard";

export default function DishList({ dishes, selectedIds, toggleSelect }) {
  if (!dishes || dishes.length === 0) {
    return <p style={{ color: "#666" }}>No dishes found.</p>;
  }

  return (
    <div className="dish-list-vertical">
      {dishes.map(d => (
        <DishCard
          key={d.id}
          dish={d}
          isSelected={selectedIds.has ? selectedIds.has(d.id) : false}
          toggleSelect={toggleSelect}
        />
      ))}
    </div>
  );
}
