import React from "react";
import type { HTMLAttributes, ReactNode } from "react";

interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  children: ReactNode;
}

export const TableRow = ({ children, ...rest }: TableRowProps) => {
  return (
    <tr
      className="hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors"
      {...rest}
    >
      {children}
    </tr>
  );
};
