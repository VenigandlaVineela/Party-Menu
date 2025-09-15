import React, { useState, useMemo } from "react";
import { dishes } from "../data/dishes";
import CategoryTabs from "../components/CategoryTabs";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import DishList from "../components/DishList";
import SummaryBar from "../components/SummaryBar";

export default function MenuPage() {
  const MEALS = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

  const [selectedMeal, setSelectedMeal] = useState("MAIN COURSE");
  const [veg, setVeg] = useState(false);
  const [nonVeg, setNonVeg] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState(new Set());

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const s = new Set(prev);
      if (s.has(id)) s.delete(id);
      else s.add(id);
      return s;
    });
  };

 const filtered = useMemo(() => {
  const q = search.trim().toLowerCase();

  return dishes.filter((d) => {
    // if search is active, ignore selectedMeal filter
    if (!q && d.mealType !== selectedMeal) return false;

    // match veg/non-veg
    if (!veg && !nonVeg) {
      // no restriction
    } else {
      if (d.type.toLowerCase() === "veg" && !veg) return false;
      if (d.type.toLowerCase() === "non-veg" && !nonVeg) return false;
    }

    // match search
    if (q && !d.name.toLowerCase().includes(q)) return false;

    return true;
  });
}, [selectedMeal, veg, nonVeg, search]);


  const counts = useMemo(() => {
    const c = { STARTER: 0, "MAIN COURSE": 0, DESSERT: 0, SIDES: 0 };
    dishes.forEach((d) => {
      if (selectedIds.has(d.id)) c[d.mealType]++;
    });
    return c;
  }, [selectedIds]);

  return (
    <div className="menu-container">
<h1 className="menu-title">Party Menu Selection</h1>

      {/* Tabs + Search in one line */}
      <div className="menu-header">
        <CategoryTabs
          mealTypes={MEALS}
          selectedMeal={selectedMeal}
          onSelect={setSelectedMeal}
          counts={counts}
        />
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* veg / non-veg filters */}
      <Filters veg={veg} nonVeg={nonVeg} setVeg={setVeg} setNonVeg={setNonVeg} />

      {/* dish cards */}
      <DishList dishes={filtered} selectedIds={selectedIds} toggleSelect={toggleSelect} />

      {/* summary bar */}
      <SummaryBar selectedCount={selectedIds.size} totalPrice={selectedIds.size * 100} />
    </div>
  );
}
