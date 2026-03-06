
import Link from 'next/link';

const LINKS = {
  Shop:    ['Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Books', 'Food'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Support: ['Help Centre', 'Returns', 'Shipping', 'Contact'],
};


const SOCIALS = [
  {
    name: 'X (Twitter)',
    color: '#fff',
    hoverColor: '#fff',
    hoverBg: 'rgba(255,255,255,0.12)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.74-8.855L2.25 2.25h6.985l4.265 5.638L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    color: 'rgba(255,255,255,0.5)',
    hoverColor: '#E1306C',
    hoverBg: 'rgba(225,48,108,0.12)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    color: 'rgba(255,255,255,0.5)',
    hoverColor: '#69C9D0',
    hoverBg: 'rgba(105,201,208,0.12)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    color: 'rgba(255,255,255,0.5)',
    hoverColor: '#1877F2',
    hoverBg: 'rgba(24,119,242,0.12)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.883v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    color: 'rgba(255,255,255,0.5)',
    hoverColor: '#FF0000',
    hoverBg: 'rgba(255,0,0,0.12)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer
      className="mt-20 pt-14 pb-8 px-6"
      style={{
        background: 'rgba(4,5,12,0.98)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">

          {/* Brand col */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/">
              <span
                className="text-[22px] font-extrabold tracking-tight block mb-3"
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

            <p
              className="text-xs leading-relaxed mb-5 max-w-[240px]"
              style={{ color: 'rgba(255,255,255,0.26)', fontFamily: "'Outfit', sans-serif" }}
            >
              Quality products from makers worldwide. Delivered to regions across the globe.
            </p>

            {/* Social icons — real SVGs */}
            <div className="flex gap-2 flex-wrap">
              {SOCIALS.map(({ name, icon, color, hoverColor, hoverBg }) => (
                <SocialButton
                  key={name}
                  name={name}
                  icon={icon}
                  color={color}
                  hoverColor={hoverColor}
                  hoverBg={hoverBg}
                />
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <div
                className="text-[11px] font-extrabold tracking-widest uppercase mb-4"
                style={{ color: '#c8a96e', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {title}
              </div>
              {links.map((l) => (
                <div
                  key={l}
                  className="text-xs mb-[10px] cursor-pointer transition-colors duration-150"
                  style={{ color: 'rgba(255,255,255,0.24)', fontFamily: "'Outfit', sans-serif" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.24)')}
                >
                  {l}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        >
          <span
            className="text-[11px]"
            style={{ color: 'rgba(255,255,255,0.16)', fontFamily: "'Outfit', sans-serif" }}
          >
            © 2026 OjaLand. All rights reserved.
          </span>
          <span
            className="text-[11px]"
            style={{ color: 'rgba(255,255,255,0.16)', fontFamily: "'Outfit', sans-serif" }}
          >
          
          </span>
        </div>
      </div>
    </footer>
  );
}

// ─── Social icon button ───────────────────────────────────────────────────────
function SocialButton({ name, icon, color, hoverColor, hoverBg }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      title={name}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
      style={{
        background: hovered ? hoverBg : 'rgba(255,255,255,0.06)',
        border: `1px solid ${hovered ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.09)'}`,
        color: hovered ? hoverColor : color,
        transform: hovered ? 'translateY(-2px)' : 'none',
        boxShadow: hovered ? '0 4px 16px rgba(0,0,0,0.3)' : 'none',
        cursor: 'default', // no link, so default cursor
      }}
    >
      {icon}
    </button>
  );
}

// Need useState import
import { useState } from 'react';
