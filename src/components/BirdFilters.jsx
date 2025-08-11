// src/components/BirdFilters.jsx
import React from "react";

function BirdFilters({ hideWatched, onToggle }) {
  return (
    <div className="text-end mb-3">
      <button className="btn btn-sm btn-outline-primary" onClick={onToggle}>
        {hideWatched ? "Show All Birds" : "Hide Watched"}
      </button>
    </div>
  );
}

export default BirdFilters;
