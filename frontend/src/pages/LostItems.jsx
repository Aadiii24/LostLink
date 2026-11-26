import { useEffect, useState } from "react";
import axios from "axios";

function LostItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://lostlink-backend-7yfh.onrender.com/api/items")
      .then((response) => {
        setItems(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching items:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="items-page">
      <div className="items-header">
        <h1>Lost Items</h1>
        <p>Browse items reported lost on campus.</p>
      </div>

      {loading ? (
        <p className="loading-text">Loading items...</p>
      ) : items.length === 0 ? (
        <p className="empty-text">No lost items reported yet.</p>
      ) : (
        <div className="items-grid">
          {items.map((item) => (
            <div className="item-card" key={item._id}>
              <div className="item-card-content">
                <span className="item-category">{item.category}</span>

                <h2>{item.itemName}</h2>

                <p>{item.description}</p>

                <div className="item-details">
                  <p>
                    📍 <strong>Location:</strong> {item.location}
                  </p>

                  <p>
                    📅 <strong>Date Lost:</strong>{" "}
                    {new Date(item.dateLost).toLocaleDateString()}
                  </p>
                </div>

                <div className="item-contact">
                  <strong>Contact:</strong> {item.contact}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LostItems;