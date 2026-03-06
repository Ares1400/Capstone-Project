// components/CartItem.js

import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

export default function CartItem({ item }) {
  const { removeFromCart, updateQty } = useCart();
  const { fmt } = useCurrency();
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="flex gap-4 py-4 items-center"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Thumbnail */}
      <div
        className="w-[68px] h-[68px] rounded-xl overflow-hidden flex-shrink-0"
        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        {imgError ? (
          <div className="w-full h-full flex items-center justify-center text-2xl">{item.emoji}</div>
        ) : (
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4
          className="text-[13px] font-bold text-white truncate tracking-tight"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {item.title}
        </h4>
        <p
          className="text-[11px] font-semibold mt-1"
          style={{ color: '#c8a96e', fontFamily: "'Outfit', sans-serif" }}
        >
          {fmt(item.price)} each
        </p>

        {/* Qty controls */}
        <div className="flex items-center gap-2 mt-3">
          {[['−', () => updateQty(item.id, item.qty - 1)], ['+', () => updateQty(item.id, item.qty + 1)]].map(
            ([label, fn], i) => (
              <button
                key={i}
                onClick={fn}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-sm transition-colors duration-150"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
              >
                {label}
              </button>
            )
          )}
          <span
            className="text-[13px] font-bold text-white min-w-[22px] text-center"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {item.qty}
          </span>
        </div>
      </div>

      {/* Subtotal + remove */}
      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <span
          className="text-[15px] font-extrabold text-white tracking-tight"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {fmt(item.price * item.qty)}
        </span>
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-[10px] font-semibold uppercase tracking-wider transition-colors duration-150"
          style={{ color: 'rgba(248,113,113,0.55)', fontFamily: "'Outfit', sans-serif" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#f87171')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(248,113,113,0.55)')}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
