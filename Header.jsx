import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="p-4 bg-white shadow-md flex gap-4 items-center">
      <Link className="nav-link" to="/admin">Admin</Link>
      <Link className="nav-link" to="/register">Register</Link>
      <Link className="nav-link" to="/login">Login</Link>
      <Link className="nav-link" to="/dentists">Dentists</Link>
      <Link className="nav-link" to="/book">Book Appointments</Link>
      <Link className="nav-link" to="/appointments">Appointments</Link>
    </header>
  );
}