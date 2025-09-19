import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Banner from '../banner.jpg';
import { 
  FaUtensils, FaHotel, FaHospital, FaBook, FaCar, FaHome, 
  FaDumbbell, FaSpa 
} from 'react-icons/fa';

const BACKEND = process.env.REACT_APP_BACKEND || 'http://localhost:5000';

export default function Home() {
  const [domains, setDomains] = useState([]);

  useEffect(() => {
    axios.get(`${BACKEND}/api/domains`).then(r => setDomains(r.data.domains || []));
  }, []);

  // Domain icons mapping
  const domainIcons = {
    restaurants: <FaUtensils size={40} color="#ff6600" />,
    hotels: <FaHotel size={40} color="#ff6600" />,
    hospitals: <FaHospital size={40} color="#ff6600" />,
    education: <FaBook size={40} color="#ff6600" />,
    "driving-schools": <FaCar size={40} color="#ff6600" />,
    "pg-hostels": <FaHome size={40} color="#ff6600" />,
    gyms: <FaDumbbell size={40} color="#ff6600" />,
    "beauty-spa": <FaSpa size={40} color="#ff6600" />,
    default: <FaHome size={40} color="#ff6600" />
  };

  return (
    <div>
      {/* 🔹 Banner Section */}
      <div style={bannerWrapper}>
        <img src={Banner} alt="Banner" style={bannerImage} />
        <div style={bannerOverlay}>
          <h1 style={bannerTitle}>Find Anything Near You</h1>
          <p style={bannerSubtitle}>• Restaurants • Hotels • Services • More</p>
        </div>
      </div>

      {/* 🔹 Domain Cards */}
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2 style={{ color: '#ff6600', marginBottom: '10px' }}>Explore Categories</h2>
        <p style={{ color: '#555', marginBottom: '30px' }}>
          Click on a domain to explore available services
        </p>

        <div style={gridStyle}>
          {domains.map((d) => (
            <a key={d} href={`/domain/${d}`} style={cardStyle}>
              <div style={{ marginBottom: '10px' }}>
                {domainIcons[d] || domainIcons.default}
              </div>
              <h3 style={{ margin: '10px 0', color: '#ff6600', textTransform: 'capitalize' }}>{d}</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>
                Find the best {d.replace('-', ' ')} near you
              </p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 🔹 Banner Styles */
const bannerWrapper = {
  position: 'relative',
  width: '100%',
  height: '300px',
  overflow: 'hidden',
};

const bannerImage = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

const bannerOverlay = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  background: 'rgba(0,0,0,0.4)',
  color: 'white',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  textAlign: 'center',
};

const bannerTitle = {
  fontSize: '36px',
  fontWeight: 'bold',
  marginBottom: '10px',
};

const bannerSubtitle = {
  fontSize: '18px',
};

/* 🔹 Domain Card Grid Styles */
const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '20px',
  maxWidth: '900px',
  margin: '0 auto',
};

const cardStyle = {
  textDecoration: 'none',
  border: '1px solid #eee',
  borderRadius: '10px',
  padding: '20px',
  backgroundColor: 'white',
  boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
  transition: 'transform 0.2s, box-shadow 0.2s',
  cursor: 'pointer',
};
