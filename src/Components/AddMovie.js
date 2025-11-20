import React, { useState } from "react";

const AddMovie = ({ addMovie }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMovie = {
      title,
      description,
      posterURL,
      rating: Number(rating),
    };
    addMovie(newMovie);

    setTitle("");
    setDescription("");
    setPosterURL("");
    setRating("");
  };

  return (
    <form className="add-movie" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="URL du poster"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Note (0-10)"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        min="0"
        max="10"
        required
      />

      <button type="submit">Ajouter le film</button>
    </form>
  );
};

export default AddMovie;
