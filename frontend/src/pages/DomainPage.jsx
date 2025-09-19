import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './DomainPage.css';  // import CSS

const BACKEND = process.env.REACT_APP_BACKEND || 'http://localhost:5000';

export default function DomainPage() {
  const { domain } = useParams();
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [filteredItems, setFilteredItems] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]); // track wishlist items

  const token = localStorage.getItem("token");

  // Fetch domain items
  useEffect(() => {
    axios.get(`${BACKEND}/api/items/${domain}`)
      .then(r => {
        const data = r.data.items || [];
        setItems(data);
        setFilteredItems(data);
      });
  }, [domain]);

  // Fetch wishlist for logged-in user
  useEffect(() => {
    if (!token) return;
    axios.get(`${BACKEND}/api/wishlist`, {
      headers: { "Authorization": `Bearer ${token}` }
    }).then(r => {
      const ids = r.data.items.map(w => w.item._id);
      setWishlistIds(ids);
    });
  }, [token]);

  // Filter items when search changes
  useEffect(() => {
    const filtered = items.filter(it =>
      it.name.toLowerCase().includes(search.toLowerCase()) ||
      it.location.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredItems(filtered);
  }, [search, items]);

  // Add item to wishlist
const addToWishlist = async (itemId) => {
  if (!token) {
    alert("Please login to add items to wishlist");
    return;
  }
  if (wishlistIds.includes(itemId)) {
    alert("Item already in wishlist");
    return;
  }

  console.log("Adding itemId to wishlist:", itemId); // Debug

  try {
    const res = await fetch(`${BACKEND}/api/wishlist`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ itemId })
    });

    const data = await res.json();
    console.log("Wishlist response:", data); // Debug

    if (data.success) {
      setWishlistIds([...wishlistIds, itemId]);
      alert("Added to wishlist");
    } else {
      alert(data.message || "Failed to add to wishlist");
    }
  } catch (err) {
    console.error('Add to wishlist error:', err);
    alert("Failed to add to wishlist");
  }
};

  // 🔹 Styles
  const searchWrapper = {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: '30px',
    padding: '5px 10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    maxWidth: '400px',
    width: '100%',
    transition: 'all 0.3s ease',
  };

  const searchIcon = {
    fontSize: '18px',
    marginRight: '8px',
    color: '#ff6600',
  };

  const searchInput = {
    border: 'none',
    outline: 'none',
    flex: 1,
    padding: '10px 12px',
    borderRadius: '30px',
    fontSize: '16px',
    color: '#333',
    transition: 'all 0.3s ease',
  };

  return (
    <div className="domain-container">
      <h2 className="domain-title">
        {domain.charAt(0).toUpperCase() + domain.slice(1)}
      </h2>

      {/* 🔹 Search Input */}
      <div style={{ margin: '40px 0 100px 0', textAlign: 'center' }}> 
        <div style={searchWrapper}>
          <span style={searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search by name or location..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={searchInput}
          />
        </div>
      </div>

      <div className="domain-grid">
        {filteredItems.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888' }}>No results found</p>
        ) : (
          filteredItems.map(it => (
            <div key={it._id} className="domain-card">
              <img src={it.image} alt={it.name} />
              <div className="domain-card-content">
                <h3>{it.name}</h3>
                <p>{it.location}</p>
                <p>⭐ {it.rating} | {it.opening} - {it.closing}</p>
                
                <div className="domain-buttons">
                  <a href={`tel:${it.phone}`}><button>Phone</button></a>
                  <Link to={`/item/${it._id}`}><button>Menu</button></Link>
                  <Link to={`/item/${it._id}`}><button>Order</button></Link>
                  <button onClick={() => addToWishlist(it._id)}>
                    {wishlistIds.includes(it._id) ? 'Wishlisted' : 'Wishlist'}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
