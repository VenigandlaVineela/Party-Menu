import React from "react";
import { Search } from "lucide-react"; // install: npm i lucide-react

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-inline">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search..."
      />
      <Search size={18} className="search-icon" />
    </div>
  );
}
