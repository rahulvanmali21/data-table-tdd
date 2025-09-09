import { useMemo, useState } from "react";
import type { DataTableProps, Column } from "../types";
import TablePagination from "./TablePagination";
import { TableRow } from "./TableRow";
import TableHead from "./TableHead";
import TableCell from "./TableCell";


const paginationMode = "client";
function DataTable<T extends object>(props: DataTableProps<T>) {
  const { columns, data, pagination = false, rowsPerPage = 5 } = props;

  const [currentPage, setCurrentPage] = useState(1);

  const [sortConfig, setSortConfig] = useState<{
    key: keyof T | null;
    direction: "asc" | "desc";
  }>({ key: null, direction: "asc" });

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return data;

    const column = columns.find((col) => col.id === sortConfig.key);
    if (!column) return data;

    const type = column.type || "string"; // default to string

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key!];
      const bValue = b[sortConfig.key!];

      if (type === "number") {
        return sortConfig.direction === "asc"
          ? (aValue as number) - (bValue as number)
          : (bValue as number) - (aValue as number);
      }

      if (type === "date") {
        return sortConfig.direction === "asc"
          ? new Date(aValue as string).getTime() - new Date(bValue as string).getTime()
          : new Date(bValue as string).getTime() - new Date(aValue as string).getTime();
      }

      // default string sort
      return sortConfig.direction === "asc"
        ? String(aValue).localeCompare(String(bValue))
        : String(bValue).localeCompare(String(aValue));
    });
  }, [data, sortConfig, columns]); 

  // Client-side pagination
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedData = pagination
    ? paginationMode === "client"
      ? sortedData.slice(startIndex, startIndex + rowsPerPage)
      : data
    : sortedData;
  const totalPages = Math.ceil(data.length / rowsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSort = (column: Column<T>) => {
    if (!column.sortable) return;
    setSortConfig((prev) => {
      if (prev.key === column.id) {
        return {
          key: column.id,
          direction: prev.direction === "asc" ? "desc" : "asc",
        };
      }
      return { key: column.id, direction: "asc" };
    });
  };

  return (
    <div className="relative w-full overflow-x-auto">
      <table className="w-full caption-bottom text-sm">
        <thead className={"[&_tr]:border-b"}>
          <TableRow className="hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors">
            {columns.map((column, index) => {
              const header = column.headerRender
                ? column.headerRender(column)
                : column.header;
              return (
                <TableHead key={index}
                onClick={() => handleSort(column)}
                >
                  {header}

                  {sortConfig.key === column.id && (
                    <span>{sortConfig.direction === "asc" ? " ▲" : " ▼"}</span>
                  )}
                </TableHead>
              );
            })}
          </TableRow>
        </thead>
        <tbody className="[&_tr:last-child]:border-0">
          {paginatedData.map((row, rowIndex) => {
            return (
              <TableRow key={rowIndex}>
                {columns.map((column, colIndex) => {
                  const value = row[column.id]; // ✅ type-safe because id: keyof T
                  const cellValue = column.rowRender
                    ? column.rowRender(row[column.id], row)
                    : String(value);

                  return <TableCell key={colIndex}>{cellValue}</TableCell>;
                })}
              </TableRow>
            );
          })}
        </tbody>
      </table>
      <TablePagination
        pagination={pagination}
        totalPages={totalPages}
        currentPage={currentPage}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}

export default DataTable;
