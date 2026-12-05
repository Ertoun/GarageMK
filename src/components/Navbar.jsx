import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItemsCount, setIsCartOpen, orders } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMobile = () => setMobileMenuOpen((prev) => !prev);
  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <>
      {/* BARRE D'INFORMATION HAUTE */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-info">
            <span>📍 Garage MK — Dampierre-en-Burly (45570)</span>
            <span className="top-divider">|</span>
            <span>📞 <a href="tel:0600000000">06 00 00 00 00</a></span>
            <span className="top-divider">|</span>
            <span>🕐 Lun-Ven 8h-18h | Sam 8h-12h</span>
          </div>
          <div className="top-actions">
            <Link to="/admin" className="btn-admin-toggle">
              ⚙️ Espace Garage MK (Admin) <span className="badge-count">{orders.length}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* NAVIGATION PRINCIPALE */}
      <nav className="navbar" id="navbar">
        <div className="container nav-inner">
          <Link to="/" className="nav-logo" onClick={closeMobile}>
            <img src="/garage_logo.png" alt="Garage MK Logo" className="logo-img" />
            <div className="logo-text-group">
              <span className="logo-title">GARAGE <strong>MK</strong></span>
              <span className="logo-sub">ENTRETIEN & PNEUMATIQUES</span>
            </div>
          </Link>

          <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`} id="navLinks">
            <li>
              <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMobile}>
                Accueil
              </NavLink>
            </li>
            <li>
              <NavLink to="/pneus" className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMobile}>
                Pneus & Dimensions
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMobile}>
                Prestations Atelier
              </NavLink>
            </li>
            <li>
              <NavLink to="/reservation" className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMobile}>
                Commander & RDV
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMobile}>
                Contact & Maps
              </NavLink>
            </li>
          </ul>

          <div className="nav-cta-group">
            <button className="btn-cart-nav" onClick={() => setIsCartOpen(true)}>
              🛒 Panier <span className="cart-pill-count">{totalItemsCount}</span>
            </button>
            <button className="btn-nav" onClick={() => navigate('/reservation')}>
              Prendre RDV
            </button>
          </div>

          <button className="hamburger" aria-label="Menu Mobile" onClick={toggleMobile}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
    </>
  );
}
