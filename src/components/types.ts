export type paginationMode = "server" | "client"

export type Column<T> = {
    id: keyof T;       // The property in the data object
    header: string;     // Column display name
    headerRender?: (column: Column<T>) => React.ReactNode;
    rowRender?: (value: T[keyof T], row: T) => React.ReactNode;
    type?: "string" | "number" | "date";
    sortable?: boolean;
  };
export type DataTableProps<T> = {
    columns: Column<T>[];
    data: T[];
    pagination?: boolean;
    // paginationMode?: paginationMode;
    rowsPerPage?: number;
    // totalRows?: number; // Needed for server mode    
    // onPageChange?: (page: number) => void; // For server mode
  };