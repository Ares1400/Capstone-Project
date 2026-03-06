// pages/index.js
// Homepage — product grid, search wired to Navbar, category filter, sort

import { useState, useMemo } from 'react';
import Head from 'next/head';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import PRODUCTS from '../data/products';

const ALL_CATEGORIES = ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');

  const filtered = useMemo(() => {
    return PRODUCTS
      .filter((p) => activeCategory === 'All' || p.category === activeCategory)
      .filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => {
        if (sort === 'price-asc')  return a.price - b.price;
        if (sort === 'price-desc') return b.price - a.price;
        if (sort === 'rating')     return b.rating - a.rating;
        return a.id - b.id;
      });
  }, [activeCategory, search, sort]);

  return (
    <>
      <Head>
        <title>OjaLand — Shop Smarter, Live Better</title>
        <meta name="description" content="Africa's premier digital marketplace. 30+ curated products across 7 categories." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Pass search handler up to Navbar via Layout */}
      <Layout onSearch={setSearch}>
        <Hero productCount={PRODUCTS.length} />

        {/* Announcement bar */}
        <div
          className="text-center py-[10px] px-6"
          style={{
            background: 'linear-gradient(90deg, rgba(200,169,110,0.09), rgba(200,169,110,0.05), rgba(200,169,110,0.09))',
            borderTop: '1px solid rgba(200,169,110,0.32)',
            borderBottom: '1px solid rgba(200,169,110,0.32)',
          }}
        >
          <span
            className="text-[12px] font-semibold"
            style={{ color: '#c8a96e', fontFamily: "'Outfit', sans-serif" }}
          >
            🚚 Free shipping on orders over $50 &nbsp;·&nbsp; New arrivals every week ✦
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-10 pb-0">

          {/* Section header */}
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <p
                className="text-[11px] font-bold uppercase tracking-[2px] mb-[6px]"
                style={{ color: '#c8a96e', fontFamily: "'Outfit', sans-serif" }}
              >
                Explore
              </p>
              <h2
                className="text-[30px] font-extrabold tracking-tight text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.7px' }}
              >
                {search
                  ? <>Results for <span style={{ color: '#c8a96e' }}>&ldquo;{search}&rdquo;</span></>
                  : 'All Products'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Sort */}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="px-3 py-[9px] rounded-xl text-[12px] transition-colors"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(20px)',
                  color: 'rgba(255,255,255,0.65)',
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                <option value="default"    style={{ background: '#0a0b15' }}>Default</option>
                <option value="price-asc"  style={{ background: '#0a0b15' }}>Price ↑</option>
                <option value="price-desc" style={{ background: '#0a0b15' }}>Price ↓</option>
                <option value="rating"     style={{ background: '#0a0b15' }}>Top Rated</option>
              </select>

              <span
                className="text-[11px] font-semibold whitespace-nowrap"
                style={{ color: 'rgba(255,255,255,0.22)', fontFamily: "'Outfit', sans-serif" }}
              >
                {filtered.length} item{filtered.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>

          {/* Category pills */}
          <div className="mb-8">
            <CategoryFilter
              categories={ALL_CATEGORIES}
              active={activeCategory}
              onChange={setActiveCategory}
            />
          </div>

          {/* Product grid */}
          {filtered.length === 0 ? (
            <div
              className="text-center py-24 text-[14px]"
              style={{ color: 'rgba(255,255,255,0.18)', fontFamily: "'Outfit', sans-serif" }}
            >
              No products match your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 pb-16">
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </Layout>
    </>
  );
}
