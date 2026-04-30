import { useState, useRef, useEffect, useCallback } from 'react';
import Fuse from 'fuse.js';
import { FiSearch, FiX } from 'react-icons/fi';

const FUSE_OPTIONS = {
  threshold: 0.4,
  keys: ['name', 'shortName', 'area', 'address', 'description'],
  includeScore: true,
  minMatchCharLength: 2,
  ignoreLocation: true,
};

function getFirstTime(mosque) {
  const s = mosque.jummaSessions[0];
  if (!s) return '';
  if (s.khutbahTime === 'SUSPENDED') return 'Suspended';
  if (s.khutbahTime === 'CONTACT_MOSQUE') return 'Contact mosque';
  return s.khutbahTime;
}

export default function MosqueSearch({ mosques, onHighlight, onFilterChange }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const fuseRef = useRef(null);

  useEffect(() => {
    fuseRef.current = new Fuse(mosques, FUSE_OPTIONS);
  }, [mosques]);

  useEffect(() => {
    if (query.length < 2) { setResults([]); setOpen(false); return; }
    const hits = fuseRef.current.search(query).slice(0, 8);
    setResults(hits.map((h) => h.item));
    setOpen(true);
  }, [query]);

  useEffect(() => {
    function handleMouseDown(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, []);

  const handleSelect = useCallback((mosque) => {
    setQuery('');
    setOpen(false);
    if (onFilterChange) onFilterChange(mosque.area);
    setTimeout(() => {
      const el = document.getElementById(`mosque-card-${mosque.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (onHighlight) onHighlight(mosque.id);
    }, 120);
  }, [onFilterChange, onHighlight]);

  return (
    <div ref={containerRef} style={{ position: 'relative', marginBottom: '16px' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        height: '54px',
        border: focused ? `1px solid #c9a84c` : '1px solid #ede8e0',
        borderLeft: focused ? '3px solid #c9a84c' : '1px solid #ede8e0',
        borderRadius: 0,
        background: '#ffffff',
        padding: '0 16px 0 18px',
        transition: 'border-color 150ms',
        position: 'relative',
      }}>
        <FiSearch size={20} color="#c9a84c" style={{ flexShrink: 0 }} />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Escape') { setOpen(false); inputRef.current?.blur(); } }}
          onFocus={() => { setFocused(true); if (results.length > 0) setOpen(true); }}
          onBlur={() => setFocused(false)}
          placeholder="Search mosques..."
          style={{
            flex: 1, border: 'none', outline: 'none',
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '18px', color: '#0c0c0c', background: 'transparent',
          }}
        />
        <style>{`
          input::placeholder {
            font-family: 'Cormorant Garamond', serif;
            font-style: italic;
            color: #a39e98;
          }
        `}</style>
        {query && (
          <button
            onMouseDown={(e) => { e.preventDefault(); setQuery(''); setOpen(false); }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#a39e98', padding: 0, display: 'flex' }}
          >
            <FiX size={16} />
          </button>
        )}
      </div>

      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 2px)', left: 0, right: 0,
          background: '#ffffff', border: '1px solid #ede8e0', borderRadius: 0,
          boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
          maxHeight: '360px', overflowY: 'auto', zIndex: 50,
        }}>
          {results.length === 0 ? (
            <div style={{
              padding: '16px 20px',
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '16px', fontStyle: 'italic', color: '#a39e98',
            }}>
              No mosque found — try a different spelling
            </div>
          ) : (
            results.map((mosque, i) => (
              <button
                key={mosque.id}
                onMouseDown={(e) => { e.preventDefault(); handleSelect(mosque); }}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '0 20px', height: '56px',
                  background: 'transparent', border: 'none',
                  borderBottom: i < results.length - 1 ? '1px solid #f5f0e8' : 'none',
                  borderLeft: '3px solid transparent',
                  cursor: 'pointer', textAlign: 'left',
                  transition: 'background 0.15s, border-left-color 0.15s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#fdf7e8';
                  e.currentTarget.style.borderLeftColor = '#c9a84c';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderLeftColor = 'transparent';
                }}
              >
                <span style={{
                  fontFamily: 'Cormorant Garamond, serif', fontSize: '18px',
                  color: '#0c0c0c', flex: 1,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  {mosque.name}
                </span>
                <span style={{
                  fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#c9a84c',
                  letterSpacing: '1px', textTransform: 'uppercase', flexShrink: 0,
                }}>
                  {mosque.area.replace(' Calgary', '').replace(' (near Calgary)', '')}
                </span>
                <span style={{
                  fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#6b6560',
                  flexShrink: 0, minWidth: '70px', textAlign: 'right',
                }}>
                  {getFirstTime(mosque)}
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
