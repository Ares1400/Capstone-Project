
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, removeFromCart, isInCart } = useCart();
  const { fmt } = useCurrency();
  const inCart = isInCart(product.id);
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pulse, setPulse] = useState(false);

  const handleCartClick = (e) => {
    e.preventDefault();
    if (inCart) {
      removeFromCart(product.id);
    } else {
      addToCart(product);
      setPulse(true);
      setTimeout(() => setPulse(false), 400);
    }
  };

  return (
    <Link href={`/product/${product.id}`} className="no-underline block h-full">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative rounded-[20px] overflow-hidden flex flex-col h-full cursor-pointer transition-all duration-300"
        style={{
          background: hovered ? 'rgba(255,255,255,0.088)' : 'rgba(255,255,255,0.06)',
          border: `1px solid ${hovered ? 'rgba(200,169,110,0.35)' : 'rgba(255,255,255,0.1)'}`,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: hovered
            ? '0 20px 56px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.1)'
            : '0 4px 20px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.05)',
          transform: hovered ? 'translateY(-6px) scale(1.015)' : 'none',
        }}
      >
        {/* Sold Out badge */}
        {!product.inStock && (
          <div
            className="absolute top-3 left-3 z-10 rounded-lg px-[10px] py-1 text-[9px] font-bold uppercase tracking-widest"
            style={{
              background: 'rgba(0,0,0,0.75)',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(12px)',
              color: 'rgba(255,255,255,0.42)',
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            Sold Out
          </div>
        )}

        {/* In Cart badge */}
        {inCart && (
          <div
            className="absolute top-3 right-3 z-10 rounded-lg px-[10px] py-1 text-[9px] font-extrabold"
            style={{ background: '#c8a96e', color: '#0a0b15', fontFamily: "'Outfit', sans-serif" }}
          >
            ✓ In Cart
          </div>
        )}

        {/* Image */}
        <div className="h-[200px] overflow-hidden relative flex-shrink-0">
          {imgError ? (
            <div
              className="h-full flex flex-col items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, rgba(200,169,110,0.1), rgba(200,169,110,0.02))' }}
            >
              <span className="text-[54px]">{product.emoji}</span>
              <span
                className="text-[9px] font-bold uppercase tracking-widest"
                style={{ color: 'rgba(200,169,110,0.38)', fontFamily: "'Outfit', sans-serif" }}
              >
                {product.category}
              </span>
            </div>
          ) : (
            <img
              src={product.image}
              alt={product.title}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500"
              style={{ transform: hovered ? 'scale(1.09)' : 'scale(1)' }}
            />
          )}
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(6,7,16,0.7) 100%)' }}
          />
        </div>

        {/* Body */}
        <div className="flex flex-col gap-[9px] flex-1 p-[17px]">
          <span
            className="text-[9px] font-bold uppercase tracking-wider self-start px-[9px] py-[3px] rounded-[5px]"
            style={{
              color: '#c8a96e',
              background: 'rgba(200,169,110,0.12)',
              fontFamily: "'Outfit', sans-serif",
              letterSpacing: '1px',
            }}
          >
            {product.category}
          </span>

          <h3
            className="text-[14px] font-bold leading-[1.35] tracking-tight text-white"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {product.title}
          </h3>

          <p
            className="text-[11px] leading-relaxed overflow-hidden"
            style={{
              color: 'rgba(255,255,255,0.36)',
              fontFamily: "'Outfit', sans-serif",
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {product.description}
          </p>

          {/* Price + CTA */}
          <div
            className="mt-auto pt-3 flex items-center justify-between"
            style={{ borderTop: '1px solid rgba(255,255,255,0.055)' }}
          >
            <span
              className="text-[18px] font-extrabold tracking-tight"
              style={{ color: '#c8a96e', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {fmt(product.price)}
            </span>

            <button
              onClick={handleCartClick}
              disabled={!product.inStock}
              className="px-[15px] py-[8px] rounded-[10px] text-[11px] font-bold transition-all duration-150"
              style={{
                transform: pulse ? 'scale(0.9)' : 'scale(1)',
                border: !product.inStock ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(200,169,110,0.35)',
                background: !product.inStock ? 'transparent' : 'rgba(200,169,110,0.12)',
                color: !product.inStock ? 'rgba(255,255,255,0.18)' : '#c8a96e',
                cursor: !product.inStock ? 'not-allowed' : 'pointer',
                fontFamily: "'Outfit', sans-serif",
              }}
              onMouseEnter={(e) => { if (product.inStock) e.currentTarget.style.background = 'rgba(200,169,110,0.24)'; }}
              onMouseLeave={(e) => { if (product.inStock) e.currentTarget.style.background = 'rgba(200,169,110,0.12)'; }}
            >
              {!product.inStock ? 'Unavailable' : inCart ? '✓ Added' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
