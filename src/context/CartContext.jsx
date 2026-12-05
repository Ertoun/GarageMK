import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_TIRES_DATA, INITIAL_SERVICES_DATA, INITIAL_ORDERS } from '../data/initialData';

const CartContext = createContext();

export function CartProvider({ children }) {
  // Panier
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('garage_mk_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Commandes
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('garage_mk_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  // Stocks de pneus
  const [tiresStock, setTiresStock] = useState(() => {
    try {
      const saved = localStorage.getItem('garage_mk_tires_stock');
      return saved ? JSON.parse(saved) : INITIAL_TIRES_DATA;
    } catch {
      return INITIAL_TIRES_DATA;
    }
  });

  // Prestations atelier
  const [servicesList, setServicesList] = useState(() => {
    try {
      const saved = localStorage.getItem('garage_mk_services');
      return saved ? JSON.parse(saved) : INITIAL_SERVICES_DATA;
    } catch {
      return INITIAL_SERVICES_DATA;
    }
  });

  const [includeFitting, setIncludeFitting] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);
  const [selectedPlate, setSelectedPlate] = useState('');
  const [filterDimensions, setFilterDimensions] = useState({
    width: 'all',
    height: 'all',
    diameter: 'all',
    loadIndex: 'all',
    speedIndex: 'all',
    season: 'all',
    tier: 'all'
  });

  // Persistance dans localStorage
  useEffect(() => {
    localStorage.setItem('garage_mk_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('garage_mk_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('garage_mk_tires_stock', JSON.stringify(tiresStock));
  }, [tiresStock]);

  useEffect(() => {
    localStorage.setItem('garage_mk_services', JSON.stringify(servicesList));
  }, [servicesList]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // ===============================
  // GESTION PANIER
  // ===============================
  const addService = (title, price) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.title === title);
      if (existing) {
        return prev.map((item) =>
          item.title === title ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: 'srv_' + Date.now(),
          type: 'service',
          title,
          unitPrice: price,
          qty: 1
        }
      ];
    });
    showToast(`Prestation "${title}" ajoutée au panier !`);
  };

  const addTires = (title, pricePerTire, count) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.title === title);
      if (existing) {
        return prev.map((item) =>
          item.title === title ? { ...item, qty: item.qty + count } : item
        );
      }
      return [
        ...prev,
        {
          id: 'tire_' + Date.now(),
          type: 'tire',
          title,
          unitPrice: pricePerTire,
          qty: count
        }
      ];
    });
    showToast(`${count} pneu(s) "${title}" ajouté(s) !`);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItemsCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const tireCount = cart
    .filter((item) => item.type === 'tire')
    .reduce((sum, item) => sum + item.qty, 0);

  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
  const fittingFee = includeFitting && tireCount > 0 ? tireCount * 15 : 0;
  const grandTotal = subtotal + fittingFee;

  // Création de commande avec décompte automatique des stocks
  const createOrder = (orderData) => {
    const orderRef = '#MK-' + Math.floor(10000 + Math.random() * 90000);
    const now = new Date();
    const dateCreated = now.toLocaleDateString('fr-FR');
    const timeCreated = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

    const newOrder = {
      ref: orderRef,
      dateCreated,
      ...orderData,
      items: [...cart],
      fittingFee,
      total: grandTotal,
      status: 'Confirmé',
      history: [
        {
          date: `${dateCreated} à ${timeCreated}`,
          action: `Commande enregistrée (${orderData.paymentMode === 'online' ? 'Paiement CB en ligne' : 'Paiement au garage'})`
        }
      ]
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);

    // Décompter automatiquement le stock des pneus commandés
    cart.forEach((cartItem) => {
      if (cartItem.type === 'tire') {
        setTiresStock((prevTires) =>
          prevTires.map((t) => {
            const matches =
              cartItem.title.toLowerCase().includes(t.name.toLowerCase()) ||
              (cartItem.title.toLowerCase().includes(t.brand.toLowerCase()) &&
                cartItem.title.includes(t.sizeTag));

            if (matches) {
              const newQty = Math.max(0, (t.stockQty ?? 8) - cartItem.qty);
              return { ...t, stockQty: newQty, inStock: newQty > 0 };
            }
            return t;
          })
        );
      }
    });

    clearCart();
    return newOrder;
  };

  // ===============================
  // GESTION DES COMMANDES (ADMIN)
  // ===============================
  const updateOrder = (ref, changes) => {
    setOrders((prev) =>
      prev.map((o) => (o.ref === ref ? { ...o, ...changes } : o))
    );
    showToast(`Commande ${ref} mise à jour avec succès.`);
  };

  const updateOrderRdv = (ref, newDate, newSlot, newStatus, noteText) => {
    const now = new Date();
    const timestamp = `${now.toLocaleDateString('fr-FR')} à ${now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;

    setOrders((prev) =>
      prev.map((o) => {
        if (o.ref !== ref) return o;
        const historyEntry = {
          date: timestamp,
          action: `RDV déplacé au ${newDate} à ${newSlot}${newStatus ? ` (Statut: ${newStatus})` : ''}${noteText ? ` — Note: ${noteText}` : ''}`
        };
        return {
          ...o,
          rdvDate: newDate,
          rdvSlot: newSlot,
          rdvDateSlot: `${newDate} à ${newSlot}`,
          status: newStatus || o.status,
          notes: noteText ? `${o.notes ? `${o.notes} | ` : ''}${noteText}` : o.notes,
          history: [historyEntry, ...(o.history || [])]
        };
      })
    );
    showToast(`Rendez-vous de la commande ${ref} mis à jour !`);
  };

  const logOrderEmail = (ref, subject, bodySnippet) => {
    const now = new Date();
    const timestamp = `${now.toLocaleDateString('fr-FR')} à ${now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;

    setOrders((prev) =>
      prev.map((o) => {
        if (o.ref !== ref) return o;
        const historyEntry = {
          date: timestamp,
          action: `✉️ E-mail envoyé au client : "${subject}"`
        };
        return {
          ...o,
          history: [historyEntry, ...(o.history || [])]
        };
      })
    );
    showToast(`Notification enregistrée dans l'historique de ${ref} !`);
  };

  const toggleOrderStatus = (ref) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.ref !== ref) return o;
        const nextStatus = o.status === 'Confirmé' ? 'En attente' : 'Confirmé';
        return { ...o, status: nextStatus };
      })
    );
  };

  const deleteOrder = (ref) => {
    setOrders((prev) => prev.filter((o) => o.ref !== ref));
    showToast(`Commande ${ref} supprimée.`);
  };

  // ===============================
  // GESTION DES STOCKS DE PNEUS (ADMIN)
  // ===============================
  const updateTireStock = (id, changes) => {
    setTiresStock((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const updated = { ...t, ...changes };
          if (changes.stockQty !== undefined) {
            updated.inStock = Number(changes.stockQty) > 0;
          }
          return updated;
        }
        return t;
      })
    );
    showToast('Stock de pneu mis à jour avec succès !');
  };

  const addTireToStock = (newTire) => {
    const tireWithId = {
      ...newTire,
      id: 'tire-custom-' + Date.now(),
      stockQty: Number(newTire.stockQty) || 8,
      inStock: (Number(newTire.stockQty) || 8) > 0,
      price: Number(newTire.price) || 69
    };
    setTiresStock((prev) => [tireWithId, ...prev]);
    showToast(`Nouveau pneu ${newTire.brand} ${newTire.name} ajouté au stock !`);
  };

  const deleteTireFromStock = (id) => {
    setTiresStock((prev) => prev.filter((t) => t.id !== id));
    showToast('Pneu retiré du catalogue.');
  };

  // ===============================
  // GESTION DES PRESTATIONS (ADMIN)
  // ===============================
  const updateServiceItem = (id, changes) => {
    setServicesList((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...changes } : s))
    );
    showToast('Prestation mise à jour !');
  };

  const addServiceItem = (newService) => {
    const srvWithId = {
      ...newService,
      id: 'srv-custom-' + Date.now(),
      price: Number(newService.price) || 49,
      active: true
    };
    setServicesList((prev) => [...prev, srvWithId]);
    showToast(`Prestation "${newService.title}" créée avec succès !`);
  };

  const deleteServiceItem = (id) => {
    setServicesList((prev) => prev.filter((s) => s.id !== id));
    showToast('Prestation supprimée.');
  };

  // Réinitialisation aux données d'usine
  const resetAllDataToDefault = () => {
    setTiresStock(INITIAL_TIRES_DATA);
    setServicesList(INITIAL_SERVICES_DATA);
    setOrders(INITIAL_ORDERS);
    localStorage.removeItem('garage_mk_tires_stock');
    localStorage.removeItem('garage_mk_services');
    localStorage.removeItem('garage_mk_orders');
    showToast('Toutes les données ont été réinitialisées par défaut !');
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        tiresStock,
        servicesList,
        includeFitting,
        setIncludeFitting,
        isCartOpen,
        setIsCartOpen,
        toastMessage,
        showToast,
        lastOrder,
        setLastOrder,
        selectedPlate,
        setSelectedPlate,
        filterDimensions,
        setFilterDimensions,
        addService,
        addTires,
        removeFromCart,
        clearCart,
        totalItemsCount,
        tireCount,
        subtotal,
        fittingFee,
        grandTotal,
        createOrder,
        toggleOrderStatus,
        updateOrder,
        updateOrderRdv,
        logOrderEmail,
        deleteOrder,
        updateTireStock,
        addTireToStock,
        deleteTireFromStock,
        updateServiceItem,
        addServiceItem,
        deleteServiceItem,
        resetAllDataToDefault
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
