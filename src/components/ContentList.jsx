import React from "react";

export default function ContentList({ movies }) {
  return (
    <>
      {movies.map((movie) => (
        <div key={movie.id} className="bg-red-200 rounded-xl">
<h2>title: {movie.title}</h2>
<h2>author: {movie.author}</h2>
<h2>director: {movie.director}</h2>
<h2>rating: {movie.rating}</h2>
{movie.rating < 8 ? "" : <h2>Top rated</h2>}
        </div>
      ))}
    </>
  );
}
