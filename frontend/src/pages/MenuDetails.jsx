import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import "../styles/details.css";

function MenuDetails() {
  const { id } = useParams();

  const [menu, setMenu] = useState(null);

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const response = await api.get(`/menus/${id}`);
      setMenu(response.data.menu);
    } catch (error) {
      console.error(error);
    }
  };

  if (!menu) {
    return (
      <div className="loading-container">
        <h2>Loading...</h2>
      </div>
    );
  }

  const totalItems = menu.normalizedMenu.length;

  const totalCategories = new Set(
    menu.normalizedMenu.map((item) => item.category)
  ).size;

  return (
    <div className="details-container">
      <h1>{menu.restaurant}</h1>

      <p>
        <strong>Status:</strong> {menu.status}
      </p>

      <p>
        <strong>Uploaded:</strong>{" "}
        {new Date(menu.createdAt).toLocaleString()}
      </p>

      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Items</h3>
          <h1>{totalItems}</h1>
        </div>

        <div className="summary-card">
          <h3>Categories</h3>
          <h1>{totalCategories}</h1>
        </div>

        <div className="summary-card">
          <h3>Status</h3>
          <h1>{menu.status}</h1>
        </div>
      </div>

      <hr />

      <h2>Original Menu</h2>

      <table className="menu-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {menu.originalMenu.map((item, index) => (
            <tr key={index}>
              <td>
                {item["Item Name"] ||
                  item.Item ||
                  item.itemName ||
                  item.Name ||
                  "-"}
              </td>

              <td>
                {item.Category ||
                  item.category ||
                  "-"}
              </td>

              <td>
                {item.Price ||
                  item.price ||
                  "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr />

      <h2>Normalized Menu</h2>

      <table className="menu-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>Price</th>
            <th>Currency</th>
            <th>Dietary</th>
          </tr>
        </thead>

        <tbody>
          {menu.normalizedMenu.map((item, index) => (
            <tr key={index}>
              <td>{item.itemName}</td>
              <td>{item.category}</td>
              <td>{item.price}</td>
              <td>{item.currency}</td>
              <td>{item.dietary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MenuDetails;