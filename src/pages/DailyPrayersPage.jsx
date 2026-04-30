import { useState, useEffect, useRef } from 'react';
import usePrayerTimes from '../hooks/usePrayerTimes';
import useCountdown from '../hooks/useCountdown';
import { getWeeklyPrayerTimes } from '../services/prayerTimes';
import DailyPrayerWidget from '../components/DailyPrayerWidget';

const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

function format12(time24) {
  if (!time24) return '';
  const [h, m] = time24.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

function getDayLabel(i) {
  const d = new Date();
  d.setDate(d.getDate() + i);
  if (i === 0) return 'Today';
  if (i === 1) return 'Tomorrow';
  return d.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' });
}

function timeToMinutes(t) {
  if (!t) return 0;
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

function ProgressBar({ timings, currentPrayer, nextPrayer }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 80);
    return () => clearTimeout(t);
  }, []);

  if (!timings || !currentPrayer || !nextPrayer) return null;

  const currentStart = timeToMinutes(timings[currentPrayer]);
  const nextEnd = timeToMinutes(nextPrayer.time);
  const now = new Date().getHours() * 60 + new Date().getMinutes();

  let span = nextEnd - currentStart;
  if (span <= 0) span = 24 * 60 - currentStart + nextEnd;
  let elapsed = now - currentStart;
  if (elapsed < 0) elapsed += 24 * 60;

  const pct = Math.min(100, Math.max(0, (elapsed / span) * 100));

  return (
    <div style={{ margin: '24px 0 0', width: '100%', maxWidth: '400px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#a39e98', letterSpacing: '0.5px' }}>
          {currentPrayer}
        </span>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#a39e98', letterSpacing: '0.5px' }}>
          {nextPrayer.name}
        </span>
      </div>
      <div style={{ height: '2px', background: '#ede8e0', overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          background: '#c9a84c',
          width: animated ? `${pct}%` : '0%',
          transition: 'width 1s ease-out',
        }} />
      </div>
    </div>
  );
}

export default function DailyPrayersPage() {
  const { timings, loading, error, hijriDate, currentPrayer, nextPrayer } = usePrayerTimes();
  const [weeklyTimes, setWeeklyTimes] = useState(null);
  const [weeklyLoading, setWeeklyLoading] = useState(true);
  const { hours, minutes, seconds } = useCountdown(nextPrayer?.time);

  const pad = (n) => String(n).padStart(2, '0');

  useEffect(() => {
    getWeeklyPrayerTimes(51.0447, -114.0719)
      .then(setWeeklyTimes)
      .catch(console.error)
      .finally(() => setWeeklyLoading(false));
  }, []);

  function getPrayerStatus(prayer) {
    if (!timings) return 'upcoming';
    if (prayer === currentPrayer) return 'active';
    const now = new Date().getHours() * 60 + new Date().getMinutes();
    const prayerMin = timeToMinutes(timings[prayer]);
    return prayerMin < now ? 'passed' : 'upcoming';
  }

  return (
    <div style={{ paddingTop: '68px', background: '#faf8f4', minHeight: '100vh' }}>
      <div style={{ padding: '64px 80px 48px', maxWidth: '1200px', margin: '0 auto' }} className="prayers-header">

        {/* Eyebrow */}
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
          Calgary · Alberta
        </div>

        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(36px, 4vw, 52px)',
          fontWeight: 300,
          color: '#0c0c0c',
          marginBottom: '40px',
          lineHeight: 1.05,
        }}>
          Daily Prayer{' '}
          <em style={{ color: '#c9a84c', fontStyle: 'italic', fontWeight: 200 }}>Times</em>
        </h1>

        {/* Widget */}
        <div style={{ marginBottom: '48px' }}>
          <DailyPrayerWidget />
        </div>

        {/* Next prayer hero */}
        {!loading && !error && nextPrayer && (
          <div style={{
            background: '#0c0c0c',
            border: '1px solid rgba(201,168,76,0.2)',
            padding: '40px',
            maxWidth: '480px',
            marginBottom: '48px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', inset: 0, opacity: 0.03,
              backgroundImage: 'radial-gradient(circle, #c9a84c 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }} />
            <div style={{
              fontFamily: 'Inter, sans-serif', fontSize: '10px',
              color: '#a39e98', letterSpacing: '3px', textTransform: 'uppercase',
              marginBottom: '12px', position: 'relative',
            }}>
              Next Prayer
            </div>
            <div style={{
              fontFamily: 'Cormorant Garamond, serif', fontSize: '64px',
              fontWeight: 200, color: '#c9a84c', lineHeight: 1, marginBottom: '20px',
              position: 'relative',
            }}>
              {nextPrayer.name}
            </div>
            <div style={{
              fontFamily: 'Inter, sans-serif', fontSize: '44px',
              fontWeight: 200, color: '#ffffff', letterSpacing: '-1px',
              lineHeight: 1, position: 'relative',
            }}>
              {pad(hours)}:{pad(minutes)}:{pad(seconds)}
            </div>
            <div style={{ position: 'relative' }}>
              <ProgressBar timings={timings} currentPrayer={currentPrayer} nextPrayer={nextPrayer} />
            </div>
          </div>
        )}

        {/* 5 Prayer cards */}
        <div
          style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '48px' }}
          className="prayer-cards-row hide-scrollbar"
        >
          {PRAYERS.map((prayer) => {
            const status = getPrayerStatus(prayer);
            return (
              <div
                key={prayer}
                style={{
                  flex: '0 0 160px',
                  background: status === 'active' ? '#0c0c0c' : '#ffffff',
                  border: status === 'active' ? '1px solid #c9a84c' : '1px solid #ede8e0',
                  padding: '20px 16px',
                  opacity: status === 'passed' ? 0.45 : 1,
                  textAlign: 'center',
                  transition: 'border-color 150ms',
                }}
              >
                <div style={{
                  fontFamily: 'Cormorant Garamond, serif', fontSize: '22px',
                  fontWeight: status === 'active' ? 300 : 400,
                  color: status === 'active' ? '#e8d5a3' : '#0c0c0c',
                  marginBottom: '8px',
                }}>
                  {prayer}
                </div>
                {loading ? (
                  <div style={{ height: '28px', width: '80px', background: '#f0ebe0', margin: '0 auto' }} />
                ) : (
                  <div style={{
                    fontFamily: 'Inter, sans-serif', fontSize: '18px', fontWeight: 300,
                    color: status === 'active' ? '#c9a84c' : '#0c0c0c',
                    marginBottom: '6px',
                  }}>
                    {format12(timings?.[prayer])}
                  </div>
                )}
                <div style={{
                  fontFamily: 'Inter, sans-serif', fontSize: '10px',
                  color: status === 'active' ? 'rgba(255,255,255,0.35)' : '#a39e98',
                  letterSpacing: '1.5px', textTransform: 'uppercase',
                }}>
                  Adhan
                </div>
              </div>
            );
          })}
        </div>

        {/* Weekly table */}
        <h2 style={{
          fontFamily: 'Cormorant Garamond, serif', fontSize: '32px',
          fontWeight: 300, color: '#0c0c0c', marginBottom: '20px',
        }}>
          This Week's Prayer{' '}
          <em style={{ color: '#c9a84c', fontStyle: 'italic', fontWeight: 200 }}>Schedule</em>
        </h2>

        <div style={{ overflowX: 'auto', marginBottom: '40px' }}>
          {weeklyLoading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[...Array(5)].map((_, i) => (
                <div key={i} style={{ height: '44px', background: '#f0ebe0' }} />
              ))}
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
              <thead>
                <tr>
                  <th style={{
                    fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '1.5px',
                    textTransform: 'uppercase', color: '#a39e98', fontWeight: 500,
                    padding: '10px 14px', textAlign: 'left',
                    borderBottom: '1px solid #ede8e0',
                  }}>
                    Prayer
                  </th>
                  {weeklyTimes?.map((day, i) => (
                    <th key={i} style={{
                      fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.5px',
                      textTransform: 'uppercase', fontWeight: 500,
                      padding: '10px 14px', textAlign: 'center',
                      borderBottom: '1px solid #ede8e0',
                      background: i === 0 ? '#c9a84c' : 'transparent',
                      color: i === 0 ? '#0c0c0c' : '#a39e98',
                    }}>
                      {getDayLabel(i)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PRAYERS.map((prayer) => (
                  <tr key={prayer}>
                    <td style={{
                      fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 400,
                      padding: '12px 14px', borderBottom: '1px solid #f5f0e8',
                      color: '#0c0c0c',
                    }}>
                      {prayer}
                    </td>
                    {weeklyTimes?.map((day, i) => (
                      <td key={i} style={{
                        fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300,
                        padding: '12px 14px', textAlign: 'center',
                        borderBottom: '1px solid #f5f0e8',
                        background: i === 0 ? '#fdf7e8' : 'transparent',
                        color: '#0c0c0c',
                      }}>
                        {format12(day[prayer])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <p style={{
          fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#a39e98',
          borderTop: '1px solid #ede8e0', paddingTop: '16px',
        }}>
          Times calculated using ISNA method for Calgary, AB (51.0447°N, 114.0719°W)
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .prayers-header { padding: 48px 20px 32px !important; }
          .prayer-cards-row > div { flex: 0 0 130px !important; }
          table th, table td { padding: 8px !important; font-size: 11px !important; }
        }
      `}</style>
    </div>
  );
}
