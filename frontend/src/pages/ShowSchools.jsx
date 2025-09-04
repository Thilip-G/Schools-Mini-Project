import { useEffect, useState } from "react";
import axios from "axios";
import SchoolCard from "../components/SchoolCard";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/schools").then((res) => setSchools(res.data));
  }, []);

  return (
    <div className="p-6 grid md:grid-cols-3 sm:grid-cols-2 gap-6">
      {schools.map((school) => (
        <SchoolCard key={school.id} school={school} />
      ))}
    </div>
  );
}
