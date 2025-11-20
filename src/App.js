import React from "react";
import {Routes, Route, Link } from "react-router-dom";
import "./App.css"
import Home from "./Components/home";
import MovieDetails from "./Components/MovieDetails";

function App() {
  return (
    <div>    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </div>

  );
}

export default App;
