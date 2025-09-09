import React, { type HTMLAttributes } from "react";

interface TableHeadProps extends HTMLAttributes<HTMLTableCellElement> {}

const TableHead = ({ children, ...props }: TableHeadProps) => {
  return (
    <th
      className="text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]"
      {...props}
    >
      {children}
    </th>
  );
};

export default TableHead;
