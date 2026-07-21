import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">Restaurant Menu Normalizer</h1>

      <p className="home-subtitle">
        Upload restaurant menus, normalize menu data, and manage your records
        with ease.
      </p>

      <div className="feature-list">
        <div className="feature-card">
          <h3>📂 Upload CSV</h3>
          <p>Import restaurant menus in CSV format.</p>
        </div>

        <div className="feature-card">
          <h3>🤖 Normalize Data</h3>
          <p>Convert raw menu data into a consistent structure.</p>
        </div>

        <div className="feature-card">
          <h3>📜 View History</h3>
          <p>Browse and review previously uploaded menus.</p>
        </div>
      </div>

      <div className="home-buttons">
        <Link to="/upload" className="home-button">
          Upload Menu
        </Link>

        <Link to="/history" className="home-button">
          View History
        </Link>
      </div>
    </div>
  );
}

export default Home;
