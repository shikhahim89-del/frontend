import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">BatchTrace Pro 🚀</h2>
      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Dashboard</li>
        <li>Login</li>
      </ul>
    </nav>
  );
}

export default Navbar;