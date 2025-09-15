// src/components/SummaryBar.jsx
import React from "react";

export default function SummaryBar({ selectedCount, totalPrice }) {
  return (
    <div
      style={{
        padding: "10px",
        marginTop: "20px",
        backgroundColor: "#f0f0f0",
        borderRadius: "6px",
      }}
    >
      <strong>Selected Dishes:</strong> {selectedCount} |{" "}
      <strong>Total Price:</strong> ₹{totalPrice}
    </div>
  );
}
