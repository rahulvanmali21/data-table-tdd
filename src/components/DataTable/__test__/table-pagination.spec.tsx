import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
// import TablePagination from "./table-pagination";
import { vi } from "vitest";
import TablePagination from "../TablePagination";

describe("TablePagination", () => {
  it("does not render if pagination is false", () => {
    render(
      <TablePagination
        pagination={false}
        totalPages={3}
        currentPage={1}
        handlePageChange={vi.fn()}
      />
    );
    expect(screen.queryByText(/Page/)).not.toBeInTheDocument();
  });

  it("does not render if totalPages <= 1", () => {
    render(
      <TablePagination
        pagination={true}
        totalPages={1}
        currentPage={1}
        handlePageChange={vi.fn()}
      />
    );
    expect(screen.queryByText(/Page/)).not.toBeInTheDocument();
  });

  it("renders correctly when pagination is true and totalPages > 1", () => {
    render(
      <TablePagination
        pagination={true}
        totalPages={3}
        currentPage={1}
        handlePageChange={vi.fn()}
      />
    );
    expect(screen.getByText("Page 1 of 3")).toBeInTheDocument();
    expect(screen.getByText("Prev")).toBeDisabled();
    expect(screen.getByText("Next")).not.toBeDisabled();
  });

  it("calls handlePageChange with previous page when clicking Prev", () => {
    const handlePageChange = vi.fn();
    render(
      <TablePagination
        pagination={true}
        totalPages={3}
        currentPage={2}
        handlePageChange={handlePageChange}
      />
    );

    fireEvent.click(screen.getByText("Prev"));
    expect(handlePageChange).toHaveBeenCalledWith(1);
  });

  it("calls handlePageChange with next page when clicking Next", () => {
    const handlePageChange = vi.fn();
    render(
      <TablePagination
        pagination={true}
        totalPages={3}
        currentPage={2}
        handlePageChange={handlePageChange}
      />
    );

    fireEvent.click(screen.getByText("Next"));
    expect(handlePageChange).toHaveBeenCalledWith(3);
  });

  it("disables Next button on last page", () => {
    render(
      <TablePagination
        pagination={true}
        totalPages={3}
        currentPage={3}
        handlePageChange={vi.fn()}
      />
    );

    expect(screen.getByText("Next")).toBeDisabled();
  });
});
