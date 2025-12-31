import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const registerUser = () => {
    axios.post("/register", form)
      .then(() => alert("Registered successfully!"))
      .catch(() => alert("Registration failed"));
  };

  return (
    <div className="card max-w-md mx-auto mt-8">
      <h2 className="text-2xl font-semibold mb-4">Register</h2>
      <input className="input" name="name" aria-label="Name" placeholder="Name" onChange={handleChange}/>
      <input className="input" name="email" type="email" aria-label="Email" placeholder="Email" onChange={handleChange}/>
      <input className="input" name="password" type="password" aria-label="Password" placeholder="Password" onChange={handleChange}/>
      <button type="button" className="button-success" onClick={registerUser}>Register</button>
    </div>
  );
}