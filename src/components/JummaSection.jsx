import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiClock } from 'react-icons/fi';
import mosques from '../data/mosques';
import MosqueCard from './MosqueCard';
import FilterChips from './FilterChips';
import NextJummaTimeline from './NextJummaTimeline';
import MosqueSearch from './MosqueSearch';

const DST_BANNER_KEY = 'calgaryjummah_dst_dismissed';

function toMins12(t) {
  if (!t || t === 'CONTACT_MOSQUE' || t === 'SUSPENDED') return 9999;
  const [time, period] = t.split(' ');
  const [h, m] = time.split(':').map(Number);
  return (h % 12 + (period === 'PM' ? 12 : 0)) * 60 + parseInt(m);
}

function getNextSession(allMosques) {
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const all = allMosques
    .flatMap((m) => m.jummaSessions.map((s) => ({ ...s, mosque: m })))
    .filter((s) => toMins12(s.khutbahTime) > nowMins)
    .sort((a, b) => toMins12(a.khutbahTime) - toMins12(b.khutbahTime));
  return all[0] || null;
}

function getEarliestSession(allMosques) {
  const all = allMosques
    .flatMap((m) => m.jummaSessions.map((s) => ({ ...s, mosque: m })))
    .filter((s) => toMins12(s.khutbahTime) !== 9999)
    .sort((a, b) => toMins12(a.khutbahTime) - toMins12(b.khutbahTime));
  return all[0] || null;
}

export default function JummaSection() {
  const [activeFilter, setActiveFilter] = useState('All Calgary');
  const [highlightedId, setHighlightedId] = useState(null);
  const [dstDismissed, setDstDismissed] = useState(
    () => localStorage.getItem(DST_BANNER_KEY) === '1'
  );
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    if (!highlightedId) return;
    const t = setTimeout(() => setHighlightedId(null), 2500);
    return () => clearTimeout(t);
  }, [highlightedId]);

  function showToast(msg) {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3000);
  }

  const handleFilter = useCallback((area) => setActiveFilter(area), []);

  const handleDismissDst = useCallback(() => {
    localStorage.setItem(DST_BANNER_KEY, '1');
    setDstDismissed(true);
  }, []);

  const handleFindNext = useCallback(() => {
    const now = new Date();
    const isFriday = now.getDay() === 5;

    if (!isFriday) {
      const earliest = getEarliestSession(mosques);
      if (earliest) {
        showToast('Next Jummah is on Friday — showing earliest available time');
        setActiveFilter('All Calgary');
        setTimeout(() => {
          const el = document.getElementById(`mosque-card-${earliest.mosque.id}`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setHighlightedId(earliest.mosque.id);
        }, 80);
      }
      return;
    }

    const next = getNextSession(mosques);
    if (!next) {
      showToast('All Jummah sessions have ended for today. See you next Friday!');
      return;
    }

    showToast(`Next Jummah: ${next.mosque.shortName} at ${next.khutbahTime}`);
    setActiveFilter('All Calgary');
    setTimeout(() => {
      const el = document.getElementById(`mosque-card-${next.mosque.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedId(next.mosque.id);
    }, 80);
  }, []);

  const filtered = useMemo(() => {
    if (activeFilter === 'All Calgary') return mosques;
    return mosques.filter((m) => m.area === activeFilter);
  }, [activeFilter]);

  const isAirdrie = activeFilter === 'Airdrie (near Calgary)';

  return (
    <section
      id="jumma-section"
      style={{ padding: '96px 80px', background: '#ffffff', position: 'relative' }}
    >
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              top: '80px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#0c0c0c',
              color: '#ffffff',
              padding: '12px 24px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              zIndex: 200,
              whiteSpace: 'nowrap',
              boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
            }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* DST Banner */}
        <AnimatePresence>
          {!dstDismissed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              style={{ overflow: 'hidden', marginBottom: '32px' }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '14px 20px',
                background: '#fdf7e8',
                borderLeft: '3px solid #c9a84c',
              }}>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  color: '#6b6560',
                  lineHeight: 1.7,
                  margin: 0,
                }}>
                  Times shown reflect post-DST (summer) hours. Most mosques shift Jummah 30–60 minutes
                  between November and March. Always confirm with your mosque during winter months.
                </p>
                <button
                  onClick={handleDismissDst}
                  aria-label="Dismiss"
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#a39e98',
                    fontSize: '20px',
                    lineHeight: 1,
                    flexShrink: 0,
                    padding: '0 2px',
                  }}
                >
                  ×
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Section header — two column */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '24px',
          marginBottom: '40px',
          flexWrap: 'wrap',
        }}>
          <div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: '#c9a84c',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}>
              <span style={{ display: 'inline-block', width: '24px', height: '1px', background: '#c9a84c' }} />
              This Friday
            </div>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(36px, 4vw, 52px)',
              fontWeight: 300,
              color: '#0c0c0c',
              lineHeight: 1.05,
              marginBottom: '12px',
            }}>
              Jumma Prayer{' '}
              <em style={{ color: '#c9a84c', fontStyle: 'italic', fontWeight: 200 }}>Times</em>
            </h2>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: 300,
              color: '#6b6560',
              lineHeight: 1.8,
              maxWidth: '480px',
              margin: 0,
            }}>
              All Jumma sessions across Calgary — updated weekly. Click any mosque for full details
              and directions.
            </p>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '10px',
              color: '#a39e98',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              marginBottom: '4px',
            }}>
              Last verified
            </div>
            <div style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '20px',
              color: '#c9a84c',
              fontWeight: 300,
            }}>
              April 27, 2026
            </div>
          </div>
        </div>

        {/* Filter chips row + Find Next Jummah */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '16px',
          flexWrap: 'wrap',
        }}>
          <FilterChips active={activeFilter} onChange={handleFilter} />
          <button
            onClick={handleFindNext}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginLeft: 'auto',
              border: '1px solid #c9a84c',
              color: '#c9a84c',
              background: 'transparent',
              padding: '0 18px',
              height: '36px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '12px',
              fontWeight: 500,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'background 150ms, color 150ms',
              flexShrink: 0,
              letterSpacing: '0.5px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#c9a84c';
              e.currentTarget.style.color = '#0c0c0c';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#c9a84c';
            }}
          >
            <FiClock size={13} />
            Find Next Jummah →
          </button>
        </div>

        {/* Search bar */}
        <MosqueSearch
          mosques={mosques}
          onHighlight={(id) => setHighlightedId(id)}
          onFilterChange={handleFilter}
        />

        {isAirdrie && (
          <div style={{
            padding: '10px 16px',
            background: '#f0f9ff',
            borderLeft: '3px solid #7dd3fc',
            marginBottom: '20px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            color: '#0369a1',
          }}>
            Airdrie is approximately 30 min north of Calgary city limits.
          </div>
        )}

        {/* Next Jummah Timeline */}
        {activeFilter === 'All Calgary' && (
          <NextJummaTimeline
            mosques={mosques}
            onHighlight={(id) => setHighlightedId(id)}
          />
        )}

        {/* Mosque cards grid */}
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}
          className="mosque-grid"
        >
          {filtered.map((mosque) => (
            <MosqueCard
              key={mosque.id}
              mosque={mosque}
              highlighted={highlightedId === mosque.id}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '60px 0',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            color: '#a39e98',
          }}>
            No mosques found for "{activeFilter}"
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          #jumma-section { padding: 48px 20px !important; }
          .mosque-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
