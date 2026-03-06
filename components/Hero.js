export default function Hero({ productCount }) {
  return (
    <div
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: 520, paddingTop: 68 }}
    >
      {/* Mesh gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 120% 80% at 50% 0%, rgba(200,169,110,0.10) 0%, transparent 55%), radial-gradient(ellipse 55% 45% at 88% 88%, rgba(80,60,200,0.07) 0%, transparent 55%)',
        }}
      />

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.017) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.017) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
          maskImage:
            'radial-gradient(ellipse 85% 85% at 50% 50%, black 20%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div className="relative text-center max-w-3xl px-6 animate-slide-up">
        {/* Tag pill */}
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-[6px] mb-7"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(200,169,110,0.35)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <span
            className="w-[6px] h-[6px] rounded-full flex-shrink-0"
            style={{ background: '#c8a96e', boxShadow: '0 0 8px #c8a96e' }}
          />
          <span
            className="text-[12px] font-semibold"
            style={{ color: '#c8a96e', fontFamily: "'Outfit', sans-serif" }}
          >
            Africa&apos;s Premier Digital Marketplace
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-extrabold leading-[1.04] mb-5 tracking-tight"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 'clamp(42px, 6vw, 78px)',
            letterSpacing: '-2px',
            color: '#fff',
          }}
        >
          Shop Smarter,
          <br />
          <span
            style={{
              background: 'linear-gradient(120deg, #c8a96e, #e8d4a0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Live Better.
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-[16px] font-normal leading-[1.75] max-w-lg mx-auto mb-10"
          style={{ color: 'rgba(255,255,255,0.44)', fontFamily: "'Outfit', sans-serif" }}
        >
          {productCount}+ curated products across 7 categories.
          Delivered worldwide with care.
        </p>

        {/* Stats bar */}
        <div
          className="inline-flex overflow-hidden rounded-2xl"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(20px)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.07), 0 8px 32px rgba(0,0,0,0.3)',
          }}
        >
          {[
            [productCount + '+', 'Products'],
            ['7', 'Categories'],
            ['100%', 'Curated'],
          ].map(([num, label], i) => (
            <div
              key={label}
              className="text-center px-8 py-[18px]"
              style={{
                borderRight:
                  i < 2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              }}
            >
              <div
                className="text-[26px] font-extrabold leading-none tracking-tight"
                style={{ color: '#c8a96e', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {num}
              </div>
              <div
                className="text-[10px] font-semibold uppercase tracking-[0.5px] mt-[5px]"
                style={{ color: 'rgba(255,255,255,0.28)', fontFamily: "'Outfit', sans-serif" }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
