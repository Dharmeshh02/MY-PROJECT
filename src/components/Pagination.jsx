import React from "react";
import "./Pagination.css";

function Pagination({ currentPage = 1, totalPages = 1, setCurrentPage }) {

  const buttons = [];

  for (let i = 1; i <= totalPages; i++) {
    buttons.push(i);
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePageData = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="custom-pagination">

      <button
        className="page-btn"
        onClick={handlePrev}
        disabled={currentPage === 1}
      >
        Prev
      </button>

      {buttons.map((page) => (
        <button
          key={page}
          className={currentPage === page ? "active-btn" : "page-btn"}
          onClick={() => handlePageData(page)}
        >
          {page}
        </button>
      ))}

      <button
        className="page-btn"
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        Next
      </button>

    </div>
  );
}

export default Pagination;