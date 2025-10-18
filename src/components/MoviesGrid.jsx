
import React from 'react';
import MoviesCard from './MovieCard';
function MoviesGrid() {
  return (
    <section className="movies">
      <h3>Now Playing</h3>
      <div className="movies-grid">
        {Array.from({ length: 10 }).map((_, idx) => (
           <MoviesCard idx={idx}/>
        ))}
      </div>
    </section>
  );
}

export default MoviesGrid;
