import { createContext, useContext, useState } from 'react';
import { PRICING_PLANS } from '../data/departmentData';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  function addItem(planId, quantity = 1) {
    const plan = PRICING_PLANS.find((p) => p.id === planId);
    if (!plan) return;
    setItems((prev) => {
      const existing = prev.find((i) => i.planId === planId);
      if (existing) {
        return prev.map((i) =>
          i.planId === planId ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { planId: plan.id, quantity }];
    });
    setIsOpen(true);
  }

  function updateQuantity(planId, delta) {
    setItems((prev) =>
      prev
        .map((i) => (i.planId === planId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }

  function removeItem(planId) {
    setItems((prev) => prev.filter((i) => i.planId !== planId));
  }

  function clearCart() {
    setItems([]);
  }

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => {
    const plan = PRICING_PLANS.find((p) => p.id === i.planId);
    return sum + (plan ? plan.price * i.quantity : 0);
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        totalCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
