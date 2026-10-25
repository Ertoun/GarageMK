import React from 'react';
import { useCart } from '../context/CartContext';

const SERVICES_DATA = [
  {
    id: 'srv-1',
    icon: '🛢️',
    title: 'Vidange Moteur & Filtre à Huile',
    desc: "Remplacement de l'huile synthèse homologuée constructeur, changement du filtre à huile et mise à niveau des fluides.",
    bullets: [
      "Huile 5W30 / 0W20 haute performance",
      "Diagnostic 15 points de contrôle",
      "Remise à zéro de l'indicateur d'entretien"
    ],
    priceText: 'À partir de 59 €',
    price: 59,
    highlight: false
  },
  {
    id: 'srv-2',
    icon: '🛑',
    title: 'Système de Freinage (Plaquettes/Disques)',
    desc: "Contrôle complet et remplacement des plaquettes et disques de frein pour une sécurité optimale.",
    bullets: [
      "Plaquettes de frein de marque d'origine",
      "Nettoyage et contrôle des étriers",
      "Test d'efficacité au banc de freinage"
    ],
    priceText: 'À partir de 79 €',
    price: 79,
    highlight: false
  },
  {
    id: 'srv-3',
    icon: '🔩',
    title: 'Forfait Montage & Équilibrage Pneus (x2)',
    desc: "Montage professionnel de vos pneumatiques, remplacement des valves, équilibrage électronique et contrôle d'étanchéité.",
    bullets: [
      "Démontage & remontage étanche",
      "Équilibrage précision laser",
      "Recyclage et taxe éco-participation inclus"
    ],
    priceText: '15 € / pneu (30 € les 2)',
    price: 30,
    highlight: false
  },
  {
    id: 'srv-4',
    icon: '❄️',
    title: 'Entretien & Recharge Climatisation',
    desc: "Recharge du gaz réfrigérant R134a ou R1234yf, traitement antibactérien et remplacement du filtre d'habitacle.",
    bullets: [
      "Recyclage et tirage au vide du circuit",
      "Contrôle d'étanchéité au traceur UV",
      "Traitement anti-odeurs et allergènes"
    ],
    priceText: 'À partir de 69 €',
    price: 69,
    highlight: false
  },
  {
    id: 'srv-5',
    icon: '🔍',
    title: 'Pré-Contrôle Technique',
    desc: "Inspection rigoureuse de 125 points de contrôle identiques aux centres agréés pour éviter la contre-visite payante.",
    bullets: [
      "Analyse des émissions polluantes",
      "Contrôle des éclairages, pneus et liaisons au sol",
      "Rapport détaillé des anomalies constatées"
    ],
    priceText: 'À partir de 39 €',
    price: 39,
    highlight: false
  },
  {
    id: 'srv-6',
    icon: '🚗',
    title: 'Révision Complète Constructeur',
    desc: "Le grand entretien recommandé tous les 15 000 à 30 000 km. Garantie constructeur préservée à 100%.",
    bullets: [
      "Vidange + 4 filtres (Huile, Air, Carburant, Habitacle)",
      "Diagnostic valise électronique multi-marque",
      "Contrôle sécurité intégrale 60 points"
    ],
    priceText: 'À partir de 169 €',
    price: 169,
    highlight: true
  }
];

export default function ServicesPage() {
  const { addService } = useCart();

  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header center">
          <span className="section-tag">Atelier & Mécanique</span>
          <h2>Prestations d'Entretien Automobile</h2>
          <p>Sélectionnez les interventions nécessaires pour votre véhicule. Ajoutez-les à votre panier ou réservez directement votre créneau.</p>
        </div>

        <div className="services-grid">
          {SERVICES_DATA.map((srv) => (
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
