// pages/404.js

import Link from 'next/link';
import Layout from '../components/Layout';

export default function NotFound() {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-screen gap-6 text-center px-6">
        <div className="text-[72px]">🔍</div>
        <h1
          className="text-[40px] font-extrabold text-white tracking-tight"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-1px' }}
        >
          Page Not Found
        </h1>
        <p
          className="text-[15px] max-w-sm"
          style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Outfit', sans-serif" }}
        >
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/">
          <button
            className="px-8 py-3 rounded-xl text-[14px] font-bold"
            style={{
              background: 'linear-gradient(120deg, #c8a96e, #e8d4a0)',
              color: '#0a0b15',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Back to Shop
          </button>
        </Link>
      </div>
    </Layout>
  );
}
