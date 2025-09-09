import { useEffect, useState } from "react";
import DataTable from "./components/DataTable/Table";
import type { Column } from "./components/types";

type User = {
  firstName: string;
  age: number;
  gender: "female" | "male";
};

function App() {
  const columns: Column<User>[] = [
    { id: "firstName", header: "First Name" },
    { id: "age", header: "Age",sortable:true, type:"number" },
    { id: "gender", header: "Gender" },
  ];


  const [data, setdata] = useState([])

  useEffect(()=>{
    const fetchUser  = async()=>{
      let resp:any = await fetch("https://dummyjson.com/users");
      resp = await resp.json() as any
      setdata(resp.users)

    }
    fetchUser()
  },[])

  return (
    <div className="container mx-auto mt-12">
      <DataTable columns={columns} data={data} pagination />
    </div>
  );
}

export default App;
