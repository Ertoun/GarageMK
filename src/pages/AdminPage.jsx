import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function AdminPage() {
  const { orders, toggleOrderStatus } = useCart();

  const totalCount = orders.length;
  const pendingCount = orders.filter((o) => o.status === 'En attente').length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  return (
    <section className="section" style={{ minHeight: '80vh', paddingTop: '2rem' }}>
      <div className="container">
        <div className="admin-header" style={{ marginBottom: '2rem' }}>
          <div>
            <span className="section-tag">Back-office</span>
            <h2>⚙️ Tableau de Bord Garage MK (Admin)</h2>
            <p>Gestion et suivi des réservations et commandes clients reçues</p>
          </div>
          <Link to="/" className="btn-nav" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            ← Retour au Site
          </Link>
        </div>

        <div className="admin-stats-row">
          <div className="a-stat-card">
            <span className="a-stat-label">Commandes Totales</span>
            <strong>{totalCount}</strong>
          </div>
          <div className="a-stat-card">
            <span className="a-stat-label">Rendez-vous à venir</span>
            <strong>{pendingCount}</strong>
          </div>
          <div className="a-stat-card">
            <span className="a-stat-label">Chiffre d'Affaires estimé</span>
            <strong>{totalRevenue} €</strong>
          </div>
        </div>

        <div className="admin-orders-list" style={{ marginTop: '2.5rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Historique des Demandes & Rendez-vous</h3>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Réf</th>
                  <th>Plaque</th>
                  <th>Client</th>
                  <th>RDV</th>
                  <th>Mode Paiement</th>
                  <th>Total</th>
                  <th>Statut</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                      Aucune commande enregistrée pour le moment.
                    </td>
                  </tr>
                ) : (
                  orders.map((o) => (
                    <tr key={o.ref}>
                      <td><strong>{o.ref}</strong></td>
                      <td>
                        <span className="receipt-plate-pill" style={{ fontSize: '0.75rem' }}>
                          {o.plaque}
                        </span>
                      </td>
                      <td>
                        {o.clientName}
                        <br />
                        <small style={{ color: 'var(--text-muted)' }}>{o.tel}</small>
                      </td>
                      <td>{o.rdvDateSlot}</td>
                      <td>
                        {o.paymentMode === 'online' ? '💳 En Ligne' : '🏪 Sur Place'}
                      </td>
                      <td><strong>{o.total} €</strong></td>
                      <td>
                        <span className={`table-status-pill ${o.status === 'Confirmé' ? 'confirmed' : 'pending'}`}>
                          {o.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn-status-change"
                          onClick={() => toggleOrderStatus(o.ref)}
                        >
                          Changer statut
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
