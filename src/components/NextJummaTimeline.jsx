import { useMemo } from 'react';
import { getNextJummasSorted } from '../data/mosques';

const WINDOWS = [
  { label: '12–1 PM', min: 12 * 60, max: 13 * 60 },
  { label: '1–2 PM',  min: 13 * 60, max: 14 * 60 },
  { label: '2–3 PM',  min: 14 * 60, max: 15 * 60 },
  { label: '3 PM+',   min: 15 * 60, max: Infinity },
];

function toMins(t) {
  const [time, period] = t.split(' ');
  const [h, m] = time.split(':').map(Number);
  return (h % 12 + (period === 'PM' ? 12 : 0)) * 60 + parseInt(m);
}

function getNowMins() {
  const n = new Date();
  return n.getHours() * 60 + n.getMinutes();
}

export default function NextJummaTimeline({ mosques, onHighlight }) {
  const sorted = useMemo(() => getNextJummasSorted(mosques), [mosques]);
  const nowMins = getNowMins();

  function scrollToCard(mosqueId) {
    const el = document.getElementById(`mosque-card-${mosqueId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (onHighlight) onHighlight(mosqueId);
    }
  }

  if (sorted.length === 0) return null;

  // Find next upcoming session
  const nextSession = sorted.find((s) => toMins(s.khutbahTime) > nowMins);

  return (
    <div style={{ marginBottom: '32px' }}>
      {/* Count */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '16px' }}>
        <span style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '32px', fontWeight: 200, color: '#c9a84c', lineHeight: 1,
        }}>
          {sorted.length}
        </span>
        <span style={{
          fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#6b6560', fontWeight: 400,
        }}>
          Jummah sessions available this Friday across Calgary
        </span>
      </div>

      {/* Timeline strip */}
      <div style={{
        overflowX: 'auto',
        display: 'flex',
        borderTop: '1px solid #ede8e0',
        borderLeft: '1px solid #ede8e0',
        marginBottom: '4px',
      }}
        className="hide-scrollbar timeline-strip"
      >
        {sorted.map((s, idx) => {
          const isNext = nextSession && s.mosque.id === nextSession.mosque.id && s.session === nextSession.session;
          return (
            <button
              key={`${s.mosque.id}-${s.session}`}
              onClick={() => scrollToCard(s.mosque.id)}
              style={{
                flex: '0 0 160px',
                padding: '20px 16px',
                background: isNext ? '#0c0c0c' : '#ffffff',
                border: 'none',
                borderRight: '1px solid #ede8e0',
                borderBottom: '1px solid #ede8e0',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => {
                if (!isNext) e.currentTarget.style.background = '#fdf7e8';
              }}
              onMouseLeave={(e) => {
                if (!isNext) e.currentTarget.style.background = '#ffffff';
              }}
            >
              <div style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '32px', fontWeight: 300,
                color: isNext ? '#e8d5a3' : '#c9a84c',
                lineHeight: 1, marginBottom: '8px',
              }}>
                {s.khutbahTime}
              </div>
              <div style={{
                fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500,
                color: isNext ? '#ffffff' : '#0c0c0c',
                lineHeight: 1.3, marginBottom: '6px',
                overflow: 'hidden', textOverflow: 'ellipsis',
                display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
              }}>
                {s.mosque.shortName}
              </div>
              <div style={{
                fontFamily: 'Inter, sans-serif', fontSize: '10px',
                color: isNext ? 'rgba(255,255,255,0.5)' : '#c9a84c',
                textTransform: 'uppercase', letterSpacing: '1px',
              }}>
                {s.mosque.area.replace(' Calgary', '').replace(' (near Calgary)', '')}
              </div>
              {isNext && (
                <div style={{
                  marginTop: '8px',
                  fontFamily: 'Inter, sans-serif', fontSize: '9px',
                  fontWeight: 600, letterSpacing: '2px',
                  textTransform: 'uppercase', color: '#c9a84c',
                }}>
                  Next ›
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
