import React from "react";

const TablePagination = ({
  pagination,
  totalPages,
  currentPage,
  handlePageChange,
}: any) => {
  return pagination && totalPages > 1 ? (
    <div className="flex justify-end gap-2 mt-4">
      <button
        className="px-3 py-1 border rounded disabled:opacity-50"
        disabled={currentPage === 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        Prev
      </button>
      <span className="px-3 py-1 border rounded">
        Page {currentPage} of {totalPages}
      </span>
      <button
        className="px-3 py-1 border rounded disabled:opacity-50"
        disabled={currentPage === totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        Next
      </button>
    </div>
  ) : (
    <></>
  );
};

export default TablePagination;
