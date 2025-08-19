import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const getVisiblePageNumbers = () => {
    const pageDelta = 2;
    const pageRange = [];
    const pageRangeWithDots = [];

    for (let i = Math.max(2, currentPage - pageDelta); i <= Math.min(totalPages - 1, currentPage + pageDelta); i++) {
      pageRange.push(i);
    }

    if (currentPage - pageDelta > 2) {
      pageRangeWithDots.push(1, '...');
    } else {
      pageRangeWithDots.push(1);
    }

    pageRangeWithDots.push(...pageRange);

    if (currentPage + pageDelta < totalPages - 1) {
      pageRangeWithDots.push('...', totalPages);
    } else {
      pageRangeWithDots.push(totalPages);
    }

    return pageRangeWithDots;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      <button
        className="pagination-btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        ← Previous
      </button>

      <div className="pagination-pages">
        {getVisiblePageNumbers().map((page, index) => (
          <React.Fragment key={index}>
            {page === '...' ? (
              <span className="pagination-dots">...</span>
            ) : (
              <button
                className={`pagination-btn ${page === currentPage ? 'active' : ''}`}
                onClick={() => onPageChange(page as number)}
              >
                {page}
              </button>
            )}
          </React.Fragment>
        ))}
      </div>

      <button
        className="pagination-btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next →
      </button>
    </div>
  );
};

export default Pagination;
