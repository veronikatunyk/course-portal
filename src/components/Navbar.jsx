import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="active">Home</a>
      <a href="/courses">Courses</a>
      <a href="/about">About</a>
    </nav>
  );
}

export default Navbar;