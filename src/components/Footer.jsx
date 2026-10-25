import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="f-logo">
            <img src="/garage_logo.png" alt="Garage MK" width="36" />
            <span>GARAGE <strong>MK</strong></span>
          </div>
          <p>© 2026 Garage MK. Tous droits réservés. Pneus & Entretien automobile à Dampierre-en-Burly (45).</p>
        </div>

        <div className="footer-links">
          <Link to="/">Accueil</Link>
          <Link to="/pneus">Pneus</Link>
          <Link to="/services">Services</Link>
          <Link to="/reservation">Paiement & RDV</Link>
          <Link to="/contact">Contact</Link>
          <a href="https://share.google/BvsmkrKpD9V18txYL" target="_blank" rel="noopener noreferrer">
            Google Maps ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
