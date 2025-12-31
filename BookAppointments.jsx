import { useState } from "react";
import axios from "axios";

export default function BookAppointments() {
  const [form, setForm] = useState({ dentist_id: "", date: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return alert("Please login first!");

  axios.post("/appointments", {
    user_id: user.id,
    dentist_id: form.dentist_id,
    date: form.date
  })
  .then(() => alert("Appointment booked!"))
  .catch(err => {
    const msg = err?.response?.data?.error || 'Booking failed';
    alert(msg);
  });
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-3">Book Appointment</h2>
      <input className="input" name="dentist_id" aria-label="Dentist ID" placeholder="Dentist ID" onChange={handleChange}/>
      <input className="input" name="date" aria-label="Appointment Date" type="datetime-local" onChange={handleChange}/>
      <button type="button" className="button-primary" onClick={handleSubmit}>Submit</button>
    </div>
  );
}