import React from 'react';
import { useCart } from '../context/CartContext';
import { INITIAL_SERVICES_DATA } from '../data/initialData';

export const SERVICES_DATA = INITIAL_SERVICES_DATA;

export default function ServicesPage() {
  const { addService, servicesList } = useCart();
  const currentServices = servicesList && servicesList.length > 0 ? servicesList.filter(s => s.active !== false) : INITIAL_SERVICES_DATA;

  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header center">
          <span className="section-tag">Atelier & Mécanique</span>
          <h2>Prestations d'Entretien Automobile</h2>
          <p>Sélectionnez les interventions nécessaires pour votre véhicule. Ajoutez-les à votre panier ou réservez directement votre créneau.</p>
        </div>

        <div className="services-grid">
          {currentServices.map((srv) => (
            <div key={srv.id} className={`service-card ${srv.highlight ? 'highlight' : ''}`}>
              {srv.highlight && <div className="service-badge-popular">Populaire</div>}
              <div className="service-icon-wrap">{srv.icon}</div>
              <div className="service-content">
                <h3>{srv.title}</h3>
                <p>{srv.desc}</p>
                <ul className="service-bullets">
                  {srv.bullets.map((b, idx) => (
                    <li key={idx}>✓ {b}</li>
                  ))}
                </ul>
                <div className="service-price-row">
                  <div className="service-price">
                    <strong>{srv.priceText}</strong>
                  </div>
                  <button
                    className={`btn-add-service ${srv.highlight ? 'primary' : ''}`}
                    onClick={() => addService(srv.title, srv.price)}
                  >
                    Ajouter au panier
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
