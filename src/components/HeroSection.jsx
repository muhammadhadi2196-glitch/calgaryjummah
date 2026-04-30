import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import IslamicPattern from './IslamicPattern';
import usePrayerTimes from '../hooks/usePrayerTimes';

export default function HeroSection() {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const { hijriDate } = usePrayerTimes();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.fromTo('.hero-badge',
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 }, 0.2)
        .fromTo('.hero-word',
          { y: 80, opacity: 0, skewY: 3 },
          { y: 0, opacity: 1, skewY: 0, duration: 1.2, stagger: 0.15 }, 0.4)
        .fromTo('.hero-gold-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.8, ease: 'expo.out' }, 1.0)
        .fromTo('.hero-subtitle',
          { opacity: 0 },
          { opacity: 1, duration: 0.8 }, 1.2)
        .fromTo('.hero-body',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 }, 1.4)
        .fromTo('.hero-btns',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 }, 1.6)
        .fromTo('.hero-hijri',
          { opacity: 0 },
          { opacity: 1, duration: 0.6 }, 1.8);

      // Scroll indicator fade out
      window.addEventListener('scroll', () => {
        if (scrollIndicatorRef.current) {
          const opacity = Math.max(0, 1 - window.scrollY / 100);
          scrollIndicatorRef.current.style.opacity = opacity;
        }
      }, { passive: true });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  function scrollToJumma() {
    document.getElementById('jumma-section')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      ref={containerRef}
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: '#faf8f4',
        padding: '120px 40px 80px',
        textAlign: 'center',
      }}
    >
      <IslamicPattern color="#c9a84c" opacity={0.045} animate={true} />

      {/* Badge */}
      <div
        className="hero-badge"
        style={{
          display: 'inline-block',
          border: '1px solid #d4b86a',
          padding: '5px 16px',
          borderRadius: 0,
          marginBottom: '48px',
          opacity: 0,
        }}
      >
        <span style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          color: '#c9a84c',
        }}>
          Calgary · Alberta · Canada
        </span>
      </div>

      {/* Title */}
      <h1 style={{ marginBottom: '24px', lineHeight: 1.0 }}>
        <span
          className="hero-word"
          style={{
            display: 'block',
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(64px, 9vw, 96px)',
            fontWeight: 200,
            color: '#0c0c0c',
            lineHeight: 1.0,
            opacity: 0,
          }}
        >
          Every
        </span>
        <span
          className="hero-word"
          style={{
            display: 'block',
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(80px, 11vw, 120px)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: '#c9a84c',
            lineHeight: 1.0,
            opacity: 0,
          }}
        >
          Jummah.
        </span>
      </h1>

      {/* Gold line */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
        <div
          className="hero-gold-line"
          style={{
            width: '80px',
            height: '1px',
            background: '#c9a84c',
            transformOrigin: 'left',
            transform: 'scaleX(0)',
          }}
        />
      </div>

      {/* Subtitle */}
      <p
        className="hero-subtitle"
        style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(18px, 2.5vw, 22px)',
          fontStyle: 'italic',
          fontWeight: 300,
          color: '#6b6560',
          marginBottom: '20px',
          opacity: 0,
        }}
      >
        Every mosque. Every session. Every Friday.
      </p>

      {/* Body */}
      <p
        className="hero-body"
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '15px',
          fontWeight: 300,
          color: '#6b6560',
          maxWidth: '440px',
          lineHeight: 1.9,
          marginBottom: '40px',
          opacity: 0,
        }}
      >
        Find Jummah prayer times for every mosque in Calgary — updated weekly, all in one place.
      </p>

      {/* Buttons */}
      <div
        className="hero-btns"
        style={{
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: '32px',
          opacity: 0,
        }}
      >
        <button
          className="btn-dark"
          onClick={scrollToJumma}
          onMouseEnter={(e) => {
            const arrow = e.currentTarget.querySelector('.arrow');
            if (arrow) arrow.style.transform = 'translateX(4px)';
          }}
          onMouseLeave={(e) => {
            const arrow = e.currentTarget.querySelector('.arrow');
            if (arrow) arrow.style.transform = 'translateX(0)';
          }}
        >
          <span>View Jummah Times</span>
          <span className="arrow" style={{ transition: 'transform 0.25s', display: 'inline-block' }}> →</span>
        </button>
        <button className="btn-outline" onClick={scrollToJumma}>
          <span>See All Mosques</span>
        </button>
      </div>

      {/* Hijri date — always rendered so GSAP can target it on mount */}
      <div
        className="hero-hijri"
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '12px',
          color: '#a39e98',
          opacity: 0,
          minHeight: '18px',
        }}
      >
        {hijriDate ? `Today: ${hijriDate.day} ${hijriDate.month} ${hijriDate.year} AH` : ''}
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          transition: 'opacity 0.3s',
        }}
      >
        <span style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '10px',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          color: '#c9a84c',
          transform: 'rotate(90deg)',
          transformOrigin: 'center',
          display: 'block',
          marginBottom: '8px',
        }}>scroll</span>
        <div style={{
          width: '1px',
          height: '40px',
          background: '#c9a84c',
          animation: 'scrollPulse 2s ease-in-out infinite',
        }} />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @media (max-width: 768px) {
          .hero-btns { flex-direction: column; align-items: center; }
        }
      `}</style>
    </section>
  );
}
