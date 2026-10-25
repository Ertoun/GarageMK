import React from 'react';

export default function ContactPage() {
  return (
    <section className="section section-dark" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-card-info">
            <span className="section-tag">Notre Atelier</span>
            <h2>Garage MK</h2>
            <p>Votre garage automobile de confiance pour l'entretien, le diagnostic et le remplacement de pneumatiques à Dampierre-en-Burly.</p>

            <div className="contact-details-list">
              <div className="c-detail-item">
                <span className="c-icon">📍</span>
                <div>
                  <strong>Adresse du garage</strong>
                  <p>Garage MK, Dampierre-en-Burly (45570), Loiret, France</p>
                  <a
                    href="https://share.google/BvsmkrKpD9V18txYL"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="maps-direct-link"
                  >
                    🗺️ Ouvrir dans Google Maps →
                  </a>
                </div>
              </div>

              <div className="c-detail-item">
                <span className="c-icon">📞</span>
                <div>
                  <strong>Téléphone & Assistance</strong>
                  <p><a href="tel:0600000000" className="tel-link">06 00 00 00 00</a></p>
                </div>
              </div>

              <div className="c-detail-item">
                <span className="c-icon">✉️</span>
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:contact@garagemk.fr">contact@garagemk.fr</a></p>
                </div>
              </div>

              <div className="c-detail-item">
                <span className="c-icon">🕐</span>
                <div>
                  <strong>Horaires d'ouverture</strong>
                  <p>Du Lundi au Vendredi : 08h00 – 12h00 | 14h00 – 18h00</p>
                  <p>Samedi : 08h00 – 12h00</p>
                  <p>Dimanche : Fermé</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-map-frame">
            <iframe
              src="https://maps.google.com/maps?q=47.898375,2.524432&hl=fr&z=15&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '420px', borderRadius: '16px' }}
              allowFullScreen=""
              loading="lazy"
              title="Carte Google Maps Garage MK"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
