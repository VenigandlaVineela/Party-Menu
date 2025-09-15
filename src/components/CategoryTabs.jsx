import React from "react";

export default function CategoryTabs({ mealTypes, selectedMeal, onSelect, counts }) {
  return (
    <div className="tabs">
      {mealTypes.map((mt) => (
        <button
          key={mt}
          className={`tab ${mt === selectedMeal ? "active" : ""}`}
          onClick={() => onSelect(mt)}
        >
          {mt} {counts[mt] > 0 ? `(${counts[mt]})` : ""}
        </button>
      ))}
    </div>
  );
}
