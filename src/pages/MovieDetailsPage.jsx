export default function MovieDetailsPage() {
  return (
    <div className="page">
      <div className="container">
        <div className="movie-details">
          <img
            className="poster"
            src="public/download.jpg"
            alt="Interstellar Poster"
          />
          <div className="details">
            <h2>
              Black Widow <p className="stars">⭐⭐⭐⭐☆</p>
            </h2>
            <p className="year">2014 • Sci-Fi</p>
            <p>
              A team of explorers travel through a wormhole in space in an
              attempt to ensure humanity's survival. Directed by Christopher
              Nolan, starring Matthew McConaughey and Anne Hathaway.
            </p>
            <button className="btn">Add to Watchlist 🖤</button>
          </div>
        </div>
      </div>

      <div className="recommendations">
        <h3>Recommended Movies</h3>
        <div className="movies-grid">
          <div className="movie-card">
            <img src="public/download.jpg" alt="Wonder Woman" />
            <p>Wonder Woman 1984</p>
          </div>
          <div className="movie-card">
            <img src="public/download.jpg" alt="Fight Club" />
            <p>Fight Club</p>
          </div>
          <div className="movie-card">
            <img src="public/download.jpg" alt="Spirited Away" />
            <p>Spirited Away</p>
          </div>
          <div className="movie-card">
            <img src="public/download.jpg" alt="Spirited Away" />
            <p>Spirited Away</p>
          </div>
          <div className="movie-card">
            <img src="public/download.jpg" alt="Spirited Away" />
            <p>Spirited Away</p>
          </div>
        </div>
      </div>
    </div>
  );
}
