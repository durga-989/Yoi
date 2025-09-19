import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DomainPage from './pages/DomainPage';
import ItemDetail from './pages/ItemDetail';
import Login from './pages/Login';
import AuthSuccess from './pages/AuthSuccess';
import Navbar from './components/Navbar';
import Footer from "./components/Footer";
import Wishlist from './pages/Wishlist';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div style={{ padding: 20 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/auth/success" element={<AuthSuccess />} />
          <Route path="/domain/:domain" element={<DomainPage />} />
          <Route path="/item/:id" element={<ItemDetail />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}
