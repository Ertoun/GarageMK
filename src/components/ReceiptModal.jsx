import React from 'react';
import { useCart } from '../context/CartContext';

export default function ReceiptModal() {
  const { lastOrder, setLastOrder } = useCart();

  if (!lastOrder) return null;

  return (
    <div className="modal-overlay" style={{ display: 'flex' }}>
      <div className="modal-card modal-receipt">
        <div className="modal-status-icon">✅</div>
        <h2>Commande & Rendez-vous Confirmés !</h2>
        <p className="modal-sub">Merci pour votre confiance. Votre réservation au Garage MK est bien enregistrée.</p>

        <div className="receipt-box" id="printableReceipt">
          <div className="receipt-header">
            <div>
              <h3>GARAGE MK</h3>
              <p>Dampierre-en-Burly (45570)</p>
            </div>
            <div className="receipt-ref">
              <span className="ref-badge">{lastOrder.ref}</span>
              <small>{lastOrder.dateCreated}</small>
            </div>
          </div>

          <div className="receipt-grid">
            <div className="r-cell">
              <strong>Client</strong>
              <p>{lastOrder.clientName}</p>
              <small>{lastOrder.tel} | {lastOrder.email}</small>
            </div>
            <div className="r-cell">
              <strong>Véhicule (Plaque)</strong>
              <span className="receipt-plate-pill">{lastOrder.plaque}</span>
            </div>
            <div className="r-cell">
              <strong>Date du RDV</strong>
              <p>{lastOrder.rdvDateSlot}</p>
            </div>
            <div className="r-cell">
              <strong>Statut de Paiement</strong>
              <span className={`pay-status-pill ${lastOrder.paymentMode === 'onsite' ? 'onsite' : ''}`}>
                {lastOrder.paymentMode === 'online' ? 'PAYÉ EN LIGNE (CB)' : 'À PAYER SUR PLACE AU GARAGE'}
              </span>
            </div>
          </div>

          <div className="receipt-items-table">
            <h4>Prestations & Pneumatiques</h4>
            <ul>
              {lastOrder.items.map((i, idx) => (
                <li key={idx}>
                  <span>{i.title} (x{i.qty})</span>
                  <strong>{i.qty * i.unitPrice} €</strong>
                </li>
              ))}
              {lastOrder.fittingFee > 0 && (
                <li>
                  <span>Forfait Montage / Équilibrage Atelier</span>
                  <strong>{lastOrder.fittingFee} €</strong>
                </li>
              )}
            </ul>
            <div className="receipt-total-row">
              <span>Total Général TTC</span>
              <strong>{lastOrder.total} €</strong>
            </div>
          </div>

          <div className="receipt-qr-code">
            <div className="qr-mock">
              <span className="qr-code-img">🏁</span>
              <small>Présentez ce bon ou votre nom à votre arrivée à l'atelier</small>
            </div>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-modal-print" onClick={() => window.print()}>
            🖨️ Imprimer / Enregistrer le bon
          </button>
          <button className="btn-modal-close" onClick={() => setLastOrder(null)}>
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
