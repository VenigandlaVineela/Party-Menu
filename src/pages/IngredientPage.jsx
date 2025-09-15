// src/pages/IngredientPage.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";

export default function IngredientPage() {
  const { id } = useParams();

  const ingredients = {
    1: ["Cheese", "Tomato", "Dough"],
    2: ["Bun", "Patty", "Lettuce"],
    3: ["Water", "Sugar", "Flavor"],
    4: ["Milk", "Sugar", "Vanilla"]
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🍴 Ingredients for Dish {id}</h2>
      <ul>
        {ingredients[id]?.map((ing, i) => (
          <li key={i}>{ing}</li>
        )) || <p>No ingredients found.</p>}
      </ul>
      <Link to="/">⬅ Back to Menu</Link>
    </div>
  );
}
