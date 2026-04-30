import { Link, useNavigate } from 'react-router-dom';

function CrescentIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
        stroke="#c9a84c"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default function Footer() {
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#0c0c0c', borderTop: '1px solid rgba(201,168,76,0.2)' }}>
      {/* Main 3-column grid */}
      <div
        className="footer-main"
        style={{
          padding: '56px 80px 40px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '40px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {/* Col 1 — Brand */}
        <div>
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <CrescentIcon />
            <span style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '22px',
              fontWeight: 500,
              letterSpacing: '0.01em',
            }}>
              <span style={{ color: '#ffffff' }}>Calgary</span>
              <em style={{ color: '#c9a84c', fontStyle: 'italic' }}> Jummah</em>
            </span>
          </Link>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            color: 'rgba(255,255,255,0.25)',
            fontWeight: 300,
            lineHeight: 1.7,
            maxWidth: '240px',
            margin: 0,
          }}>
            Every Jummah session across Calgary, on one page. Updated weekly.
          </p>
        </div>

        {/* Col 2 — Navigation */}
        <div>
          <div style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.25)',
            marginBottom: '16px',
          }}>
            Navigation
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              {
                label: 'Jumma Times',
                action: () => {
                  navigate('/');
                  setTimeout(() => document.getElementById('jumma-section')?.scrollIntoView({ behavior: 'smooth' }), 100);
                },
              },
              { label: 'Daily Prayers', to: '/daily-prayers' },
              { label: 'About', to: '/about' },
            ].map((link) =>
              link.to ? (
                <Link
                  key={link.label}
                  to={link.to}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.4)',
                    textDecoration: 'none',
                    transition: 'color 200ms',
                    width: 'fit-content',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#c9a84c'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  key={link.label}
                  onClick={link.action}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                    padding: 0,
                    textAlign: 'left',
                    transition: 'color 200ms',
                    width: 'fit-content',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#c9a84c'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
                >
                  {link.label}
                </button>
              )
            )}
          </nav>
        </div>

        {/* Col 3 — CTA */}
        <div>
          <div style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.25)',
            marginBottom: '16px',
          }}>
            Stay Updated
          </div>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
            color: 'rgba(255,255,255,0.35)',
            fontWeight: 300,
            lineHeight: 1.6,
            marginBottom: '16px',
          }}>
            Get Jumma times delivered to your inbox every Thursday night.
          </p>
          <button
            onClick={() => {
              navigate('/');
              setTimeout(() => document.getElementById('notification-section')?.scrollIntoView({ behavior: 'smooth' }), 100);
            }}
            style={{
              display: 'inline-block',
              padding: '10px 20px',
              background: 'transparent',
              border: '1px solid #c9a84c',
              color: '#c9a84c',
              fontFamily: 'Inter, sans-serif',
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.5px',
              cursor: 'pointer',
              transition: 'background 150ms, color 150ms',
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
            Get Notifications
          </button>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '0 80px' }} className="footer-divider" />

      {/* Bottom bar */}
      <div
        className="footer-bottom"
        style={{
          padding: '20px 80px',
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: 'rgba(255,255,255,0.2)', fontWeight: 300 }}>
          © {year} Calgary Jummah
        </span>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: 'rgba(255,255,255,0.2)', fontWeight: 300 }}>
          Made with care for the Calgary Muslim community
        </span>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: 'rgba(255,255,255,0.2)', fontWeight: 300 }}>
          Prayer times from{' '}
          <a
            href="https://aladhan.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(201,168,76,0.6)', textDecoration: 'none' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#c9a84c'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(201,168,76,0.6)'; }}
          >
            aladhan.com
          </a>
        </span>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-main {
            grid-template-columns: 1fr !important;
            padding: 40px 20px 24px !important;
          }
          .footer-bottom { padding: 16px 20px !important; flex-direction: column !important; text-align: center !important; }
          .footer-divider { margin: 0 20px !important; }
        }
      `}</style>
    </footer>
  );
}
