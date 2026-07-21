import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Menu Normalizer</div>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        <Link to="/upload">Upload</Link>

        <Link to="/history">History</Link>
      </div>
    </nav>
  );
}

export default Navbar;
