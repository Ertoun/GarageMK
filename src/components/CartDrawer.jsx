import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { cart, removeFromCart, isCartOpen, setIsCartOpen, grandTotal } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/reservation');
  };

  return (
    <>
      <div className="drawer-overlay active" onClick={() => setIsCartOpen(false)}></div>
      <div className="drawer-panel active" id="cartDrawer">
        <div className="drawer-header">
          <h3>🛒 Votre Panier</h3>
          <button className="btn-close-drawer" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>

        <div className="drawer-body" id="drawerCartItems">
          {cart.length === 0 ? (
            <div className="empty-cart-state">
              <div className="empty-icon" style={{ fontSize: '2.5rem', marginBottom: '8px' }}>🛒</div>
              <p>Votre panier est vide.</p>
              <small style={{ color: 'var(--text-muted)' }}>Ajoutez des pneus ou des prestations d'entretien pour continuer.</small>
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
                  <button className="btn-remove-item" onClick={() => removeFromCart(item.id)} title="Supprimer">✕</button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer" id="drawerCartFooter">
            <div className="drawer-total-row">
              <span>Total TTC estimé</span>
              <strong id="drawerTotalAmount">{grandTotal} €</strong>
            </div>
            <button className="btn-drawer-checkout" onClick={handleCheckout}>
              Passer à la réservation →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
