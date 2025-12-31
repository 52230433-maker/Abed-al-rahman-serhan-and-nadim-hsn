import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import BookAppointments from "./BookAppointments";
import Dentists from "./Dentists";
import Appointments from "./Appointments";
import AdminDashboard from "./AdminDashboard";
import AuthStatus from "./AuthStatus";


export default function App() {
  return (
   < BrowserRouter>
      <div>
        <nav className="p-4 bg-white shadow-md flex gap-4 items-center">
          <Link className="nav-link" to="/admin">Admin</Link>
          <Link className="nav-link" to="/register">Register</Link>
          <Link className="nav-link" to="/login">Login</Link>
          <Link className="nav-link" to="/dentists">Dentists</Link>
          <Link className="nav-link" to="/book">Book Appointments</Link>
          <Link className="nav-link" to="/appointments">Appointments</Link>
          <AuthStatus />
        </nav>

        <div className="container py-8">
          <Routes>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dentists" element={<Dentists />} />
            <Route path="/book" element={<BookAppointments />} />
            <Route path="/appointments" element={<Appointments />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}