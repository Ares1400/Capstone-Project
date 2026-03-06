import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

// ─── Currency Dropdown ────────────────────────────────────────────────────────
function CurrencySelector() {
  const { currency, setCurrency, CURRENCIES } = useCurrency();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-[6px] rounded-xl text-white text-[12px] font-medium transition-all duration-200"
        style={{
          padding: '7px 12px',
          background: open ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.06)',
          border: `1px solid ${open ? 'rgba(200,169,110,0.45)' : 'rgba(255,255,255,0.1)'}`,
          backdropFilter: 'blur(20px)',
          fontFamily: "'Outfit', sans-serif",
        }}
        onMouseEnter={(e) => {
          if (!open) {
            e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
            e.currentTarget.style.borderColor = 'rgba(200,169,110,0.35)';
          }
        }}
        onMouseLeave={(e) => {
          if (!open) {
            e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
          }
        }}
      >
        <span className="text-[15px]">{currency.flag}</span>
        <span>{currency.code}</span>
        <svg
          className="w-[10px] h-[10px] transition-transform duration-200"
          style={{ opacity: 0.45, transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute top-[calc(100%+8px)] right-0 rounded-2xl overflow-hidden z-[400] w-[230px]"
          style={{
            background: 'rgba(8,10,20,0.98)',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(40px)',
            WebkitBackdropFilter: 'blur(40px)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)',
            animation: 'dropIn 0.16s ease both',
          }}
        >
          <div
            className="px-4 py-[9px] text-[10px] font-bold uppercase tracking-[1.5px]"
            style={{
              color: 'rgba(200,169,110,0.55)',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            Select Currency
          </div>

          {CURRENCIES.map((c) => {
            const isActive = c.code === currency.code;
            return (
              <button
                key={c.code}
                onClick={() => { setCurrency(c); setOpen(false); }}
                className="flex items-center gap-3 w-full px-4 py-[9px] text-left transition-colors duration-150"
                style={{
                  background: isActive ? 'rgba(200,169,110,0.1)' : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#fff',
                  fontFamily: "'Outfit', sans-serif",
                }}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
              >
                <span className="text-[18px] flex-shrink-0">{c.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-semibold leading-tight">{c.name}</div>
                  <div className="text-[10px] mt-[1px]" style={{ color: 'rgba(255,255,255,0.3)' }}>
                    {c.code} · {c.symbol}
                  </div>
                </div>
                {isActive && (
                  <span className="text-[13px] flex-shrink-0" style={{ color: '#c8a96e' }}>✓</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Mobile currency pill row ─────────────────────────────────────────────────
function MobileCurrencyPicker() {
  const { currency, setCurrency, CURRENCIES } = useCurrency();
  return (
    <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
      {CURRENCIES.map((c) => {
        const isActive = c.code === currency.code;
        return (
          <button
            key={c.code}
            onClick={() => setCurrency(c)}
            className="flex-shrink-0 flex items-center gap-[6px] px-3 py-[7px] rounded-xl text-[12px] font-medium transition-all"
            style={{
              fontFamily: "'Outfit', sans-serif",
              background: isActive ? 'rgba(200,169,110,0.15)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${isActive ? 'rgba(200,169,110,0.4)' : 'rgba(255,255,255,0.08)'}`,
              color: isActive ? '#c8a96e' : 'rgba(255,255,255,0.5)',
            }}
          >
            <span>{c.flag}</span>
            <span>{c.code}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────
export default function Navbar({ onSearch }) {
  const { itemCount } = useCart();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => { setMenuOpen(false); }, [router.pathname]);

  // Sync search bar with URL
  useEffect(() => {
    if (router.query.search) setQuery(String(router.query.search));
  }, [router.query.search]);

  // '/' shortcut to focus search
  useEffect(() => {
    const handler = (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const handleSearchChange = (val) => {
    setQuery(val);
    if (router.pathname === '/') {
      onSearch?.(val);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (router.pathname !== '/') {
      router.push(q ? `/?search=${encodeURIComponent(q)}` : '/');
    } else {
      onSearch?.(q);
    }
    inputRef.current?.blur();
  };

  const NAV_LINKS = [
    { label: 'Shop', href: '/' },
    { label: 'Cart', href: '/cart' },
  ];

  const isActive = (href) => router.pathname === href;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(6,7,16,0.92)' : 'rgba(6,7,16,0.3)',
        backdropFilter: 'blur(28px)',
        WebkitBackdropFilter: 'blur(28px)',
        borderBottom: scrolled
          ? '1px solid rgba(255,255,255,0.08)'
          : '1px solid rgba(255,255,255,0.03)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between gap-4">

        {/* ── Logo ── */}
        <Link href="/" className="no-underline flex-shrink-0">
          <span
            className="text-[22px] font-extrabold tracking-tight"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              background: 'linear-gradient(120deg, #ffffff 0%, #c8a96e 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            OjaLand
          </span>
        </Link>

        {/* ── Desktop nav links ── */}
        <div className="hidden md:flex items-center gap-1 flex-shrink-0">
          {NAV_LINKS.map(({ label, href }) => (
            <Link key={label} href={href} className="no-underline">
              <button
                className="relative text-[13px] font-medium px-3 py-[6px] rounded-lg transition-all duration-150"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  color: isActive(href) ? '#fff' : 'rgba(255,255,255,0.42)',
                  background: isActive(href) ? 'rgba(255,255,255,0.07)' : 'transparent',
                }}
                onMouseEnter={(e) => { if (!isActive(href)) e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
                onMouseLeave={(e) => { if (!isActive(href)) e.currentTarget.style.color = 'rgba(255,255,255,0.42)'; }}
              >
                {label}
                {isActive(href) && (
                  <span
                    className="absolute bottom-[3px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                    style={{ background: '#c8a96e' }}
                  />
                )}
              </button>
            </Link>
          ))}
        </div>

        {/* ── Search bar ── */}
        <form onSubmit={handleSearchSubmit} className="relative hidden md:flex flex-1 max-w-[260px]">
          <span
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[14px] pointer-events-none select-none"
            style={{ color: searchFocused ? 'rgba(200,169,110,0.6)' : 'rgba(255,255,255,0.22)' }}
          >
            ⌕
          </span>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search products…"
            value={query}
            onChange={(e) => handleSearchChange(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="w-full py-[8px] text-[12px] text-white transition-all duration-200"
            style={{
              paddingLeft: '34px',
              paddingRight: query ? '30px' : '12px',
              background: 'rgba(255,255,255,0.06)',
              border: `1px solid ${searchFocused ? 'rgba(200,169,110,0.45)' : 'rgba(255,255,255,0.1)'}`,
              backdropFilter: 'blur(20px)',
              fontFamily: "'Outfit', sans-serif",
              outline: 'none',
              borderRadius: '12px',
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center transition-colors"
              style={{ color: 'rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.08)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
            >
              <svg className="w-[10px] h-[10px]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </form>

        {/* ── Right: currency + cart + hamburger ── */}
        <div className="flex items-center gap-2 flex-shrink-0">

          {/* Currency switcher — desktop */}
          <div className="hidden sm:block">
            <CurrencySelector />
          </div>

          {/* Cart button */}
          <Link href="/cart" className="no-underline">
            <button
              className="flex items-center gap-2 px-4 py-[8px] rounded-xl text-white text-[13px] font-semibold transition-all duration-200"
              style={{
                fontFamily: "'Outfit', sans-serif",
                background: 'linear-gradient(135deg, rgba(200,169,110,0.18), rgba(200,169,110,0.08))',
                border: '1px solid rgba(200,169,110,0.35)',
                boxShadow: '0 2px 16px rgba(200,169,110,0.1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(200,169,110,0.28)';
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(200,169,110,0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  'linear-gradient(135deg, rgba(200,169,110,0.18), rgba(200,169,110,0.08))';
                e.currentTarget.style.boxShadow = '0 2px 16px rgba(200,169,110,0.1)';
              }}
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z" />
              </svg>
              {itemCount > 0 && (
                <span
                  className="flex items-center justify-center w-[18px] h-[18px] rounded-full text-[10px] font-extrabold flex-shrink-0"
                  style={{ background: '#c8a96e', color: '#0a0b15' }}
                >
                  {itemCount}
                </span>
              )}
              <span className="hidden sm:inline">Cart</span>
            </button>
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl transition-colors"
            style={{
              background: menuOpen ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.7)',
            }}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* ── Mobile dropdown panel ── */}
      {menuOpen && (
        <div
          className="md:hidden px-5 pb-5 pt-3 flex flex-col gap-1"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          {/* Mobile search */}
          <div className="relative mb-3">
            <span
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[14px] pointer-events-none"
              style={{ color: 'rgba(255,255,255,0.22)' }}
            >
              ⌕
            </span>
            <input
              type="text"
              placeholder="Search products…"
              value={query}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-9 pr-4 py-[10px] rounded-xl text-[13px] text-white"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                fontFamily: "'Outfit', sans-serif",
                outline: 'none',
              }}
              onFocus={(e) => (e.target.style.borderColor = 'rgba(200,169,110,0.45)')}
              onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
            />
          </div>

          {/* Mobile nav links */}
          {NAV_LINKS.map(({ label, href }) => (
            <Link key={label} href={href} className="no-underline">
              <button
                className="w-full text-left text-[14px] font-medium py-[10px] px-3 rounded-xl transition-colors"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  color: isActive(href) ? '#c8a96e' : 'rgba(255,255,255,0.55)',
                  background: isActive(href) ? 'rgba(200,169,110,0.08)' : 'transparent',
                }}
              >
                {label}
              </button>
            </Link>
          ))}

          {/* Mobile currency picker */}
          <div className="mt-2 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <p
              className="text-[10px] font-bold uppercase tracking-widest mb-2 px-1"
              style={{ color: 'rgba(200,169,110,0.5)', fontFamily: "'Outfit', sans-serif" }}
            >
              Currency
            </p>
            <MobileCurrencyPicker />
          </div>
        </div>
      )}
    </nav>
  );
}
