import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function AdminPage() {
  const {
    orders,
    tiresStock,
    servicesList,
    updateTireStock,
    addTireToStock,
    deleteTireFromStock,
    updateServiceItem,
    addServiceItem,
    deleteServiceItem,
    updateOrderRdv,
    logOrderEmail,
    updateOrder,
    deleteOrder,
    resetAllDataToDefault,
    showToast
  } = useCart();

  // Navigation par onglets
  const [activeTab, setActiveTab] = useState('commandes'); // 'commandes' | 'stocks' | 'services' | 'stats'

  // Filtres commandes
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');

  // Modales Commandes
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isEditRdvModalOpen, setIsEditRdvModalOpen] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  // Formulaire d'édition de RDV
  const [editRdvDate, setEditRdvDate] = useState('');
  const [editRdvSlot, setEditRdvSlot] = useState('10:00');
  const [editRdvStatus, setEditRdvStatus] = useState('Confirmé');
  const [editRdvNote, setEditRdvNote] = useState('');

  // Formulaire d'envoi d'Email
  const [emailTemplate, setEmailTemplate] = useState('rdv-change');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');

  // Filtres stocks pneus
  const [tireSearch, setTireSearch] = useState('');
  const [tireTierFilter, setTireTierFilter] = useState('all');
  const [editingTireId, setEditingTireId] = useState(null);
  const [tempPrice, setTempPrice] = useState({});
  const [tempStock, setTempStock] = useState({});

  // Modale Ajout de pneu
  const [isAddTireModalOpen, setIsAddTireModalOpen] = useState(false);
  const [newTire, setNewTire] = useState({
    brand: 'SAILUN',
    tier: 'budget',
    tierLabel: '💰 Budget Garage MK',
    tierBadgeClass: 'budget',
    name: '',
    season: '4saisons',
    seasonLabel: '🌦️ 4 Saisons',
    seasonBadgeClass: 'saisons',
    width: '205',
    height: '55',
    diameter: 'R16',
    loadIndex: '91',
    speedIndex: 'V',
    specs: '⛽ Adhérence C • 🌧️ Freinage B • 🔊 70dB',
    price: 55,
    stockQty: 8
  });

  // Modale Ajout de prestation
  const [isAddServiceModalOpen, setIsAddServiceModalOpen] = useState(false);
  const [newService, setNewService] = useState({
    icon: '🔧',
    title: '',
    desc: '',
    bullets: ['Contrôle rigoureux', 'Pièces de qualité constructeur'],
    priceText: 'À partir de 49 €',
    price: 49,
    duration: '45 min'
  });

  // Calculs statistiques
  const totalOrdersCount = orders.length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'En attente').length;
  const confirmedOrdersCount = orders.filter((o) => o.status === 'Confirmé' || o.status.includes('Pièces')).length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const onlineRevenue = orders.filter((o) => o.paymentMode === 'online').reduce((sum, o) => sum + (o.total || 0), 0);
  const onsiteRevenue = orders.filter((o) => o.paymentMode === 'onsite').reduce((sum, o) => sum + (o.total || 0), 0);

  // Filtrage des commandes
  const filteredOrders = orders.filter((o) => {
    const q = orderSearch.trim().toLowerCase();
    const searchMatch =
      !q ||
      o.ref.toLowerCase().includes(q) ||
      o.clientName.toLowerCase().includes(q) ||
      o.plaque.toLowerCase().includes(q) ||
      (o.tel && o.tel.includes(q)) ||
      (o.email && o.email.toLowerCase().includes(q));

    const statusMatch = orderStatusFilter === 'all' || o.status === orderStatusFilter;
    return searchMatch && statusMatch;
  });

  // Filtrage des stocks de pneus
  const filteredTires = tiresStock.filter((t) => {
    const q = tireSearch.trim().toLowerCase();
    const searchMatch =
      !q ||
      t.brand.toLowerCase().includes(q) ||
      t.name.toLowerCase().includes(q) ||
      t.sizeTag.toLowerCase().includes(q) ||
      t.width.includes(q);

    const tierMatch = tireTierFilter === 'all' || t.tier === tireTierFilter;
    return searchMatch && tierMatch;
  });

  // ==========================================
  // HANDLERS COMMANDES & RDV
  // ==========================================
  const handleOpenEditRdv = (order) => {
    setSelectedOrder(order);
    setEditRdvDate(order.rdvDate || '');
    setEditRdvSlot(order.rdvSlot || '10:00');
    setEditRdvStatus(order.status || 'Confirmé');
    setEditRdvNote('');
    setIsEditRdvModalOpen(true);
  };

  const handleSaveRdvChange = (e) => {
    e.preventDefault();
    if (!selectedOrder) return;
    updateOrderRdv(selectedOrder.ref, editRdvDate, editRdvSlot, editRdvStatus, editRdvNote);
    setIsEditRdvModalOpen(false);
  };

  // ==========================================
  // GÉNÉRATEUR D'EMAILS CLIENTS
  // ==========================================
  const handleOpenEmailModal = (order, defaultType = 'rdv-change') => {
    setSelectedOrder(order);
    setEmailTemplate(defaultType);
    applyEmailTemplate(defaultType, order);
    setIsEmailModalOpen(true);
  };

  const applyEmailTemplate = (type, order = selectedOrder) => {
    if (!order) return;
    const clientFirstName = order.clientName ? order.clientName.split(' ')[0] : 'Client';
    const garageContact = `Garage MK Dampierre\n📍 Zone Artisanale, 45570 Dampierre-en-Burly\n📞 06 00 00 00 00 | ✉️ contact@garagemk.fr`;

    if (type === 'rdv-change') {
      setEmailSubject(`[Garage MK] Mise à jour de votre rendez-vous — Commande ${order.ref}`);
      setEmailBody(
`Bonjour ${clientFirstName},

Nous vous informons d'une mise à jour concernant votre rendez-vous d'intervention pour votre véhicule (${order.plaque}).

📅 Nouveau créneau prévu : ${order.rdvDateSlot}
📦 Détail de votre commande :
${order.items.map((it) => `- ${it.qty}x ${it.title}`).join('\n')}
${order.fittingFee > 0 ? `Option : Forfait montage & équilibrage atelier inclus\n` : ''}
💰 Montant total : ${order.total} € (${order.paymentMode === 'online' ? 'Règlement en ligne validé' : 'À régler au garage le jour du RDV'})

Si cette date vous convient, vous n'avez rien à faire. En cas d'indisponibilité, merci de nous contacter directement au 06 00 00 00 00 pour convenir d'un autre créneau.

Cordialement,
L'équipe du Garage MK
${garageContact}`
      );
    } else if (type === 'pieces-recues') {
      setEmailSubject(`[Garage MK] Vos pneus / pièces sont bien arrivés à l'atelier — ${order.ref}`);
      setEmailBody(
`Bonjour ${clientFirstName},

Bonne nouvelle ! Vos pneumatiques et pièces commandés pour votre véhicule (${order.plaque}) sont bien arrivés au Garage MK et ont été contrôlés par notre chef d'atelier.

🔧 Tout est prêt pour votre intervention prévue le :
📅 ${order.rdvDateSlot}

Nous vous remercions de votre confiance et nous réjouissons de vous accueillir.

Cordialement,
L'équipe du Garage MK
${garageContact}`
      );
    } else if (type === 'pieces-commande') {
      setEmailSubject(`[Garage MK] Approvisionnement de vos pièces en cours — Commande ${order.ref}`);
      setEmailBody(
`Bonjour ${clientFirstName},

Nous vous confirmons que vos pneus / pièces ont été commandés auprès de nos fournisseurs partenaires certifiés pour votre véhicule (${order.plaque}).

Le délai d'approvisionnement moyen est de 24h à 48h. Votre rendez-vous est maintenu pour le :
📅 ${order.rdvDateSlot}

Nous vous tiendrons informé dès réception des pièces dans nos ateliers.

Cordialement,
L'équipe du Garage MK
${garageContact}`
      );
    } else if (type === 'pret') {
      setEmailSubject(`[Garage MK] Véhicule prêt / Intervention terminée — ${order.ref}`);
      setEmailBody(
`Bonjour ${clientFirstName},

L'intervention sur votre véhicule (${order.plaque}) est désormais terminée. Vos nouveaux pneus ont été montés, équilibrés et les points de sécurité ont été vérifiés avec soin.

🚗 Votre véhicule est prêt à être récupéré dès maintenant au Garage MK.
${order.paymentMode === 'onsite' ? `Reste à régler au comptoir : ${order.total} € (CB, Espèces ou Chèque).\n` : ''}
Merci d'avoir choisi le Garage MK pour l'entretien de votre véhicule !

Cordialement,
L'équipe du Garage MK
${garageContact}`
      );
    } else {
      setEmailSubject(`[Garage MK] Information concernant votre commande ${order.ref}`);
      setEmailBody(
`Bonjour ${clientFirstName},

Concernant votre commande ${order.ref} pour le véhicule ${order.plaque} :

[Écrivez votre message personnalisé ici...]

Nous restons à votre entière disposition au 06 00 00 00 00.

Cordialement,
L'équipe du Garage MK
${garageContact}`
      );
    }
  };

  const handleSendMailto = () => {
    if (!selectedOrder) return;
    const mailtoUrl = `mailto:${selectedOrder.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoUrl;
    logOrderEmail(selectedOrder.ref, emailSubject, emailBody.substring(0, 100));
    setIsEmailModalOpen(false);
  };

  const handleCopyEmail = () => {
    if (!selectedOrder) return;
    navigator.clipboard.writeText(`Objet : ${emailSubject}\n\n${emailBody}`);
    logOrderEmail(selectedOrder.ref, emailSubject, emailBody.substring(0, 100));
    showToast('📋 Message copié dans le presse-papier !');
    setIsEmailModalOpen(false);
  };

  // ==========================================
  // HANDLERS STOCKS DE PNEUS
  // ==========================================
  const handleQuickQtyChange = (tire, delta) => {
    const baseQty =
      tempStock[tire.id] !== undefined ? Number(tempStock[tire.id]) : (tire.stockQty ?? 8);
    const newQty = Math.max(0, baseQty + delta);
    setTempStock((prev) => {
      const next = { ...prev };
      delete next[tire.id];
      return next;
    });
    updateTireStock(tire.id, { stockQty: newQty });
  };

  const handleSaveTireInline = (tireId) => {
    const changes = {};
    if (tempPrice[tireId] !== undefined) changes.price = Number(tempPrice[tireId]);
    if (tempStock[tireId] !== undefined) changes.stockQty = Number(tempStock[tireId]);
    updateTireStock(tireId, changes);
    setTempPrice((prev) => {
      const next = { ...prev };
      delete next[tireId];
      return next;
    });
    setTempStock((prev) => {
      const next = { ...prev };
      delete next[tireId];
      return next;
    });
    setEditingTireId(null);
  };

  const handleCreateNewTire = (e) => {
    e.preventDefault();
    if (!newTire.name || !newTire.price) {
      showToast('⚠️ Renseignez le nom du modèle et le prix.');
      return;
    }

    const sizeTag = `${newTire.width}/${newTire.height} ${newTire.diameter} ${newTire.loadIndex}${newTire.speedIndex}`;
    const tierMap = {
      budget: { label: '💰 Budget Garage MK', badge: 'budget' },
      milieu: { label: '🔵 Milieu de gamme', badge: 'milieu' },
      premium: { label: '⚫ Premium', badge: 'premium' }
    };

    addTireToStock({
      ...newTire,
      sizeTag,
      tierLabel: tierMap[newTire.tier].label,
      tierBadgeClass: tierMap[newTire.tier].badge,
      seasonLabel: newTire.season === 'ete' ? '☀️ Pneu Été' : newTire.season === 'hiver' ? '❄️ Pneu Hiver' : '🌦️ 4 Saisons (3PMSF)',
      seasonBadgeClass: newTire.season === 'ete' ? 'ete' : newTire.season === 'hiver' ? 'hiver' : 'saisons'
    });

    setIsAddTireModalOpen(false);
    setNewTire({
      brand: 'SAILUN',
      tier: 'budget',
      name: '',
      season: '4saisons',
      width: '205',
      height: '55',
      diameter: 'R16',
      loadIndex: '91',
      speedIndex: 'V',
      specs: '⛽ Adhérence C • 🌧️ Freinage B • 🔊 70dB',
      price: 55,
      stockQty: 8
    });
  };

  // ==========================================
  // HANDLERS PRESTATIONS
  // ==========================================
  const handleCreateNewService = (e) => {
    e.preventDefault();
    if (!newService.title || !newService.price) {
      showToast('⚠️ Renseignez le titre et le prix de la prestation.');
      return;
    }
    addServiceItem({
      ...newService,
      priceText: `À partir de ${newService.price} €`
    });
    setIsAddServiceModalOpen(false);
    setNewService({
      icon: '🔧',
      title: '',
      desc: '',
      bullets: ['Contrôle rigoureux', 'Pièces de qualité constructeur'],
      priceText: 'À partir de 49 €',
      price: 49,
      duration: '45 min'
    });
  };

  return (
    <section className="section admin-dashboard-section" style={{ minHeight: '85vh', paddingTop: '2rem' }}>
      <div className="container">
        {/* EN-TÊTE DASHBOARD */}
        <div className="admin-header-row">
          <div>
            <div className="admin-title-badge">
              <span className="pulse-dot"></span> Back-Office Garage MK • Dampierre-en-Burly
            </div>
            <h2>⚙️ Gestion d'Atelier & Back-Office</h2>
            <p>Pilotez vos stocks de pneus, vos prestations d'atelier, et gérez vos rendez-vous clients avec relances e-mail.</p>
          </div>
          <div className="admin-top-actions">
            <button
              className="btn-admin-reset"
              onClick={() => {
                if (window.confirm('Voulez-vous réinitialiser toutes les données aux valeurs d\'origine ?')) {
                  resetAllDataToDefault();
                }
              }}
              title="Réinitialiser les stocks et commandes aux valeurs par défaut"
            >
              ↺ Données usine
            </button>
            <Link to="/" className="btn-return-site">
              ← Retour au Site Client
            </Link>
          </div>
        </div>

        {/* ONGLETS PRINCIPAUX */}
        <div className="admin-tabs-nav">
          <button
            className={`admin-tab-btn ${activeTab === 'commandes' ? 'active' : ''}`}
            onClick={() => setActiveTab('commandes')}
          >
            📦 Commandes & Rendez-vous
            <span className="tab-counter-badge">{orders.length}</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'stocks' ? 'active' : ''}`}
            onClick={() => setActiveTab('stocks')}
          >
            🛞 Stocks de Pneus (14 Marques)
            <span className="tab-counter-badge">{tiresStock.length}</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => setActiveTab('services')}
          >
            🛠️ Prestations Atelier
            <span className="tab-counter-badge">{servicesList.length}</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            📊 Statistiques & Recettes
          </button>
        </div>

        {/* ==================================================== */}
        {/* ONGLET 1 : COMMANDES & RENDEZ-VOUS                  */}
        {/* ==================================================== */}
        {activeTab === 'commandes' && (
          <div className="admin-tab-content">
            {/* KPI Cards */}
            <div className="admin-stats-row">
              <div className="a-stat-card">
                <span className="a-stat-label">Total Commandes</span>
                <strong>{totalOrdersCount}</strong>
                <small className="stat-sub">Passées en ligne ou comptoir</small>
              </div>
              <div className="a-stat-card highlight">
                <span className="a-stat-label">Rendez-vous à venir</span>
                <strong>{confirmedOrdersCount}</strong>
                <small className="stat-sub">À l'atelier Garage MK</small>
              </div>
              <div className="a-stat-card">
                <span className="a-stat-label">En attente confirmation</span>
                <strong style={{ color: '#f59e0b' }}>{pendingOrdersCount}</strong>
                <small className="stat-sub">Nécessite contact client</small>
              </div>
              <div className="a-stat-card">
                <span className="a-stat-label">Chiffre d'Affaires</span>
                <strong>{totalRevenue} €</strong>
                <small className="stat-sub">CB: {onlineRevenue} € | Sur place: {onsiteRevenue} €</small>
              </div>
            </div>

            {/* Barre de recherche et filtre de statut */}
            <div className="admin-filter-bar">
              <div className="search-input-wrap">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Rechercher par client, plaque, réf, téléphone, email..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                />
                {orderSearch && (
                  <button className="btn-clear-search" onClick={() => setOrderSearch('')}>✕</button>
                )}
              </div>

              <div className="status-filter-pills">
                {['all', 'En attente', 'Confirmé', 'Pièces reçues au garage', 'Prêt pour intervention', 'Terminé'].map((st) => (
                  <button
                    key={st}
                    className={`status-pill-btn ${orderStatusFilter === st ? 'active' : ''}`}
                    onClick={() => setOrderStatusFilter(st)}
                  >
                    {st === 'all' ? 'Toutes les commandes' : st}
                  </button>
                ))}
              </div>
            </div>

            {/* Tableau des commandes */}
            <div className="admin-table-card">
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Réf & Date</th>
                      <th>Véhicule</th>
                      <th>Client</th>
                      <th>Rendez-vous (Date & Heure)</th>
                      <th>Articles & Prestations</th>
                      <th>Total & Paiement</th>
                      <th>Statut</th>
                      <th style={{ textAlign: 'center' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan="8" className="empty-table-msg">
                          Aucune commande ne correspond à ces critères.
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((o) => (
                        <tr key={o.ref} className="order-table-row">
                          <td data-label="Réf">
                            <div className="td-cell-value">
                              <strong>{o.ref}</strong>
                              <div className="date-sub">{o.dateCreated}</div>
                            </div>
                          </td>
                          <td data-label="Véhicule">
                            <span className="receipt-plate-pill">
                              <span className="fr-dot">FR</span> {o.plaque}
                            </span>
                          </td>
                          <td data-label="Client">
                            <div className="td-cell-value">
                              <div className="client-name">{o.clientName}</div>
                              <div className="client-contact-links">
                                <a href={`tel:${o.tel}`} title="Appeler ce client">📞 {o.tel}</a>
                                <a href={`mailto:${o.email}`} title="Envoyer un email">✉️ {o.email}</a>
                              </div>
                            </div>
                          </td>
                          <td data-label="RDV">
                            <div className="td-cell-value">
                              <div className="rdv-badge-inline">
                                📅 <strong>{o.rdvDateSlot}</strong>
                              </div>
                              {o.notes && <div className="order-note-snippet" title={o.notes}>📝 Note: {o.notes}</div>}
                            </div>
                          </td>
                          <td data-label="Articles">
                            <div className="order-items-snippet">
                              {o.items?.map((it, idx) => (
                                <div key={idx} className="item-line">
                                  <span>{it.qty}x</span> {it.title}
                                </div>
                              ))}
                              {o.fittingFee > 0 && (
                                <div className="item-line fee">✓ Montage & Équilibrage inclus ({o.fittingFee} €)</div>
                              )}
                            </div>
                          </td>
                          <td data-label="Total">
                            <div className="td-cell-value td-total-inline">
                              <div className="price-bold">{o.total} €</div>
                              <span className={`pay-pill ${o.paymentMode}`}>
                                {o.paymentMode === 'online' ? '💳 CB en ligne' : '🏪 Sur place'}
                              </span>
                            </div>
                          </td>
                          <td data-label="Statut">
                            <select
                              className={`status-select ${o.status.toLowerCase().replace(/\s+/g, '-')}`}
                              value={o.status}
                              onChange={(e) => updateOrder(o.ref, { status: e.target.value })}
                            >
                              <option value="En attente">⏳ En attente</option>
                              <option value="Confirmé">✅ Confirmé</option>
                              <option value="Pièces en commande">📦 Pièces en commande</option>
                              <option value="Pièces reçues au garage">🛞 Pièces reçues au garage</option>
                              <option value="Prêt pour intervention">🔧 Prêt pour intervention</option>
                              <option value="Terminé">🏁 Terminé / Réglé</option>
                              <option value="Annulé">✕ Annulé</option>
                            </select>
                          </td>
                          <td data-label="Actions">
                            <div className="table-actions-cell">
                              <button
                                className="btn-action-calendar"
                                onClick={() => handleOpenEditRdv(o)}
                                title="Modifier la date de RDV et voir les détails"
                              >
                                📅 Modifier RDV
                              </button>
                              <button
                                className="btn-action-email"
                                onClick={() => handleOpenEmailModal(o, 'rdv-change')}
                                title="Envoyer un e-mail à ce client"
                              >
                                ✉️ Email
                              </button>
                              <button
                                className="btn-action-delete"
                                onClick={() => {
                                  if (window.confirm(`Supprimer la commande ${o.ref} ?`)) {
                                    deleteOrder(o.ref);
                                  }
                                }}
                                title="Supprimer la commande"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* ONGLET 2 : STOCKS DE PNEUS                           */}
        {/* ==================================================== */}
        {activeTab === 'stocks' && (
          <div className="admin-tab-content">
            <div className="stocks-top-bar">
              <div className="stocks-search-group">
                <input
                  type="text"
                  placeholder="Filtrer par marque (Sailun, Michelin...), modèle ou taille (ex: 205/55)..."
                  value={tireSearch}
                  onChange={(e) => setTireSearch(e.target.value)}
                  className="search-input-field"
                />
                <select
                  value={tireTierFilter}
                  onChange={(e) => setTireTierFilter(e.target.value)}
                  className="tier-select-filter"
                >
                  <option value="all">Toutes les gammes</option>
                  <option value="budget">💰 Budget Garage MK</option>
                  <option value="milieu">🔵 Milieu de gamme</option>
                  <option value="premium">⚫ Premium</option>
                </select>
              </div>

              <button
                className="btn-add-new-tire"
                onClick={() => setIsAddTireModalOpen(true)}
              >
                ➕ Ajouter un pneu au stock
              </button>
            </div>

            {/* Tableau gestion des stocks */}
            <div className="admin-table-card">
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Marque & Logo</th>
                      <th>Modèle</th>
                      <th>Dimensions</th>
                      <th>Gamme & Saison</th>
                      <th>Prix Unitaire (€)</th>
                      <th>Stock Atelier</th>
                      <th>État</th>
                      <th style={{ textAlign: 'center' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTires.length === 0 ? (
                      <tr>
                        <td colSpan="8" className="empty-table-msg">
                          Aucun pneu ne correspond aux filtres.
                        </td>
                      </tr>
                    ) : (
                      filteredTires.map((tire) => {
                        const hasUnsavedChanges =
                          editingTireId === tire.id ||
                          tempPrice[tire.id] !== undefined ||
                          tempStock[tire.id] !== undefined;

                        return (
                        <tr key={tire.id} className="tire-stock-row">
                          <td data-label="Marque">
                            <div className="brand-logo-cell">
                              <img
                                src={`/brands/${tire.brand.toLowerCase()}.svg`}
                                alt={tire.brand}
                                className="admin-brand-logo"
                                onError={(e) => { e.target.style.display = 'none'; }}
                              />
                              <strong>{tire.brand}</strong>
                            </div>
                          </td>
                          <td data-label="Modèle">
                            <div>
                              <strong>{tire.name}</strong>
                              <div className="specs-sub">{tire.specs}</div>
                            </div>
                          </td>
                          <td data-label="Dimension">
                            <span className="size-badge-mono">{tire.sizeTag}</span>
                          </td>
                          <td data-label="Gamme">
                            <div>
                              <span className={`tier-badge-pill ${tire.tierBadgeClass}`}>
                                {tire.tier === 'budget' ? '💰 Budget' : tire.tier === 'milieu' ? '🔵 Milieu' : '⚫ Premium'}
                              </span>
                              <div className="season-sub">{tire.seasonLabel}</div>
                            </div>
                          </td>
                          <td data-label="Prix (€)">
                            <div className="inline-edit-wrap">
                              <input
                                type="number"
                                className="admin-input-num price-input"
                                value={tempPrice[tire.id] !== undefined ? tempPrice[tire.id] : tire.price}
                                onChange={(e) => {
                                  setTempPrice({ ...tempPrice, [tire.id]: e.target.value });
                                  setEditingTireId(tire.id);
                                }}
                              />
                              <span>€</span>
                            </div>
                          </td>
                          <td data-label="Stock">
                            <div className="stock-qty-control">
                              <button
                                className="btn-qty-mini"
                                onClick={() => handleQuickQtyChange(tire, -2)}
                                title="Enlever 2 pneus"
                              >
                                -2
                              </button>
                              <input
                                type="number"
                                className="admin-input-num qty-input"
                                value={tempStock[tire.id] !== undefined ? tempStock[tire.id] : (tire.stockQty ?? 8)}
                                onChange={(e) => {
                                  setTempStock({ ...tempStock, [tire.id]: e.target.value });
                                  setEditingTireId(tire.id);
                                }}
                              />
                              <button
                                className="btn-qty-mini"
                                onClick={() => handleQuickQtyChange(tire, +2)}
                                title="Ajouter 2 pneus"
                              >
                                +2
                              </button>
                              <button
                                className="btn-qty-mini plus4"
                                onClick={() => handleQuickQtyChange(tire, +4)}
                                title="Ajouter 4 pneus"
                              >
                                +4
                              </button>
                            </div>
                          </td>
                          <td data-label="État">
                            {(tire.stockQty ?? 8) > 4 ? (
                              <span className="stock-status in">🟢 Dispo ({(tire.stockQty ?? 8)})</span>
                            ) : (tire.stockQty ?? 8) > 0 ? (
                              <span className="stock-status low">🟠 Faible ({(tire.stockQty ?? 8)})</span>
                            ) : (
                              <span className="stock-status out">🔴 Rupture (0)</span>
                            )}
                          </td>
                          <td data-label="Actions">
                            <div className="table-actions-cell">
                              {hasUnsavedChanges && (
                                <button
                                  className="btn-save-inline"
                                  onClick={() => handleSaveTireInline(tire.id)}
                                  title="Enregistrer les modifications de prix/stock"
                                >
                                  💾 Sauvegarder
                                </button>
                              )}
                              <button
                                className="btn-action-delete"
                                onClick={() => {
                                  if (window.confirm(`Supprimer ${tire.brand} ${tire.name} du catalogue ?`)) {
                                    deleteTireFromStock(tire.id);
                                  }
                                }}
                                title="Supprimer ce pneu"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* ONGLET 3 : PRESTATIONS ATELIER                       */}
        {/* ==================================================== */}
        {activeTab === 'services' && (
          <div className="admin-tab-content">
            <div className="stocks-top-bar">
              <div>
                <h3>Prestations et Forfaits d'Atelier au Garage MK</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Ajustez vos tarifs horaires et forfaits de révision qui apparaissent sur la page "Prestations" et dans le panier.
                </p>
              </div>
              <button
                className="btn-add-new-tire"
                onClick={() => setIsAddServiceModalOpen(true)}
              >
                ➕ Ajouter une prestation
              </button>
            </div>

            <div className="admin-services-grid">
              {servicesList.map((srv) => (
                <div key={srv.id} className="admin-service-card">
                  <div className="service-card-top">
                    <span className="srv-icon-large">{srv.icon}</span>
                    <div>
                      <h4>{srv.title}</h4>
                      <small className="srv-duration">⏱️ Durée : {srv.duration || '45 min'}</small>
                    </div>
                  </div>

                  <p className="srv-desc-text">{srv.desc}</p>

                  <div className="srv-edit-fields">
                    <div className="field-inline">
                      <label>Prix appliqué au panier (€) :</label>
                      <input
                        type="number"
                        value={srv.price}
                        onChange={(e) => updateServiceItem(srv.id, { price: Number(e.target.value), priceText: `À partir de ${e.target.value} €` })}
                        className="admin-input-num"
                      />
                    </div>
                    <div className="field-inline">
                      <label>Texte affiché sur le site :</label>
                      <input
                        type="text"
                        value={srv.priceText}
                        onChange={(e) => updateServiceItem(srv.id, { priceText: e.target.value })}
                        className="admin-input-text"
                      />
                    </div>
                  </div>

                  <div className="srv-actions-bottom">
                    <button
                      className="btn-toggle-active"
                      onClick={() => updateServiceItem(srv.id, { active: srv.active === false ? true : false })}
                    >
                      {srv.active !== false ? '✅ Activé sur le site' : '⏸️ Masqué'}
                    </button>
                    <button
                      className="btn-delete-srv"
                      onClick={() => {
                        if (window.confirm(`Supprimer la prestation "${srv.title}" ?`)) {
                          deleteServiceItem(srv.id);
                        }
                      }}
                    >
                      🗑️ Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* ONGLET 4 : STATISTIQUES & RECETTES                   */}
        {/* ==================================================== */}
        {activeTab === 'stats' && (
          <div className="admin-tab-content">
            <div className="admin-stats-overview">
              <div className="stats-header-card">
                <h3>Bilan Commercial & Activité Atelier</h3>
                <p>Aperçu en temps réel de votre chiffre d'affaires et de vos flux de réservations.</p>
              </div>

              <div className="stats-kpi-grid">
                <div className="kpi-box">
                  <span className="kpi-label">Chiffre d'Affaires Global</span>
                  <span className="kpi-val">{totalRevenue} €</span>
                  <span className="kpi-sub">Total facturé & réservé</span>
                </div>
                <div className="kpi-box green">
                  <span className="kpi-label">Paiements En Ligne Sécurisés</span>
                  <span className="kpi-val">{onlineRevenue} €</span>
                  <span className="kpi-sub">{orders.filter(o => o.paymentMode === 'online').length} commande(s) réglée(s)</span>
                </div>
                <div className="kpi-box orange">
                  <span className="kpi-label">Règlements Prévus Sur Place</span>
                  <span className="kpi-val">{onsiteRevenue} €</span>
                  <span className="kpi-sub">{orders.filter(o => o.paymentMode === 'onsite').length} passage(s) en caisse au garage</span>
                </div>
                <div className="kpi-box blue">
                  <span className="kpi-label">Taux de Confirmation</span>
                  <span className="kpi-val">
                    {totalOrdersCount > 0 ? Math.round(((totalOrdersCount - pendingOrdersCount) / totalOrdersCount) * 100) : 100}%
                  </span>
                  <span className="kpi-sub">Interventions validées</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==================================================== */}
      {/* MODALE : MODIFICATION RDV & DÉTAILS DE COMMANDE      */}
      {/* ==================================================== */}
      {isEditRdvModalOpen && selectedOrder && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-card">
            <div className="admin-modal-header">
              <div>
                <span className="section-tag">Gestion d'Intervention</span>
                <h3>Détails Commande & Reprogrammation RDV : {selectedOrder.ref}</h3>
              </div>
              <button className="btn-close-modal" onClick={() => setIsEditRdvModalOpen(false)}>✕</button>
            </div>

            <div className="modal-body-grid">
              {/* Colonne gauche : infos client & commande */}
              <div className="modal-order-summary">
                <div className="summary-section">
                  <h4>🚗 Véhicule & Client</h4>
                  <p><strong>Client :</strong> {selectedOrder.clientName}</p>
                  <p><strong>Plaque :</strong> <span className="receipt-plate-pill">{selectedOrder.plaque}</span></p>
                  <p><strong>Téléphone :</strong> <a href={`tel:${selectedOrder.tel}`}>{selectedOrder.tel}</a></p>
                  <p><strong>Email :</strong> <a href={`mailto:${selectedOrder.email}`}>{selectedOrder.email}</a></p>
                </div>

                <div className="summary-section">
                  <h4>📦 Articles Commandés</h4>
                  <ul className="modal-items-list">
                    {selectedOrder.items?.map((it, idx) => (
                      <li key={idx}>
                        <strong>{it.qty}x</strong> {it.title} — {it.qty * it.unitPrice} €
                      </li>
                    ))}
                    {selectedOrder.fittingFee > 0 && (
                      <li className="fitting-fee-line">
                        ✓ Forfait Montage & Équilibrage : {selectedOrder.fittingFee} €
                      </li>
                    )}
                  </ul>
                  <div className="modal-total-line">
                    <span>Total à régler :</span>
                    <strong>{selectedOrder.total} € ({selectedOrder.paymentMode === 'online' ? 'Payé en ligne' : 'Sur place'})</strong>
                  </div>
                </div>

                {selectedOrder.notes && (
                  <div className="summary-section notes">
                    <h4>📝 Notes du client</h4>
                    <p>{selectedOrder.notes}</p>
                  </div>
                )}

                {/* Historique de la commande */}
                <div className="summary-section history">
                  <h4>🕒 Historique & Événements</h4>
                  <div className="history-timeline">
                    {selectedOrder.history?.map((h, i) => (
                      <div key={i} className="timeline-item">
                        <small>{h.date}</small>
                        <p>{h.action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Colonne droite : Formulaire de changement de RDV */}
              <div className="modal-rdv-form-pane">
                <h4>📅 Reprogrammer le Rendez-vous</h4>
                <form onSubmit={handleSaveRdvChange}>
                  <div className="form-group">
                    <label>Nouvelle Date de Rendez-vous *</label>
                    <input
                      type="date"
                      value={editRdvDate}
                      onChange={(e) => setEditRdvDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Nouveau Créneau Horaire *</label>
                    <select
                      value={editRdvSlot}
                      onChange={(e) => setEditRdvSlot(e.target.value)}
                      required
                    >
                      <option value="08:30">08h30 - 09h30</option>
                      <option value="10:00">10h00 - 11h00</option>
                      <option value="11:30">11h30 - 12h30</option>
                      <option value="14:00">14h00 - 15h00</option>
                      <option value="15:30">15h30 - 16h30</option>
                      <option value="17:00">17h00 - 18h00</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Statut de la commande</label>
                    <select
                      value={editRdvStatus}
                      onChange={(e) => setEditRdvStatus(e.target.value)}
                    >
                      <option value="En attente">⏳ En attente de confirmation</option>
                      <option value="Confirmé">✅ Confirmé</option>
                      <option value="Pièces en commande">📦 Pièces en commande fournisseur</option>
                      <option value="Pièces reçues au garage">🛞 Pièces reçues au garage</option>
                      <option value="Prêt pour intervention">🔧 Prêt pour intervention</option>
                      <option value="Terminé">🏁 Terminé / Restitué</option>
                      <option value="Annulé">✕ Annulé</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Motif ou note atelier (Optionnel)</label>
                    <textarea
                      rows="2"
                      placeholder="Ex: Report convenu par téléphone, livraison des pneus décalée au matin..."
                      value={editRdvNote}
                      onChange={(e) => setEditRdvNote(e.target.value)}
                    ></textarea>
                  </div>

                  <div className="modal-actions-bar">
                    <button type="submit" className="btn-save-modal">
                      💾 Enregistrer le RDV
                    </button>
                    <button
                      type="button"
                      className="btn-trigger-email"
                      onClick={() => {
                        setIsEditRdvModalOpen(false);
                        handleOpenEmailModal(selectedOrder, 'rdv-change');
                      }}
                    >
                      ✉️ Notifier le client par Email
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODALE : ENVOI D'EMAIL PRO AU CLIENT                 */}
      {/* ==================================================== */}
      {isEmailModalOpen && selectedOrder && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-card email-modal">
            <div className="admin-modal-header">
              <div>
                <span className="section-tag">Communication Client</span>
                <h3>✉️ Contacter le client par Email — {selectedOrder.clientName}</h3>
                <p>Destinataire : <strong>{selectedOrder.email}</strong> • Véhicule : {selectedOrder.plaque}</p>
              </div>
              <button className="btn-close-modal" onClick={() => setIsEmailModalOpen(false)}>✕</button>
            </div>

            <div className="email-template-selector">
              <label>Sélectionner un modèle d'e-mail pré-rempli :</label>
              <div className="template-pills-row">
                <button
                  type="button"
                  className={`tpl-pill ${emailTemplate === 'rdv-change' ? 'active' : ''}`}
                  onClick={() => {
                    setEmailTemplate('rdv-change');
                    applyEmailTemplate('rdv-change');
                  }}
                >
                  📅 Changement de Date RDV
                </button>
                <button
                  type="button"
                  className={`tpl-pill ${emailTemplate === 'pieces-recues' ? 'active' : ''}`}
                  onClick={() => {
                    setEmailTemplate('pieces-recues');
                    applyEmailTemplate('pieces-recues');
                  }}
                >
                  🛞 Pièces reçues au garage
                </button>
                <button
                  type="button"
                  className={`tpl-pill ${emailTemplate === 'pieces-commande' ? 'active' : ''}`}
                  onClick={() => {
                    setEmailTemplate('pieces-commande');
                    applyEmailTemplate('pieces-commande');
                  }}
                >
                  📦 Approvisionnement en cours
                </button>
                <button
                  type="button"
                  className={`tpl-pill ${emailTemplate === 'pret' ? 'active' : ''}`}
                  onClick={() => {
                    setEmailTemplate('pret');
                    applyEmailTemplate('pret');
                  }}
                >
                  🚗 Véhicule prêt / Terminé
                </button>
                <button
                  type="button"
                  className={`tpl-pill ${emailTemplate === 'custom' ? 'active' : ''}`}
                  onClick={() => {
                    setEmailTemplate('custom');
                    applyEmailTemplate('custom');
                  }}
                >
                  💬 Message libre
                </button>
              </div>
            </div>

            <div className="email-editor-form">
              <div className="form-group">
                <label>Objet de l'e-mail :</label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Corps du message (personnalisable) :</label>
                <textarea
                  rows="12"
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  className="email-textarea"
                ></textarea>
              </div>

              <div className="email-actions-row">
                <button
                  type="button"
                  className="btn-open-mailto"
                  onClick={handleSendMailto}
                  title="Ouvre votre logiciel de messagerie par défaut (Outlook, Apple Mail, Gmail, etc.)"
                >
                  🚀 Ouvrir dans ma messagerie (mailto)
                </button>
                <button
                  type="button"
                  className="btn-copy-email"
                  onClick={handleCopyEmail}
                  title="Copie le texte pour l'envoyer via WhatsApp, SMS ou webmail"
                >
                  📋 Copier le message & Enregistrer
                </button>
                <button
                  type="button"
                  className="btn-cancel-modal"
                  onClick={() => setIsEmailModalOpen(false)}
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODALE : AJOUTER UN NOUVEAU PNEU AU STOCK            */}
      {/* ==================================================== */}
      {isAddTireModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-card">
            <div className="admin-modal-header">
              <div>
                <span className="section-tag">Catalogue Pneus</span>
                <h3>➕ Ajouter une nouvelle référence au stock</h3>
              </div>
              <button className="btn-close-modal" onClick={() => setIsAddTireModalOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleCreateNewTire} className="add-tire-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label>Marque</label>
                  <select
                    value={newTire.brand}
                    onChange={(e) => setNewTire({ ...newTire, brand: e.target.value })}
                  >
                    <optgroup label="💰 Budget Garage MK">
                      <option value="TOMKET">Tomket</option>
                      <option value="SAILUN">Sailun</option>
                      <option value="TRACMAX">Tracmax</option>
                      <option value="WESTLAKE">Westlake</option>
                    </optgroup>
                    <optgroup label="🔵 Milieu de gamme">
                      <option value="HANKOOK">Hankook</option>
                      <option value="NEXEN">Nexen</option>
                      <option value="KUMHO">Kumho</option>
                      <option value="FALKEN">Falken</option>
                      <option value="UNIROYAL">Uniroyal</option>
                    </optgroup>
                    <optgroup label="⚫ Premium">
                      <option value="MICHELIN">Michelin</option>
                      <option value="CONTINENTAL">Continental</option>
                      <option value="BRIDGESTONE">Bridgestone</option>
                      <option value="GOODYEAR">Goodyear</option>
                      <option value="PIRELLI">Pirelli</option>
                    </optgroup>
                  </select>
                </div>

                <div className="form-group">
                  <label>Gamme</label>
                  <select
                    value={newTire.tier}
                    onChange={(e) => setNewTire({ ...newTire, tier: e.target.value })}
                  >
                    <option value="budget">💰 Budget Garage MK</option>
                    <option value="milieu">🔵 Milieu de gamme</option>
                    <option value="premium">⚫ Premium</option>
                  </select>
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Nom du modèle *</label>
                  <input
                    type="text"
                    placeholder="Ex: Atrezzo 4Seasons, Pilot Sport 5..."
                    value={newTire.name}
                    onChange={(e) => setNewTire({ ...newTire, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Saison</label>
                  <select
                    value={newTire.season}
                    onChange={(e) => setNewTire({ ...newTire, season: e.target.value })}
                  >
                    <option value="4saisons">🌦️ 4 Saisons (3PMSF)</option>
                    <option value="ete">☀️ Pneu Été</option>
                    <option value="hiver">❄️ Pneu Hiver</option>
                  </select>
                </div>
              </div>

              <div className="form-row-3">
                <div className="form-group">
                  <label>Largeur</label>
                  <input
                    type="text"
                    value={newTire.width}
                    onChange={(e) => setNewTire({ ...newTire, width: e.target.value })}
                    placeholder="205"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Hauteur</label>
                  <input
                    type="text"
                    value={newTire.height}
                    onChange={(e) => setNewTire({ ...newTire, height: e.target.value })}
                    placeholder="55"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Diamètre</label>
                  <input
                    type="text"
                    value={newTire.diameter}
                    onChange={(e) => setNewTire({ ...newTire, diameter: e.target.value })}
                    placeholder="R16"
                    required
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Prix unitaire (€) *</label>
                  <input
                    type="number"
                    value={newTire.price}
                    onChange={(e) => setNewTire({ ...newTire, price: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Quantité en stock atelier *</label>
                  <input
                    type="number"
                    value={newTire.stockQty}
                    onChange={(e) => setNewTire({ ...newTire, stockQty: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="modal-actions-bar">
                <button type="submit" className="btn-save-modal">
                  ➕ Ajouter au catalogue
                </button>
                <button
                  type="button"
                  className="btn-cancel-modal"
                  onClick={() => setIsAddTireModalOpen(false)}
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODALE : AJOUTER UNE PRESTATION                      */}
      {/* ==================================================== */}
      {isAddServiceModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-card">
            <div className="admin-modal-header">
              <div>
                <span className="section-tag">Prestations Atelier</span>
                <h3>➕ Créer une nouvelle prestation</h3>
              </div>
              <button className="btn-close-modal" onClick={() => setIsAddServiceModalOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleCreateNewService} className="add-tire-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label>Icône (Emoji)</label>
                  <input
                    type="text"
                    value={newService.icon}
                    onChange={(e) => setNewService({ ...newService, icon: e.target.value })}
                    placeholder="🔧"
                  />
                </div>
                <div className="form-group">
                  <label>Titre de la prestation *</label>
                  <input
                    type="text"
                    value={newService.title}
                    onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                    placeholder="Ex: Géométrie & Parallélisme"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description détaillée</label>
                <textarea
                  rows="3"
                  value={newService.desc}
                  onChange={(e) => setNewService({ ...newService, desc: e.target.value })}
                  placeholder="Détaillez les opérations réalisées lors de cette intervention..."
                ></textarea>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Prix (€) *</label>
                  <input
                    type="number"
                    value={newService.price}
                    onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Durée estimée</label>
                  <input
                    type="text"
                    value={newService.duration}
                    onChange={(e) => setNewService({ ...newService, duration: e.target.value })}
                    placeholder="Ex: 1h00"
                  />
                </div>
              </div>

              <div className="modal-actions-bar">
                <button type="submit" className="btn-save-modal">
                  ➕ Créer la prestation
                </button>
                <button
                  type="button"
                  className="btn-cancel-modal"
                  onClick={() => setIsAddServiceModalOpen(false)}
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
