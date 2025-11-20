import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie, id }) => {
  return (
    <Link to={`/movie/${id}`} className="movie-card">
      <img src={movie.posterURL} alt={movie.title} />
      <h2>{movie.title}</h2>
      <p>Note : {movie.rating}</p>
    </Link>
  );
};

export default MovieCard;
