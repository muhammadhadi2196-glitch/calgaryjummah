import { useState, useEffect } from 'react';

const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

function to12h(time24) {
  if (!time24) return '--:--';
  const [h, m] = time24.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, '0')} ${period}`;
}

function getCurrentPrayer(timings) {
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const toMins = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  let current = 'Isha';
  for (const p of PRAYERS) {
    if (timings[p] && toMins(timings[p]) <= nowMins) current = p;
  }
  return current;
}

export default function DailyPrayerWidget() {
  const [timings, setTimings] = useState(null);
  const [hijriDate, setHijriDate] = useState('');
  const [currentPrayer, setCurrentPrayer] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    const dateStr = `${dd}-${mm}-${yyyy}`;
    const cacheKey = `prayer_${dateStr}`;

    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        setTimings(parsed.timings);
        setHijriDate(parsed.hijriDate);
        setCurrentPrayer(getCurrentPrayer(parsed.timings));
        return;
      } catch (e) { /* fall through to fetch */ }
    }

    fetch(`https://api.aladhan.com/v1/timings/${dateStr}?latitude=51.0447&longitude=-114.0719&method=2`)
      .then((r) => r.json())
      .then((data) => {
        const t = data.data.timings;
        const h = data.data.date.hijri;
        const hijri = `${h.day} ${h.month.en} ${h.year} AH`;
        sessionStorage.setItem(cacheKey, JSON.stringify({ timings: t, hijriDate: hijri }));
        setTimings(t);
        setHijriDate(hijri);
        setCurrentPrayer(getCurrentPrayer(t));
      })
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    if (!timings) return;
    const interval = setInterval(() => {
      setCurrentPrayer(getCurrentPrayer(timings));
    }, 60000);
    return () => clearInterval(interval);
  }, [timings]);

  return (
    <div style={{
      width: '240px',
      background: '#ffffff',
      border: '1px solid #ede8e0',
      overflow: 'hidden',
      fontFamily: 'Inter, sans-serif',
      transform: 'translateZ(0)',
      flexShrink: 0,
    }}>
      {/* Header */}
      <div style={{
        background: '#0c0c0c',
        padding: '14px 18px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '15px',
          color: '#ffffff',
          fontWeight: 300,
          letterSpacing: '0.5px',
        }}>
          Today's Prayers
        </span>
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter, sans-serif' }}>
          {hijriDate || 'Calgary, AB'}
        </span>
      </div>

      {error && (
        <div style={{ padding: '16px 18px', fontSize: '12px', color: '#a39e98' }}>
          Unable to load prayer times. Check connection.
        </div>
      )}

      {/* Skeleton */}
      {!timings && !error && PRAYERS.map((p) => (
        <div key={p} style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '11px 18px',
          borderBottom: '1px solid #f5f0e8',
        }}>
          <div style={{ width: '70px', height: '10px', background: '#f0ebe0' }} />
          <div style={{ width: '50px', height: '10px', background: '#f0ebe0' }} />
        </div>
      ))}

      {/* Prayer rows */}
      {timings && PRAYERS.map((prayer, i) => {
        const isActive = prayer === currentPrayer;
        return (
          <div key={prayer} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '11px 18px',
            background: isActive ? '#fdf7e8' : '#ffffff',
            borderBottom: i < PRAYERS.length - 1 ? '1px solid #f5f0e8' : 'none',
          }}>
            <span style={{
              fontSize: '12px',
              color: isActive ? '#c9a84c' : '#6b6560',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}>
              {isActive && (
                <span style={{
                  width: '5px',
                  height: '5px',
                  background: '#c9a84c',
                  display: 'inline-block',
                  flexShrink: 0,
                }} />
              )}
              {prayer}
            </span>
            <span style={{
              fontSize: '13px',
              fontWeight: 500,
              color: isActive ? '#c9a84c' : '#0c0c0c',
              fontFamily: 'Inter, sans-serif',
            }}>
              {to12h(timings[prayer])}
            </span>
          </div>
        );
      })}
    </div>
  );
}
