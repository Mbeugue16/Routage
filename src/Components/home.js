import React, { useState } from "react";
import moviesData from "../data/moviesData";
import Filter from "./Filter";
import MovieList from "./MovieList";
import AddMovie from "./AddMovie";
import "../styles/home.css";


function Home() {
  const [movies, setMovies] = useState(moviesData);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
  );

  return (
    <div className="home" >
      <h1 className="title">Ciné Pathé</h1>

      <Filter
        titleFilter={titleFilter}
        setTitleFilter={setTitleFilter}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
      />

      <AddMovie addMovie={addMovie} />

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default Home;
