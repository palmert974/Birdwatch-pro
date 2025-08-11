// src/components/BirdCard.jsx
import React from "react";

function BirdCard({ bird, onToggleWatched, onDelete }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={bird.image}
        alt={bird.type}
        className="card-img-top"
        style={{ height: "250px", objectFit: "cover" }}
      />
      <div className="card-body d-flex flex-column justify-content-between">
        <h5 className="card-title">
          {bird.type} ({bird.watched ? "Watched" : "Not watched"})
        </h5>
        <p className="card-text">{bird.description}</p>
        <div className="mt-3">
          <button
            onClick={() => onToggleWatched(bird.id)}
            className="btn btn-sm btn-outline-warning me-2"
          >
            {bird.watched ? "Mark as unwatched" : "Mark as watched"}
          </button>
          <button
            onClick={() => onDelete(bird.id)}
            className="btn btn-sm btn-outline-danger"
          >
            Delete bird
          </button>
        </div>
      </div>
    </div>
  );
}

export default BirdCard;
