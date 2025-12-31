import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const loginUser = () => {
    axios.post("/login", form)
      .then(res => {
        
        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("token", res.data.token);
        
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
        
        window.location.href = '/';
      })
      .catch(err => {
        const msg = err?.response?.data?.error || 'Login failed';
        alert(msg);
      });
  };

  return (
    <div className="card max-w-md mx-auto mt-8">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      <input className="input" name="email" type="email" aria-label="Email" placeholder="Email" onChange={handleChange}/>
      <input className="input" name="password" type="password" aria-label="Password" placeholder="Password" onChange={handleChange}/>
      <button type="button" className="button-primary" onClick={loginUser}>Login</button>
    </div>
  );
}