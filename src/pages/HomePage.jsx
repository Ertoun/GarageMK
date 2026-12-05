import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import TireDimensionSearch from '../components/TireDimensionSearch';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div>
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="pulse-dot"></span> garage recommandé ⭐ 4.9/5 sur Google
            </div>
            <h1>Commandez vos <span>Pneus</span> & Réservez votre <span>Entretien</span></h1>
            <p className="hero-desc">
              Au Garage MK, réservez vos pneus et révisions en quelques clics. Payez <strong>directement en ligne</strong> de manière sécurisée ou <strong>réglez sur place</strong> au garage le jour de votre rendez-vous.
            </p>

            <div className="hero-cta-buttons">
              <Link to="/pneus" className="btn-hero-primary">🔍 Trouver mes Pneus</Link>
              <Link to="/services" className="btn-hero-secondary">🛠️ Nos Prestations</Link>
            </div>

            <div className="hero-features">
              <div className="feat-item">
                <span className="feat-icon">⚡</span>
                <div>
                  <strong>Rendez-vous Garanti</strong>
                  <small>Confirmation rapide par SMS/Email</small>
                </div>
              </div>
              <div className="feat-item">
                <span className="feat-icon">💳</span>
                <div>
                  <strong>Paiement au Choix</strong>
                  <small>En ligne ou sur place le jour J</small>
                </div>
              </div>
              <div className="feat-item">
                <span className="feat-icon">🔧</span>
                <div>
                  <strong>Montage Pro</strong>
                  <small>Équilibrage & Valves inclus</small>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-img-card">
              <img src="/garage_hero.png" alt="Atelier Garage MK" className="hero-img" />
              <div className="hero-img-badge">
                <div className="badge-icon">📍</div>
                <div>
                  <strong>Garage MK</strong>
                  <span>Dampierre-en-Burly (45)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECHERCHE PAR DIMENSIONS DE PNEUS */}
      <section className="section section-dimension-search" id="recherche-dimensions">
        <div className="container">
          <TireDimensionSearch onApply={() => navigate('/pneus')} />
        </div>
      </section>

      {/* APERÇU PRESTATIONS ET CATALOGUE */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header center">
            <span className="section-tag">Expertise & Savoir-faire</span>
            <h2>Bienvenue au Garage MK</h2>
            <p>Votre atelier mécanique de proximité à Dampierre-en-Burly pour l'entretien, le diagnostic et le remplacement de vos pneumatiques.</p>
          </div>

          <div className="services-grid" style={{ marginTop: '2rem' }}>
            <div className="service-card highlight">
              <div className="service-badge-popular">En vedette</div>
              <div className="service-icon-wrap">🛞</div>
              <div className="service-content">
                <h3>Vente & Montage de Pneus</h3>
                <p>Retrouvez 3 niveaux de gammes adaptés à votre budget : <strong>💰 Budget</strong> (Tomket, Sailun, Tracmax, Westlake), <strong>🔵 Milieu de gamme</strong> (Hankook, Falken, Uniroyal...) et <strong>⚫ Premium</strong> (Michelin, Continental, Pirelli...) avec montage sur place.</p>
                <div className="service-price-row" style={{ marginTop: '1.5rem' }}>
                  <div className="service-price">Montage dès <strong>15 €</strong></div>
                  <Link to="/pneus" className="btn-add-service primary">Accéder au Catalogue →</Link>
                </div>
              </div>
            </div>

            <div className="service-card">
              <div className="service-icon-wrap">🚗</div>
              <div className="service-content">
                <h3>Révisions & Entretien Atelier</h3>
                <p>Vidange moteur, freinage, recharge de climatisation, diagnostic électronique et révision complète avec préservation de garantie constructeur.</p>
                <div className="service-price-row" style={{ marginTop: '1.5rem' }}>
                  <div className="service-price">À partir de <strong>59 €</strong></div>
                  <Link to="/services" className="btn-add-service">Voir les Prestations →</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
