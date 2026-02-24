import logo from "../assets/cat.png";
import "./Navbar.css";


function Navbar() {
  return (

  <nav className="navbar">
      <img src={logo} alt="Logo" className="logo" />

      <a href="/" className="active">Home</a>
      <a href="/courses">Courses</a>
      <a href="/about">About</a>
    </nav>
  );
}

export default Navbar;