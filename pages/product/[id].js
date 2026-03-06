// pages/product/[id].js

import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import ProductCard from '../../components/ProductCard';
import { useCart } from '../../context/CartContext';
import { useCurrency } from '../../context/CurrencyContext';
import PRODUCTS from '../../data/products';

export function getStaticPaths() {
  return {
    paths: PRODUCTS.map((p) => ({ params: { id: String(p.id) } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  const product = PRODUCTS.find((p) => String(p.id) === params.id);
  if (!product) return { notFound: true };
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  return { props: { product, related } };
}

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[#f4c542] text-[16px]">
        {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      </span>
      <span className="text-[13px] font-medium" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Outfit', sans-serif" }}>
        {rating.toFixed(1)} / 5.0
      </span>
    </div>
  );
}

export default function ProductDetailPage({ product, related }) {
  const router = useRouter();
  const { addToCart, removeFromCart, isInCart } = useCart();
  const { fmt } = useCurrency();
  const inCart = isInCart(product.id);
  const [imgError, setImgError] = useState(false);

  if (router.isFallback) {
    return <Layout><div className="flex items-center justify-center min-h-screen text-white">Loading…</div></Layout>;
  }

  return (
    <>
      <Head>
        <title>{product.title} — OjaLand</title>
        <meta name="description" content={product.description} />
      </Head>

      <Layout>
        <div className="max-w-6xl mx-auto px-6 pb-16" style={{ paddingTop: 'calc(68px + 32px)' }}>

          {/* Back */}
          <div className="flex items-center gap-3 mb-10">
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
                ← Back to Shop
              </button>
            </Link>
            <span className="text-[12px]" style={{ color: 'rgba(255,255,255,0.2)', fontFamily: "'Outfit', sans-serif" }}>
              / {product.category} / {product.title}
            </span>
          </div>

          {/* Main layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start mb-20">

            {/* Image */}
            <div
              className="rounded-[24px] overflow-hidden aspect-square"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 20px 72px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.07)',
              }}
            >
              {imgError ? (
                <div
                  className="w-full h-full flex flex-col items-center justify-center gap-3"
                  style={{ background: 'linear-gradient(135deg, rgba(200,169,110,0.09), rgba(200,169,110,0.02))' }}
                >
                  <span className="text-[96px]" style={{ filter: 'drop-shadow(0 0 28px #c8a96e)' }}>{product.emoji}</span>
                  <span className="text-[10px] font-bold uppercase tracking-[2px]" style={{ color: 'rgba(200,169,110,0.38)', fontFamily: "'Outfit', sans-serif" }}>{product.category}</span>
                </div>
              ) : (
                <img src={product.image} alt={product.title} className="w-full h-full object-cover" onError={() => setImgError(true)} />
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col gap-5">
              <span
                className="self-start text-[10px] font-bold uppercase tracking-[1.5px] px-3 py-[4px] rounded-lg"
                style={{ color: '#c8a96e', background: 'rgba(200,169,110,0.12)', fontFamily: "'Outfit', sans-serif" }}
              >
                {product.category}
              </span>

              <h1
                className="text-[32px] md:text-[36px] font-extrabold text-white leading-[1.12] tracking-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.8px' }}
              >
                {product.title}
              </h1>

              <Stars rating={product.rating} />

              <div
                className="text-[40px] font-extrabold leading-none tracking-tight"
                style={{ color: '#c8a96e', fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-1px' }}
              >
                {fmt(product.price)}
              </div>

              <div
                className="rounded-2xl p-5"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}
              >
                <p className="text-[14px] leading-[1.8]" style={{ color: 'rgba(255,255,255,0.56)', fontFamily: "'Outfit', sans-serif" }}>
                  {product.description}
                </p>
              </div>

              {/* Stock */}
              <div className="flex items-center gap-2">
                <span
                  className="w-[9px] h-[9px] rounded-full flex-shrink-0"
                  style={{
                    background: product.inStock ? '#4ade80' : '#f87171',
                    boxShadow: `0 0 10px ${product.inStock ? '#4ade80' : '#f87171'}`,
                  }}
                />
                <span
                  className="text-[13px] font-semibold"
                  style={{ color: product.inStock ? 'rgba(74,222,128,0.8)' : 'rgba(248,113,113,0.8)', fontFamily: "'Outfit', sans-serif" }}
                >
                  {product.inStock ? 'In Stock — Ready to ship' : 'Out of Stock'}
                </span>
              </div>

              {/* Add/Remove cart */}
              <button
                onClick={() => inCart ? removeFromCart(product.id) : addToCart(product)}
                disabled={!product.inStock}
                className="w-full py-[17px] rounded-2xl text-[14px] font-extrabold transition-all duration-200"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  letterSpacing: '-0.2px',
                  background: !product.inStock ? 'rgba(255,255,255,0.04)' : inCart ? 'rgba(255,255,255,0.06)' : 'linear-gradient(120deg, #c8a96e, #e8d4a0)',
                  color: !product.inStock ? 'rgba(255,255,255,0.18)' : inCart ? '#c8a96e' : '#0a0b15',
                  border: !product.inStock ? '1px solid rgba(255,255,255,0.05)' : inCart ? '1px solid rgba(200,169,110,0.35)' : 'none',
                  cursor: !product.inStock ? 'not-allowed' : 'pointer',
                  boxShadow: product.inStock && !inCart ? '0 8px 36px rgba(200,169,110,0.32)' : 'none',
                }}
                onMouseEnter={(e) => { if (product.inStock && !inCart) { e.currentTarget.style.boxShadow = '0 12px 48px rgba(200,169,110,0.5)'; e.currentTarget.style.transform = 'translateY(-2px)'; } }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = product.inStock && !inCart ? '0 8px 36px rgba(200,169,110,0.32)' : 'none'; e.currentTarget.style.transform = ''; }}
              >
                {!product.inStock ? 'Currently Unavailable' : inCart ? '✓ Remove from Cart' : 'Add to Cart'}
              </button>

              {inCart && (
                <Link href="/cart">
                  <button
                    className="w-full py-3 rounded-xl text-[13px] font-semibold text-center transition-all duration-150"
                    style={{
                      background: 'transparent',
                      border: '1px solid rgba(200,169,110,0.2)',
                      color: 'rgba(200,169,110,0.7)',
                      fontFamily: "'Outfit', sans-serif",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(200,169,110,0.5)'; e.currentTarget.style.color = '#c8a96e'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(200,169,110,0.2)'; e.currentTarget.style.color = 'rgba(200,169,110,0.7)'; }}
                  >
                    View Cart →
                  </button>
                </Link>
              )}
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <h2
                  className="text-[22px] font-extrabold text-white tracking-tight whitespace-nowrap"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.5px' }}
                >
                  More in <span style={{ color: '#c8a96e' }}>{product.category}</span>
                </h2>
                <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(200,169,110,0.2), transparent)' }} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
              </div>
            </div>
          )}
        </div>
      </Layout>
    </>
  );
}
