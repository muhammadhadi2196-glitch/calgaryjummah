import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import IslamicPattern from './IslamicPattern';
import IslamicClock from './IslamicClock';
import usePrayerTimes from '../hooks/usePrayerTimes';
import useCountdown from '../hooks/useCountdown';

gsap.registerPlugin(ScrollTrigger);

const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

function to12h(t24) {
  if (!t24) return '--:--';
  const [h, m] = t24.split(':').map(Number);
  const p = h >= 12 ? 'PM' : 'AM';
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${p}`;
}

export default function PrayerTimesSection() {
  const sectionRef = useRef(null);
  const rowsRef = useRef(null);
  const { timings, currentPrayer, nextPrayer } = usePrayerTimes();
  const { hours, minutes, seconds } = useCountdown(nextPrayer?.time);
  const pad = (n) => String(n).padStart(2, '0');

  useEffect(() => {
    if (!rowsRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rowsRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.fromTo('.prayer-row',
            { x: -60, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'expo.out' }
          );
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []); // prayer-row divs always exist in DOM; no need to re-run when timings loads

  return (
    <section
      ref={sectionRef}
      style={{
        background: '#0c0c0c',
        padding: '80px',
        position: 'relative',
        overflow: 'hidden',
      }}
      className="prayer-times-section"
    >
      <IslamicPattern color="#ffffff" opacity={0.03} animate={false} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        gap: '80px',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
      }}
        className="prayer-inner"
      >
        {/* Left */}
        <div style={{ flex: '1 1 50%' }}>
          <div style={{ marginBottom: '40px' }}>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: '#c9a84c',
              marginBottom: '20px',
            }}>
              ——— Daily Prayers
            </div>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontWeight: 300,
              lineHeight: 1.05,
              marginBottom: '12px',
            }}>
              <span style={{ display: 'block', fontSize: 'clamp(32px, 4vw, 52px)', color: '#ffffff' }}>
                Today's
              </span>
              <em style={{ display: 'block', fontSize: 'clamp(32px, 4vw, 52px)', color: '#c9a84c', fontStyle: 'italic' }}>
                Prayer Times
              </em>
            </h2>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.45)',
            }}>
              Calculated for Calgary, AB using ISNA method.
            </p>
          </div>

          {/* Prayer rows */}
          <div ref={rowsRef} style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            {PRAYERS.map((prayer) => {
              const isActive = currentPrayer === prayer;
              return (
                <div
                  key={prayer}
                  className="prayer-row"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    height: '64px',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    paddingLeft: isActive ? '12px' : '0',
                    borderLeft: isActive ? '2px solid #c9a84c' : '2px solid transparent',
                    transition: 'border-color 0.3s',
                    opacity: 0,
                  }}
                >
                  <span style={{
                    flex: 1,
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '18px',
                    fontWeight: 300,
                    color: isActive ? '#c9a84c' : '#ffffff',
                  }}>
                    {prayer}
                  </span>
                  <span style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '28px',
                    fontWeight: 300,
                    color: isActive ? '#e8d5a3' : '#c9a84c',
                  }}>
                    {timings ? to12h(timings[prayer]) : '——'}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Countdown */}
          {nextPrayer && (
            <div style={{
              marginTop: '20px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              color: 'rgba(255,255,255,0.5)',
            }}>
              Next prayer: <span style={{ color: '#c9a84c' }}>{nextPrayer.name}</span>
              {' '}in {pad(hours)}:{pad(minutes)}:{pad(seconds)}
            </div>
          )}
        </div>

        {/* Right — Clock */}
        <div style={{
          flex: '0 0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <IslamicClock size={280} />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .prayer-times-section { padding: 60px 24px !important; }
          .prayer-inner { flex-direction: column !important; gap: 48px !important; }
          .prayer-inner > div:last-child { display: none !important; }
        }
      `}</style>
    </section>
  );
}
