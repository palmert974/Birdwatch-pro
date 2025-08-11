// src/App.jsx
import React from "react";
import BirdList from "./components/BirdList";

function App() {
  return (
    <div className="container py-4">
      <h1 className="mb-4 text-center">🐦 BirdWatch Pro</h1>
      <BirdList />
    </div>
  );
}

export default App;
