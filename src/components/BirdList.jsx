import React, { useState } from "react";
import { birdData } from "../assets/data/BirdData";
import BirdCard from "./BirdCard";

function BirdList() {
  const [birds, setBirds] = useState(birdData);
  const [hideWatched, setHideWatched] = useState(false);

  // Toggle watched status
  function toggleWatched(id) {
    const updatedBirds = birds.map((bird) =>
      bird.id === id ? { ...bird, watched: !bird.watched } : bird
    );
    setBirds(updatedBirds);
  }

  // Delete bird
  function deleteBird(id) {
    const updatedBirds = birds.filter((bird) => bird.id !== id);
    setBirds(updatedBirds);
  }

  // Filtered list
  const displayedBirds = hideWatched
    ? birds.filter((bird) => !bird.watched)
    : birds;

  return (
    <div className="container mt-4">
      <div className="text-end mb-3">
        <button
          className="btn btn-sm btn-outline-primary"
          onClick={() => setHideWatched((prev) => !prev)}
        >
          {hideWatched ? "Show All Birds" : "Hide Watched"}
        </button>
      </div>

      <div className="row">
        {displayedBirds.map((bird) => (
          // 🛠️ Changed from col-md-4 (3 per row) to col-md-6 (2 per row)
          <div className="col-md-6 mb-4" key={bird.id}>
            <BirdCard
              bird={bird}
              onToggleWatched={toggleWatched}
              onDelete={deleteBird}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default BirdList;
