import { useState } from 'react';

export default function NotificationSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | success | error

  function handleSubmit(e) {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      return;
    }

    const existing = JSON.parse(localStorage.getItem('calgaryjummah_subscribers') || '[]');
    if (!existing.includes(email)) {
      existing.push(email);
      localStorage.setItem('calgaryjummah_subscribers', JSON.stringify(existing));
    }
    setStatus('success');
  }

  return (
    <section
      id="notification-section"
      style={{
        background: '#0c0c0c',
        padding: '96px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Islamic pattern */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', opacity: 0.04 }}>
        <svg width="100%" height="100%" aria-hidden="true">
          <defs>
            <pattern id="notif-pattern" patternUnits="userSpaceOnUse" width="80" height="80">
              <polygon
                points="40,2 47,16 62,16 50,24 55,39 40,30 25,39 30,24 18,16 33,16"
                fill="none" stroke="#c9a84c" strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#notif-pattern)" />
        </svg>
      </div>

      <div style={{
        maxWidth: '640px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
      }}>
        {/* Eyebrow */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '20px',
          fontFamily: 'Inter, sans-serif',
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          color: '#c9a84c',
        }}>
          <span style={{ display: 'inline-block', width: '32px', height: '1px', background: '#c9a84c' }} />
          Never Miss Jumu'ah
          <span style={{ display: 'inline-block', width: '32px', height: '1px', background: '#c9a84c' }} />
        </div>

        <h2 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(32px, 4vw, 48px)',
          fontWeight: 300,
          color: '#ffffff',
          lineHeight: 1.1,
          marginBottom: '16px',
        }}>
          Get reminded every{' '}
          <em style={{ color: '#c9a84c', fontStyle: 'italic', fontWeight: 200 }}>Thursday</em>
        </h2>

        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
          fontWeight: 300,
          color: 'rgba(255,255,255,0.45)',
          lineHeight: 1.8,
          marginBottom: '40px',
        }}>
          We'll send you a full list of Jumma times the night before — free, no account needed,
          unsubscribe anytime.
        </p>

        {status === 'success' ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
            padding: '36px 32px',
            background: 'rgba(201,168,76,0.08)',
            border: '1px solid rgba(201,168,76,0.3)',
          }}>
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
              <circle cx="22" cy="22" r="21.5" stroke="#c9a84c" />
              <path d="M13 22L19 28L31 15" stroke="#c9a84c" strokeWidth="2"
                strokeLinecap="square" strokeLinejoin="miter" />
            </svg>
            <p style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '24px',
              color: '#c9a84c',
              fontStyle: 'italic',
              fontWeight: 300,
            }}>
              You're in. See you Friday.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0', flexWrap: 'wrap' }}>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setStatus('idle'); }}
              placeholder="your@email.com"
              style={{
                flex: 1,
                minWidth: '220px',
                padding: '0 20px',
                height: '52px',
                background: 'rgba(255,255,255,0.06)',
                border: status === 'error'
                  ? '1px solid #ef4444'
                  : '1px solid rgba(255,255,255,0.12)',
                borderRight: 'none',
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '18px',
                color: '#ffffff',
                outline: 'none',
                transition: 'border-color 200ms',
              }}
              onFocus={(e) => {
                if (status !== 'error') e.target.style.borderColor = 'rgba(201,168,76,0.5)';
              }}
              onBlur={(e) => {
                if (status !== 'error') e.target.style.borderColor = 'rgba(255,255,255,0.12)';
              }}
            />
            <button
              type="submit"
              style={{
                padding: '0 24px',
                height: '52px',
                background: '#c9a84c',
                border: '1px solid #c9a84c',
                color: '#0c0c0c',
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                fontWeight: 600,
                letterSpacing: '0.5px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'background 150ms, color 150ms',
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#0c0c0c';
                e.currentTarget.style.color = '#c9a84c';
                e.currentTarget.style.borderColor = '#c9a84c';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#c9a84c';
                e.currentTarget.style.color = '#0c0c0c';
                e.currentTarget.style.borderColor = '#c9a84c';
              }}
            >
              Remind Me Every Thursday →
            </button>
          </form>
        )}

        {status === 'error' && (
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            color: '#ef4444',
            marginTop: '8px',
            textAlign: 'left',
          }}>
            Please enter a valid email address
          </p>
        )}
      </div>

      <style>{`
        input[type="email"]::placeholder {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          color: rgba(255,255,255,0.25);
        }
        @media (max-width: 768px) {
          #notification-section { padding: 64px 20px !important; }
          #notification-section h2 { font-size: 28px !important; }
          #notification-section form { flex-direction: column; }
          #notification-section form input { border-right: 1px solid rgba(255,255,255,0.12) !important; border-bottom: none; }
        }
      `}</style>
    </section>
  );
}
