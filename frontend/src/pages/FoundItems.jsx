import { useEffect, useState } from "react";
import axios from "axios";

function FoundItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://lostlink-backend-7yfh.onrender.com/api/items")
      .then((response) => {
        const foundItems = response.data.filter(
          (item) => item.status === "Found"
        );

        setItems(foundItems);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching found items:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="items-page">
      <div className="items-header">
        <h1>Found Items</h1>
        <p>Browse belongings found on campus.</p>
      </div>

      {loading ? (
        <p>Loading found items...</p>
      ) : items.length === 0 ? (
        <p>No found items reported yet.</p>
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
                    📅 <strong>Date Found:</strong>{" "}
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

export default FoundItems;