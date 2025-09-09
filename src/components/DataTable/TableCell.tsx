import React, { type HTMLAttributes } from "react";

interface TableRowProps extends HTMLAttributes<HTMLTableCellElement> {}

const TableCell = ({ children, ...props}:TableRowProps) => {
  return (
    <td
      className={`p-2 align-middle whitespace-nowrap 
        [&:has([role=checkbox])]:pr-0 
        [&>[role=checkbox]]:translate-y-[2px] 
        `}
      {...props}
    >
      {children}
    </td>
  );
};

export default TableCell;
