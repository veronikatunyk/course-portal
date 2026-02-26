import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Navbar.css";

function Navbar() {
  return (

  <nav className="navbar">
    
    <div className="nav-left">
      <img src={logo} alt="Logo" className="logo" />

      <div className="nav-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          Home
        </NavLink>
        <NavLink to="/courses" className={({ isActive }) => (isActive ? "active" : "")}>
          Courses
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
          About
        </NavLink>
      </div>
    </div>

    <NavLink to="/login" className="login-button">
      Member Login
    </NavLink>
  </nav>
  );
}

export default Navbar;