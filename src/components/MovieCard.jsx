import React from "react";

function MovieCard({ idx }) {
  return (
    <div>
      <div className="poster"></div>
      <div className="info">
        <h4>Movie Title {idx + 1}</h4>
        <p>Release Date</p>
      </div>
    </div>
  );
}

export default MovieCard;
