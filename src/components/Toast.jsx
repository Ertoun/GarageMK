import React from 'react';
import { useCart } from '../context/CartContext';

export default function Toast() {
  const { toastMessage } = useCart();

  if (!toastMessage) return null;

  return (
    <div className="toast-notification" role="status" aria-live="polite">
      <span>✅</span>
      <span>{toastMessage}</span>
    </div>
  );
}
