import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function BookingPage() {
  const {
    cart,
    removeFromCart,
    includeFitting,
    setIncludeFitting,
    subtotal,
    fittingFee,
    grandTotal,
    tireCount,
    selectedPlate,
    createOrder,
    showToast
  } = useCart();

  const [plaque, setPlaque] = useState(selectedPlate || '');
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [tel, setTel] = useState('');
  const [email, setEmail] = useState('');
  const [dateVal, setDateVal] = useState('');
  const [slotVal, setSlotVal] = useState('10:00');
  const [notes, setNotes] = useState('');
  const [paymentMode, setPaymentMode] = useState('online');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedPlate) setPlaque(selectedPlate);
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    setDateVal(`${yyyy}-${mm}-${dd}`);
  }, [selectedPlate]);

  const handleCardNumberChange = (e) => {
    let val = e.target.value.replace(/\D/g, '');
    val = val.match(/.{1,4}/g)?.join(' ') || val;
    setCardNumber(val);
  };

  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length >= 2) {
      val = val.substring(0, 2) + '/' + val.substring(2, 4);
    }
    setCardExp(val);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      showToast('⚠️ Votre panier est vide. Veuillez ajouter un pneu ou un service.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      createOrder({
        plaque: plaque.toUpperCase(),
        clientName: `${prenom} ${nom}`,
        tel,
        email,
        rdvDateSlot: `${dateVal} à ${slotVal}`,
        notes,
        paymentMode
      });

      setLoading(false);
      showToast('🎉 Réservation enregistrée avec succès !');
    }, 1000);
  };

  return (
    <section className="section" id="commander">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Finalisation & Créneau RDV</span>
          <h2>Valider la Commande & Réserver votre Passage</h2>
          <p>Complétez vos coordonnées et choisissez de régler <strong>en ligne par CB</strong> ou <strong>directement au garage lors du RDV</strong>.</p>
        </div>

        <div className="booking-layout">
          {/* Colonne Gauche : Panier & Récapitulatif */}
          <div className="cart-summary-box">
            <div className="summary-header">
              <h3>📦 Votre Récapitulatif</h3>
              <span className="items-count-badge">
                {cart.reduce((s, i) => s + i.qty, 0)} article(s)
              </span>
            </div>

            <div className="summary-items-list">
              {cart.length === 0 ? (
                <div className="empty-cart-state">
                  <div className="empty-icon">🛒</div>
                  <p>Votre panier est actuellement vide.</p>
                  <small>
                    <Link to="/pneus" style={{ color: 'var(--accent-orange)', textDecoration: 'underline' }}>
                      Choisir des pneus
                    </Link>{' '}
                    ou{' '}
                    <Link to="/services" style={{ color: 'var(--accent-orange)', textDecoration: 'underline' }}>
                      des services atelier
                    </Link>{' '}
                    pour continuer.
                  </small>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="cart-item-row">
                    <div className="cart-item-info">
                      <strong>{item.title}</strong>
                      <small>{item.qty} × {item.unitPrice} €</small>
                    </div>
                    <div className="cart-item-price">
                      <span>{item.qty * item.unitPrice} €</span>
                      <button className="btn-remove-item" onClick={() => removeFromCart(item.id)}>✕</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Option Forfait Montage si pneus présents */}
            {tireCount > 0 && (
              <div className="fitting-option-box">
                <label className="custom-checkbox-wrap">
                  <input
                    type="checkbox"
                    checked={includeFitting}
                    onChange={(e) => setIncludeFitting(e.target.checked)}
                  />
                  <span className="checkmark"></span>
                  <span className="option-label">
                    <strong>Ajouter Forfait Montage & Équilibrage en Atelier</strong>
                    <small>15 € / pneu ({tireCount * 15} € pour vos {tireCount} pneus — valves neuves incluses)</small>
                  </span>
                </label>
              </div>
            )}

            {cart.length > 0 && (
              <div className="summary-totals">
                <div className="total-row">
                  <span>Sous-total sous-jacent</span>
                  <span>{subtotal} €</span>
                </div>
                {fittingFee > 0 && (
                  <div className="total-row">
                    <span>Option Montage / Équilibrage</span>
                    <span>{fittingFee} €</span>
                  </div>
                )}
                <div className="total-row main">
                  <span>Total Général TTC</span>
                  <strong>{grandTotal} €</strong>
                </div>
              </div>
            )}
          </div>

          {/* Colonne Droite : Formulaire */}
          <div className="form-card-wrap">
            <form onSubmit={handleSubmit}>
              {/* Étape 1 : Coordonnées */}
              <div className="form-step-block">
                <div className="step-badge">1</div>
                <h3>Informations du Client & Véhicule</h3>

                <div className="form-group highlight-input">
                  <label htmlFor="inputPlaque">Plaque d'Immatriculation *</label>
                  <div className="siv-input-inline">
                    <span className="siv-prefix">FR</span>
                    <input
                      type="text"
                      id="inputPlaque"
                      placeholder="AB-123-CD"
                      value={plaque}
                      onChange={(e) => setPlaque(e.target.value.toUpperCase())}
                      maxLength={9}
                      required
                      style={{ textTransform: 'uppercase' }}
                    />
                  </div>
                  <small className="field-hint">Indispensable pour identifier votre véhicule lors de votre passage au garage.</small>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="inputPrenom">Prénom *</label>
                    <input
                      type="text"
                      id="inputPrenom"
                      placeholder="Marc"
                      value={prenom}
                      onChange={(e) => setPrenom(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="inputNom">Nom *</label>
                    <input
                      type="text"
                      id="inputNom"
                      placeholder="Dupont"
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="inputTel">Numéro de Téléphone *</label>
                    <input
                      type="tel"
                      id="inputTel"
                      placeholder="06 12 34 56 78"
                      value={tel}
                      onChange={(e) => setTel(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="inputEmail">Adresse Email *</label>
                    <input
                      type="email"
                      id="inputEmail"
                      placeholder="m.dupont@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Étape 2 : Date & Créneau */}
              <div className="form-step-block">
                <div className="step-badge">2</div>
                <h3>Date & Créneau Horaire Souhaité</h3>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="inputDate">Date du Rendez-vous *</label>
                    <input
                      type="date"
                      id="inputDate"
                      value={dateVal}
                      onChange={(e) => setDateVal(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="selectTimeSlot">Créneau Horaire *</label>
                    <select
                      id="selectTimeSlot"
                      value={slotVal}
                      onChange={(e) => setSlotVal(e.target.value)}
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
                </div>

                <div className="form-group">
                  <label htmlFor="inputNotes">Remarques ou besoins particuliers (Optionnel)</label>
                  <textarea
                    id="inputNotes"
                    rows="2"
                    placeholder="Précisez un détail sur votre voiture ou votre demande..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  ></textarea>
                </div>
              </div>

              {/* Étape 3 : Mode de paiement */}
              <div className="form-step-block">
                <div className="step-badge">3</div>
                <h3>Choix du Mode de Paiement</h3>

                <div className="payment-method-selector">
                  <label
                    className={`pay-method-card ${paymentMode === 'online' ? 'active' : ''}`}
                    onClick={() => setPaymentMode('online')}
                  >
                    <input
                      type="radio"
                      name="paymentType"
                      value="online"
                      checked={paymentMode === 'online'}
                      onChange={() => setPaymentMode('online')}
                    />
                    <div className="pay-card-content">
                      <div className="pay-icon">💳</div>
                      <div>
                        <strong>Payer en ligne par Carte Bancaire</strong>
                        <p>Règlement sécurisé immédiat via Stripe (Visa, Mastercard, Apple Pay)</p>
                      </div>
                      <span className="pay-check-mark">✓</span>
                    </div>
                  </label>

                  <label
                    className={`pay-method-card ${paymentMode === 'onsite' ? 'active' : ''}`}
                    onClick={() => setPaymentMode('onsite')}
                  >
                    <input
                      type="radio"
                      name="paymentType"
                      value="onsite"
                      checked={paymentMode === 'onsite'}
                      onChange={() => setPaymentMode('onsite')}
                    />
                    <div className="pay-card-content">
                      <div className="pay-icon">🏪</div>
                      <div>
                        <strong>Payer au Garage (Sur place)</strong>
                        <p>Réglez au comptoir le jour de l'intervention (CB, Espèces ou Chèque)</p>
                      </div>
                      <span className="pay-check-mark">✓</span>
                    </div>
                  </label>
                </div>

                {paymentMode === 'online' ? (
                  <div className="stripe-simulator-box">
                    <div className="stripe-header">
                      <span>🔒 Formulaire de Paiement Sécurisé (Crypté 256-bit)</span>
                      <div className="card-icons-inline">
                        <span>💳 Visa</span>
                        <span>💳 Mastercard</span>
                        <span>📱 Apple Pay</span>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="inputCardNum">Numéro de Carte Bancaire</label>
                      <input
                        type="text"
                        id="inputCardNum"
                        placeholder="4532 •••• •••• 8921"
                        maxLength="19"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        required={paymentMode === 'online'}
                      />
                    </div>

                    <div className="form-row-2">
                      <div className="form-group">
                        <label htmlFor="inputCardExp">Expiration</label>
                        <input
                          type="text"
                          id="inputCardExp"
                          placeholder="MM/AA"
                          maxLength="5"
                          value={cardExp}
                          onChange={handleExpiryChange}
                          required={paymentMode === 'online'}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="inputCardCvc">CVC</label>
                        <input
                          type="text"
                          id="inputCardCvc"
                          placeholder="123"
                          maxLength="4"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          required={paymentMode === 'online'}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="onsite-notice-box" style={{ display: 'flex' }}>
                    <div className="notice-icon">💡</div>
                    <div>
                      <strong>Paiement au Garage sélectionné :</strong>
                      <p>
                        Aucun débit immédiat. Vos pièces sont réservées et vous réglerez la somme de{' '}
                        <strong>{grandTotal} €</strong> directement lors de votre passage.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Bouton de confirmation */}
              <div className="form-submit-wrap">
                <button
                  type="submit"
                  className="btn-submit-booking"
                  disabled={loading || cart.length === 0}
                >
                  {loading ? (
                    'Traitement en cours...'
                  ) : paymentMode === 'online' ? (
                    `💳 Payer & Confirmer la Commande (${grandTotal} €)`
                  ) : (
                    `🏪 Confirmer le RDV (Règlement sur place ${grandTotal} €)`
                  )}
                </button>
                <p className="terms-text">En confirmant, vous acceptez les conditions de service du Garage MK.</p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
