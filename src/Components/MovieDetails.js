import React from "react";
import { useParams, Link } from "react-router-dom";
import moviesData from "../data/moviesData";
import "../styles/MovieDetails.css"
//useParams pour Lire paramètres dynamiques de l’URL

const MovieDetails = () => {
  const { id } = useParams();
  const movie = moviesData[id];

  return (
    <div className="movie-details">
      {/*pour le titrage des films */}
      <h1>{movie.title}</h1>
       {/*pour la description  des films */}
      <p>{movie.description}</p>
      {/*pour la bande d'annonce */}
      <iframe
        width="560"
        height="315"
        src={movie.trailerLink}
        title="Trailer"
      ></iframe>

      <br /><br />
    {/* pour le retour sur le home */}
      <Link to="/">⬅ Retour</Link>
    </div>
  );
};

export default MovieDetails;
