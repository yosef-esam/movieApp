import React, { useState } from "react";
import MoviesGrid from "../components/MoviesGrid";
import Pagination from "../components/Pagination";
import Search from "../components/Search";
function SearchPage() {
  const [page, setPage] = useState(1);
  const totalPages = 10;
  return (
    <>
      <Search />
      <MoviesGrid />
      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    </>
  );
}

export default SearchPage;
