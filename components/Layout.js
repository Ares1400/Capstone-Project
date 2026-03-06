// components/Layout.js
// Shared layout. Accepts onSearch prop so pages can wire up the navbar search.

import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children, onSearch }) {
  return (
    <div
      className="min-h-screen relative overflow-x-hidden"
      style={{
        background: 'linear-gradient(160deg, #060710 0%, #0b0f1e 55%, #060a10 100%)',
      }}
    >
      {/* Ambient glow orbs */}
      <div
        className="fixed rounded-full pointer-events-none"
        style={{
          top: '8%', left: '6%', width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(200,169,110,0.04) 0%, transparent 65%)',
          zIndex: 0,
        }}
      />
      <div
        className="fixed rounded-full pointer-events-none"
        style={{
          top: '42%', right: '4%', width: 480, height: 480,
          background: 'radial-gradient(circle, rgba(70,90,200,0.04) 0%, transparent 65%)',
          zIndex: 0,
        }}
      />
      <div
        className="fixed rounded-full pointer-events-none"
        style={{
          bottom: '10%', left: '38%', width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(200,169,110,0.03) 0%, transparent 65%)',
          zIndex: 0,
        }}
      />

      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar onSearch={onSearch} />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  );
}
