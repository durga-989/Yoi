import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './ItemDetail.css';

const BACKEND = process.env.REACT_APP_BACKEND || 'http://localhost:5000';

export default function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    axios.get(`${BACKEND}/api/item/${id}`).then(r => setItem(r.data.item));
  }, [id]);

  const handleOrder = async (menuItemId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login first');
      window.location.href = '/login';
      return;
    }
    try {
      const res = await axios.post(`${BACKEND}/api/order`, { itemId: id, menuItemId, quantity: 1 }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert(res.data.message || 'Order placed');
    } catch (err) {
      alert('Order failed: ' + (err.response?.data?.message || err.message));
    }
  };

  if (!item) return <div>Loading...</div>;

  return (
    <div className="item-container">
      <img src={item.image} alt={item.name} className="item-image" />

      <h1 className="item-title">{item.name}</h1>
      <p className="item-info">{item.location} — ⭐ {item.rating}</p>
      <p className="item-info">Hours: {item.opening} - {item.closing}</p>
      <p className="item-info">
        Phone: <a href={`tel:${item.phone}`}>{item.phone}</a>
      </p>

      <div className="menu-section">
        <h3>Menu</h3>
        <ul className="menu-list">
          {(item.menu || []).map(m => (
            <li key={m.id || m.name} className="menu-item">
              <strong>{m.name}</strong> - ₹{m.price} <br />
              <span>{m.desc}</span>
              <div>
                <button className="order-btn" onClick={() => handleOrder(m.id || m.name)}>
                  Order this
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
