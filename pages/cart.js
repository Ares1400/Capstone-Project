// pages/cart.js

import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

const FREE_SHIPPING_THRESHOLD_USD = 50;
const SHIPPING_COST_USD = 9.99;

export default function CartPage() {
  const { cart, total, itemCount, clearCart } = useCart();
  const { fmt } = useCurrency();
  const [ordered, setOrdered] = useState(false);

  const shippingFree = total >= FREE_SHIPPING_THRESHOLD_USD;
  const grandTotal = shippingFree ? total : total + SHIPPING_COST_USD;

  const handleCheckout = () => {
    setOrdered(true);
    clearCart();
    setTimeout(() => setOrdered(false), 4000);
  };

  return (
    <>
      <Head>
        <title>Your Cart — OjaLand</title>
        <meta name="description" content="Review your OjaLand cart and checkout." />
      </Head>

      <Layout>
        <div className="max-w-4xl mx-auto px-6 pb-20" style={{ paddingTop: 'calc(68px + 36px)' }}>

          {/* Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1
                className="text-[32px] font-extrabold text-white tracking-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.8px' }}
              >
                Your Cart
              </h1>
              <p
                className="text-[13px] mt-1"
                style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'Outfit', sans-serif" }}
              >
                {itemCount === 0
                  ? 'No items yet'
                  : `${itemCount} item${itemCount !== 1 ? 's' : ''} in your cart`}
              </p>
            </div>
            <Link href="/">
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-[12px] font-semibold transition-all duration-150"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.5)',
                  backdropFilter: 'blur(20px)',
                  fontFamily: "'Outfit', sans-serif",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(200,169,110,0.35)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
              >
                ← Continue Shopping
              </button>
            </Link>
          </div>

          {/* Order confirmed */}
          {ordered && (
            <div className="flex flex-col items-center justify-center py-24 gap-5 text-center animate-slide-up">
              <div className="text-[72px]" style={{ filter: 'drop-shadow(0 0 24px #c8a96e)' }}>🎉</div>
              <h2
                className="text-[32px] font-extrabold text-white tracking-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.5px' }}
              >
                Order Confirmed!
              </h2>
              <p
                className="text-[14px] leading-relaxed max-w-sm"
                style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Outfit', sans-serif" }}
              >
                Your OjaLand order has been placed. You&apos;ll receive a confirmation shortly.
              </p>
              <Link href="/">
                <button
                  className="mt-2 px-8 py-3 rounded-xl text-[13px] font-bold"
                  style={{ background: 'linear-gradient(120deg, #c8a96e, #e8d4a0)', color: '#0a0b15', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Back to Shop
                </button>
              </Link>
            </div>
          )}

          {/* Empty cart */}
          {!ordered && cart.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 gap-5 text-center">
              <div className="text-[56px] opacity-20">🛍️</div>
              <h2 className="text-[22px] font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Your cart is empty
              </h2>
              <p className="text-[14px]" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'Outfit', sans-serif" }}>
                Browse our products and add something you love.
              </p>
              <Link href="/">
                <button
                  className="mt-2 px-8 py-3 rounded-xl text-[13px] font-bold"
                  style={{ background: 'linear-gradient(120deg, #c8a96e, #e8d4a0)', color: '#0a0b15', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Start Shopping
                </button>
              </Link>
            </div>
          )}

          {/* Cart items + summary */}
          {!ordered && cart.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

              {/* Items list */}
              <div className="lg:col-span-2">
                <div
                  className="rounded-2xl p-6"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}
                >
                  {cart.map((item) => <CartItem key={item.id} item={item} />)}
                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={clearCart}
                      className="text-[11px] font-semibold uppercase tracking-wider transition-colors duration-150"
                      style={{ color: 'rgba(248,113,113,0.45)', fontFamily: "'Outfit', sans-serif" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#f87171')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(248,113,113,0.45)')}
                    >
                      Clear All
                    </button>
                  </div>
                </div>
              </div>

              {/* Order summary */}
              <div className="lg:col-span-1">
                <div
                  className="rounded-2xl p-6 sticky top-24"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}
                >
                  <h2
                    className="text-[16px] font-bold text-white mb-5 tracking-tight"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Order Summary
                  </h2>

                  {/* Line items */}
                  <div className="flex flex-col gap-3 mb-5">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between items-center">
                        <span
                          className="text-[12px] truncate mr-2 flex-1"
                          style={{ color: 'rgba(255,255,255,0.45)', fontFamily: "'Outfit', sans-serif" }}
                        >
                          {item.title} × {item.qty}
                        </span>
                        <span
                          className="text-[12px] font-semibold text-white flex-shrink-0"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {fmt(item.price * item.qty)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginBottom: 16 }} />

                  {/* Subtotal + shipping */}
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'Outfit', sans-serif" }}>Subtotal</span>
                    <span className="text-[13px] font-semibold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>{fmt(total)}</span>
                  </div>
                  <div className="flex justify-between items-center mb-5">
                    <span className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'Outfit', sans-serif" }}>Shipping</span>
                    <span className="text-[12px] font-semibold" style={{ color: shippingFree ? '#4ade80' : '#fff', fontFamily: "'Outfit', sans-serif" }}>
                      {shippingFree ? 'FREE' : fmt(SHIPPING_COST_USD)}
                    </span>
                  </div>

                  {/* Total */}
                  <div
                    className="flex justify-between items-center py-4 mb-5"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    <span className="text-[14px] font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Total</span>
                    <span
                      className="text-[28px] font-extrabold tracking-tight"
                      style={{ color: '#c8a96e', fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.5px' }}
                    >
                      {fmt(grandTotal)}
                    </span>
                  </div>

                  {!shippingFree && (
                    <p
                      className="text-[11px] text-center mb-4"
                      style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'Outfit', sans-serif" }}
                    >
                      Add {fmt(FREE_SHIPPING_THRESHOLD_USD - total)} more for free shipping
                    </p>
                  )}

                  <button
                    onClick={handleCheckout}
                    className="w-full py-[16px] rounded-2xl text-[15px] font-extrabold transition-all duration-200"
                    style={{
                      background: 'linear-gradient(120deg, #c8a96e, #e8d4a0)',
                      color: '#0a0b15',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      letterSpacing: '-0.2px',
                      boxShadow: '0 8px 36px rgba(200,169,110,0.32)',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 12px 48px rgba(200,169,110,0.52)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 8px 36px rgba(200,169,110,0.32)'; e.currentTarget.style.transform = ''; }}
                  >
                    Checkout Now →
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Layout>
    </>
  );
}
