// context/CartContext.js
// Week 3 requirement: Context API for global state + localStorage persistence

import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

// ─── Reducer ──────────────────────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.find((item) => item.id === action.product.id);
      if (exists) {
        return state.map((item) =>
          item.id === action.product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...state, { ...action.product, qty: 1 }];
    }
    case 'REMOVE':
      return state.filter((item) => item.id !== action.id);
    case 'UPDATE_QTY':
      if (action.qty < 1) return state;
      return state.map((item) =>
        item.id === action.id ? { ...item, qty: action.qty } : item
      );
    case 'CLEAR':
      return [];
    case 'INIT':
      return action.cart;
    default:
      return state;
  }
}

// ─── Provider ─────────────────────────────────────────────────────────────────
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  // Load from localStorage on mount (Week 3: persist cart)
  useEffect(() => {
    try {
      const stored = localStorage.getItem('ojaland_cart');
      if (stored) {
        dispatch({ type: 'INIT', cart: JSON.parse(stored) });
      }
    } catch {
      // localStorage unavailable (SSR / private mode)
    }
  }, []);

  // Save to localStorage on every cart change (Week 3: persist cart)
  useEffect(() => {
    try {
      localStorage.setItem('ojaland_cart', JSON.stringify(cart));
    } catch {
      // noop
    }
  }, [cart]);

  // ─── Derived values ─────────────────────────────────────────────────────────
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // ─── Action helpers ─────────────────────────────────────────────────────────
  const addToCart = (product) => dispatch({ type: 'ADD', product });
  const removeFromCart = (id) => dispatch({ type: 'REMOVE', id });
  const updateQty = (id, qty) => dispatch({ type: 'UPDATE_QTY', id, qty });
  const clearCart = () => dispatch({ type: 'CLEAR' });
  const isInCart = (id) => cart.some((item) => item.id === id);

  return (
    <CartContext.Provider
      value={{
        cart,
        itemCount,
        total,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
