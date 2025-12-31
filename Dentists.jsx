import { useState, useEffect } from "react";
import axios from "axios";

export default function Dentists() {
  const [dentists, setDentists] = useState([]);

  useEffect(() => {
    axios.get("/dentists")
      .then(res => setDentists(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-4">Dentists</h2>
      <ul className="grid gap-4">
        {dentists.map(d => (
          <li key={d.id} className="bg-white border rounded p-4 shadow-sm">{d.name} — <span className="text-sm text-gray-600">{d.specialty}</span></li>
        ))}
      </ul>
    </div>
  );
}