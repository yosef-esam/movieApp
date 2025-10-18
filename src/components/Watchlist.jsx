import MovieCard from "./Moviecard";

function Watchlist() {
  return (
    <div className="watchlist-page">
      <h1>Watch list</h1>
      <div className="movies-grid-fav">
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
      </div>
    </div>
  );
}

export default Watchlist;
