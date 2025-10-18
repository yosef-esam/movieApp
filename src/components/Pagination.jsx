function Pagination({ page, setPage, totalPages }) {
  return (
    <div className="pagination">
      {Array.from({ length: totalPages }).map((_, idx) => (
        <button
          key={idx}
          onClick={() => setPage(idx + 1)}
          className={page === idx + 1 ? "active" : ""}
        >
          {idx + 1}
        </button>
      ))}
    </div>
  );
}

export default Pagination;
