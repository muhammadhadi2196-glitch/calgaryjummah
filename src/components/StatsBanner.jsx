import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function StatNumber({ target, suffix = '' }) {
  const elRef = useRef(null);

  useEffect(() => {
    if (!elRef.current) return;
    const trigger = ScrollTrigger.create({
      trigger: elRef.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          snap: { val: 1 },
          onUpdate: () => {
            if (elRef.current) elRef.current.textContent = Math.round(obj.val) + suffix;
          },
        });
      },
    });
    return () => trigger.kill();
  }, [target, suffix]);

  return <span ref={elRef}>0{suffix}</span>;
}

export default function StatsBanner() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.fromTo('.stats-line',
            { scaleX: 0 },
            { scaleX: 1, duration: 1.2, ease: 'expo.out', transformOrigin: 'left' }
          );
          gsap.fromTo('.stat-item',
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'expo.out', delay: 0.3 }
          );
          gsap.fromTo('.verse-block',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', delay: 0.6 }
          );
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ background: '#faf8f4', padding: '80px', position: 'relative' }}
      className="stats-banner-section"
    >
      <div className="stats-line" style={{
        width: '100%', height: '1px',
        background: 'linear-gradient(to right, transparent, #c9a84c, transparent)',
        marginBottom: '72px', transform: 'scaleX(0)',
      }} />

      <div style={{
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        maxWidth: '800px', margin: '0 auto 72px',
      }}>
        {[
          { target: 26, suffix: '+', label: 'Sessions every Friday' },
          { target: 20, suffix: '+', label: 'Mosques tracked' },
          { target: 5, suffix: '', label: 'Daily prayers' },
        ].map((stat, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
            <div className="stat-item" style={{ textAlign: 'center', padding: '0 48px', opacity: 0 }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(56px, 7vw, 80px)',
                fontWeight: 200, color: '#c9a84c', lineHeight: 1, marginBottom: '8px',
              }}>
                <StatNumber target={stat.target} suffix={stat.suffix} />
              </div>
              <div style={{
                fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 400,
                textTransform: 'uppercase', letterSpacing: '3px', color: '#6b6560',
              }}>
                {stat.label}
              </div>
            </div>
            {i < 2 && <div style={{ width: '1px', height: '40px', background: '#d4b86a', flexShrink: 0 }} />}
          </div>
        ))}
      </div>

      <div className="verse-block" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto', opacity: 0 }}>
        <p style={{
          fontFamily: 'Amiri, serif', fontSize: '28px', color: '#c9a84c',
          marginBottom: '12px', lineHeight: 1.8, direction: 'rtl',
        }}>
          فَإِذَا قُضِيَتِ الصَّلَاةُ
        </p>
        <p style={{
          fontFamily: 'Cormorant Garamond, serif', fontSize: '20px',
          fontStyle: 'italic', fontWeight: 300, color: '#6b6560',
          marginBottom: '10px', lineHeight: 1.7,
        }}>
          "And when the prayer is concluded, disperse through the land…"
        </p>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#a39e98', letterSpacing: '1px' }}>
          Surah Al-Jumu'ah · 62:10
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-banner-section { padding: 60px 24px !important; }
        }
      `}</style>
    </section>
  );
}
