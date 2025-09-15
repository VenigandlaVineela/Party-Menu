// src/components/DishCard.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function DishCard({ dish, isSelected, toggleSelect }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`dish-card horizontal`}>

      {/* LEFT: IMAGE */}
      <div className="dish-media">
        {dish.image ? (
          <img src={dish.image} alt={dish.name} className="dish-image" />
        ) : (
          <div className="dish-image dish-placeholder">{dish.name}</div>
        )}
      </div>

      {/* RIGHT: DETAILS */}
      <div className="dish-content">
        <div className="dish-head">
          <h4>{dish.name}</h4>
          <div className={`type ${dish.type === "VEG" ? "veg" : "non-veg"}`}>
            {dish.type === "VEG" ? "Veg" : "Non-Veg"}
          </div>
        </div>

        <p className="short-desc">
          {open ? dish.description : (dish.description.length > 120 ? dish.description.slice(0, 120) + "…" : dish.description)}
        </p>

        {/* Read more / less */}
        <button className="read-more-btn" onClick={() => setOpen(prev => !prev)}>
          {open ? "Read less" : "Read more"}
        </button>

        {/* Ingredients shown when expanded */}
        {open && (
          <div className="ingredients">
            <h5>Ingredients</h5>
            <ul>
              {dish.ingredients.map((it, i) => (
                <li key={i}>{it.name} — {it.qty}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions: Add/Remove + Ingredient page */}
        <div className="actions">
          <button className={`select-btn ${isSelected ? "remove" : "add"}`} onClick={() => toggleSelect(dish.id)}>
            {isSelected ? "Remove" : "Add"}
          </button>

          <Link to={`/ingredient/${dish.id}`} className="ingredient-link">
            Ingredient
          </Link>
        </div>
      </div>
    </div>
  );
}
