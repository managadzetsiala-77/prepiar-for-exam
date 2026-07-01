import React from "react";

export default function ContentList({ movies }) {
  return (
    <>
      {movies.map((movie) => (
        <div key={movie.id} className="bg-red-200 rounded-xl">
<h2>title: {movies.title}</h2>
<h2>author: {movies.author}</h2>
<h2>director: {movies.director}</h2>
<h2>rating: {movies.rating}</h2>
{movie.rating < 8 ? "" : <h2>Top rated</h2>}
        </div>
      ))}
    </>
  );
}
