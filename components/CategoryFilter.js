// components/CategoryFilter.js
// Reusable category pill filter bar for the homepage

const CAT_ICONS = {
  All: '◈',
  Electronics: '⚡',
  Fashion: '✦',
  Home: '⌂',
  Beauty: '✿',
  Sports: '◎',
  Books: '◻',
  Food: '❋',
};

export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar"
      style={{ scrollbarWidth: 'none' }}
    >
      {categories.map((cat) => {
        const isActive = active === cat;
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className="flex-shrink-0 flex items-center gap-[6px] px-5 py-[10px] rounded-full text-[12px] font-semibold transition-all duration-200"
            style={{
              fontFamily: "'Outfit', sans-serif",
              background: isActive
                ? 'linear-gradient(135deg, rgba(200,169,110,0.28), rgba(200,169,110,0.12))'
                : 'rgba(255,255,255,0.06)',
              border: `1px solid ${isActive ? 'rgba(200,169,110,0.35)' : 'rgba(255,255,255,0.1)'}`,
              color: isActive ? '#c8a96e' : 'rgba(255,255,255,0.42)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: isActive ? '0 4px 18px rgba(200,169,110,0.12)' : 'none',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.72)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.42)';
              }
            }}
          >
            <span className="text-[12px]">{CAT_ICONS[cat] || '·'}</span>
            {cat}
          </button>
        );
      })}
    </div>
  );
}
