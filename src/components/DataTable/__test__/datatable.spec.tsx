import { render, screen } from "@testing-library/react";
import type { Column } from "../../types";
import DataTable from "../Table";

type User = {
  name: string;
  age: number;
  active: boolean;
};

const columns: Column<User>[] = [
  { id: "name", header: "Name" },
  { id: "age", header: "Age" },
  { id: "active", header: "Active" },
];

const data: User[] = [
  { name: "Rahul", age: 28, active: true },
  { name: "Priya", age: 25, active: false },
];

describe("DataTable", () => {
  it("renders default headers", () => {
    render(<DataTable columns={columns} data={data} />);

    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Age")).toBeInTheDocument();
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("renders custom header", () => {
    const customColumns: Column<User>[] = [
      {
        id: "name",
        header: "Name",
        headerRender: (col) => <span>**{col.header}**</span>,
      },
      { id: "age", header: "Age" },
      { id: "active", header: "Active" },
    ];

    render(<DataTable columns={customColumns} data={data} />);

    expect(screen.getByText("**Name**")).toBeInTheDocument();
  });

  it("renders default cell values", () => {
    render(<DataTable columns={columns} data={data} />);

    expect(screen.getByText("Rahul")).toBeInTheDocument();
    expect(screen.getByText("28")).toBeInTheDocument();
    expect(screen.getByText("true")).toBeInTheDocument();
  });

  it("renders custom cell values", () => {
    const customColumns: Column<User>[] = [
      {
        id: "name",
        header: "Name",
        rowRender: (value) => <strong>{value.toString().toUpperCase()}</strong>,
      },
      { id: "age", header: "Age" },
      {
        id: "active",
        header: "Active",
        rowRender: (value) => (value ? "✅" : "❌"),
      },
    ];

    render(<DataTable columns={customColumns} data={data} />);

    expect(screen.getByText("✅")).toBeInTheDocument();
    expect(screen.getByText("❌")).toBeInTheDocument();
    expect(screen.getByText("RAHUL")).toBeInTheDocument(); // because it's rendered in <strong>
  });

  it("renders empty table body when no data", () => {
    render(<DataTable columns={columns} data={[]} />);

    const body = screen.getByRole("table").querySelector("tbody");
    expect(body?.children.length).toBe(0);
  });

  it("renders numbers and booleans correctly", () => {
    const singleRow: User[] = [{ name: "Test", age: 30, active: false }];

    render(<DataTable columns={columns} data={singleRow} />);

    expect(screen.getByText("30")).toBeInTheDocument();
    expect(screen.getByText("false")).toBeInTheDocument();
  });
});
