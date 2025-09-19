import React, { useEffect, useState } from "react";
import "./Wishlist.css";

export default function Wishlist() {
  const [items, setItems] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;
    fetch("http://localhost:5000/api/wishlist", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setItems(data.items || []))
      .catch(console.error);
  }, [token]);

  const removeItem = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/wishlist/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      setItems(items.filter(i => i.item._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const placeOrder = async (itemId) => {
    try {
      const res = await fetch("http://localhost:5000/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ itemId, quantity: 1 }) // demo order
      });
      const data = await res.json();
      if (data.success) {
        alert(`✅ Order placed for ${itemId}`);
      } else {
        alert(`⚠️ Failed to place order: ${data.message || "Unknown error"}`);
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Error placing order");
    }
  };

  return (
    <div className="wishlist-container">
      <h2 className="wishlist-title">❤️ My Wishlist</h2>

      {items.length === 0 ? (
        <p className="empty-msg">No items in wishlist</p>
      ) : (
        <div className="wishlist-grid">
          {items.map(({ item }) => (
            <div key={item._id} className="wishlist-card">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  className="wishlist-image"
                />
              )}
              <div className="wishlist-info">
                <h3>{item.name}</h3>
                <p><strong>Domain:</strong> {item.domain}</p>
                {item.location && <p><strong>📍 Location:</strong> {item.location}</p>}
                {item.rating && <p><strong>⭐ Rating:</strong> {item.rating}</p>}
                {item.opening && item.closing && (
                  <p><strong>⏰ Timings:</strong> {item.opening} - {item.closing}</p>
                )}
                {item.phone && <p><strong>📞 Phone:</strong> {item.phone}</p>}

                <div className="wishlist-actions">
                  <button
                    className="order-btn" style={{marginRight:"5px"}}
                    onClick={() => placeOrder(item._id)}
                  >
                    🛒 Order
                  </button>
                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item._id)}
                  >
                    ❌ Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
