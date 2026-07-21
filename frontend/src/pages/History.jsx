import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../styles/history.css";

function History() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMenus();
  }, []);

  const fetchMenus = async () => {
    try {
      const response = await api.get("/menus/all");
      setMenus(response.data.menus);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this menu?",
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/menus/${id}`);

      // Refresh the list
      fetchMenus();
    } catch (error) {
      console.error(error);
      alert("Failed to delete menu.");
    }
  };

  if (loading) {
    return (
      <div className="history-container">
        <h2>Loading menus...</h2>
      </div>
    );
  }

  return (
    <div className="history-container">
      <div className="history-card">
        <h1 className="history-title">Upload History</h1>

        {menus.length === 0 ? (
          <div className="empty-state">
            <h3>📂 No menus uploaded yet.</h3>
            <p>Upload your first CSV to get started.</p>
          </div>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>Restaurant</th>
                <th>Status</th>
                <th>Uploaded</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {menus.map((menu) => (
                <tr key={menu._id}>
                  <td>{menu.restaurant}</td>

                  <td>
                    <span className={`status ${menu.status}`}>
                      {menu.status}
                    </span>
                  </td>

                  <td>{new Date(menu.createdAt).toLocaleString()}</td>

                  <td>
                    <Link className="action-button" to={`/menu/${menu._id}`}>
                      View
                    </Link>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(menu._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default History;
