import { useState, useEffect } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [dentists, setDentists] = useState([]);
  const [newDentist, setNewDentist] = useState({ name: "", specialty: "" });

  const fetchDentists = () => {
    axios.get("/dentists").then(res => setDentists(res.data));
  };

  useEffect(fetchDentists, []);

  const handleChange = e => {
    setNewDentist({ ...newDentist, [e.target.name]: e.target.value });
  };

  const addDentist = () => {
    axios.post("/dentists", newDentist)
      .then(() => {
        alert("Dentist added!");
        setNewDentist({ name: "", specialty: "" });
        fetchDentists();
      })
      .catch(() => alert("Failed to add dentist"));
  };

  const deleteDentist = (id) => {
    axios.delete(`/dentists/${id}`)
      .then(fetchDentists)
      .catch(() => alert("Failed to delete dentist"));
  };

  return (
    <div className="card">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Add Dentist</h2>
        <input className="input" name="name" aria-label="Dentist name" placeholder="Name" onChange={handleChange} value={newDentist.name}/>
        <input className="input" name="specialty" aria-label="Specialty" placeholder="Specialty" onChange={handleChange} value={newDentist.specialty}/>
        <button type="button" className="button-primary" onClick={addDentist}>Add Dentist</button>
      </div>

      <h2 className="text-2xl font-bold mb-3">Dentists List</h2>
      <ul className="grid gap-3">
        {dentists.map(d => (
          <li key={d.id} className="bg-white border rounded p-3 flex justify-between items-center shadow-sm">
            <span>{d.name} — <span className="text-sm text-gray-600">{d.specialty}</span></span>
            <button type="button" onClick={() => deleteDentist(d.id)} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}