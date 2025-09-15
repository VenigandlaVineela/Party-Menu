// src/components/Filters.jsx
import React from "react";

export default function Filters({ veg, nonVeg, setVeg, setNonVeg }) {
  return (
    <div className="filters">
      <label className="filter-label">
        <input type="checkbox" checked={veg} onChange={e => setVeg(e.target.checked)} />
        <span className="filter-text">Veg</span>
      </label>

      <label className="filter-label" style={{ marginLeft: 12 }}>
        <input type="checkbox" checked={nonVeg} onChange={e => setNonVeg(e.target.checked)} />
        <span className="filter-text">Non-Veg</span>
      </label>
    </div>
  );
}
