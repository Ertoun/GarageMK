import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const INITIAL_ORDERS = [
  {
    ref: '#MK-48910',
    dateCreated: '12/09/2026',
    plaque: 'AB-123-CD',
    clientName: 'Jean Dupont',
    tel: '06 12 34 56 78',
    email: 'j.dupont@email.com',
    rdvDateSlot: '2026-09-15 à 10:00',
    paymentMode: 'online',
    items: [
      { id: '1', title: 'Michelin Pilot Sport 5 (205/55 R16 91V)', unitPrice: 115, qty: 2, type: 'tire' }
    ],
    fittingFee: 30,
    total: 260,
    status: 'Confirmé'
  },
  {
    ref: '#MK-34190',
    dateCreated: '11/09/2026',
    plaque: 'FK-456-GT',
    clientName: 'Sophie Martin',
    tel: '07 89 01 23 45',
    email: 's.martin@email.com',
    rdvDateSlot: '2026-09-16 à 14:00',
    paymentMode: 'onsite',
    items: [
      { id: '2', title: 'Révision Complète Constructeur', unitPrice: 169, qty: 1, type: 'service' }
    ],
    fittingFee: 0,
    total: 169,
    status: 'En attente'
  }
];

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('garage_mk_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('garage_mk_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [includeFitting, setIncludeFitting] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);
  const [selectedPlate, setSelectedPlate] = useState('');
  const [filterDimensions, setFilterDimensions] = useState({ width: 'all', height: 'all', diameter: 'all' });

  useEffect(() => {
    localStorage.setItem('garage_mk_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('garage_mk_orders', JSON.stringify(orders));
  }, [orders]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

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

  const createOrder = (orderData) => {
    const orderRef = '#MK-' + Math.floor(10000 + Math.random() * 90000);
    const newOrder = {
      ref: orderRef,
      dateCreated: new Date().toLocaleDateString('fr-FR'),
      ...orderData,
      items: [...cart],
      fittingFee,
      total: grandTotal,
      status: 'Confirmé'
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    clearCart();
    return newOrder;
  };

  const toggleOrderStatus = (ref) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.ref === ref
          ? { ...o, status: o.status === 'Confirmé' ? 'En attente' : 'Confirmé' }
          : o
      )
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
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
        toggleOrderStatus
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
