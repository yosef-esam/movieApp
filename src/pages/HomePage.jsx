import { useState } from "react";
import MoviesGrid from "../components/MoviesGrid";
import Pagination from "../components/Pagination";
import "../App.css";
import SearchHome from "../components/SearchHome";

function Home() {
  const [page, setPage] = useState(1);
  const totalPages = 10;

  return (
    <div className="app">
      <SearchHome />
      <MoviesGrid />
      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    </div>
  );
}

export default Home;
