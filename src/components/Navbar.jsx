import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';

const NAV_LINKS = [
  { to: '/#jumma-section', label: 'Jumma Times', scroll: true },
  { to: '/daily-prayers', label: 'Daily Prayers' },
  { to: '/#mosque-map', label: 'Map', scroll: true },
  { to: '/about', label: 'About' },
];

function MosqueIcon() {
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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const linksRef = useRef([]);

  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 80); }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen && linksRef.current.length) {
      gsap.fromTo(
        linksRef.current.filter(Boolean),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'expo.out', delay: 0.1 }
      );
    }
  }, [mobileOpen]);

  function handleScrollLink(e, link) {
    if (!link.scroll) return;
    e.preventDefault();
    const hash = link.to.split('#')[1];
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 400);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const isActive = (link) => {
    if (link.scroll) return false;
    return location.pathname === link.to;
  };

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '72px',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          padding: '0 48px',
          background: scrolled ? 'rgba(250,248,244,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,168,76,0.2)' : '1px solid transparent',
          transition: 'all 0.5s cubic-bezier(0.16,1,0.3,1)',
        }}
        className="navbar"
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            marginRight: 'auto',
          }}
        >
          <MosqueIcon />
          <span style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '22px',
            fontWeight: 500,
            letterSpacing: '0.01em',
          }}>
            <span style={{ color: '#0c0c0c' }}>Calgary</span>
            <em style={{ color: '#c9a84c', fontStyle: 'italic' }}> Jummah</em>
          </span>
        </Link>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }} className="nav-links">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={(e) => handleScrollLink(e, link)}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                fontWeight: 400,
                letterSpacing: '0.02em',
                color: isActive(link) ? '#c9a84c' : '#6b6560',
                textDecoration: 'none',
                position: 'relative',
                transition: 'color 0.2s',
                padding: '4px 0',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#c9a84c'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = isActive(link) ? '#c9a84c' : '#6b6560'; }}
            >
              {link.label}
              {isActive(link) && (
                <span style={{
                  position: 'absolute',
                  bottom: '-2px',
                  left: 0,
                  width: '20px',
                  height: '1px',
                  background: '#c9a84c',
                }} />
              )}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link
          to="/#notify"
          onClick={(e) => { handleScrollLink(e, { to: '/#notify', scroll: true }); }}
          className="btn-gold"
          style={{ marginLeft: '36px', textDecoration: 'none' }}
        >
          <span>Get Notifications</span>
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            flexDirection: 'column',
            gap: '5px',
            padding: '4px',
            marginLeft: '16px',
          }}
          className="hamburger"
        >
          <span style={{
            display: 'block',
            width: '22px',
            height: '1.5px',
            background: '#0c0c0c',
            transition: 'all 0.3s',
            transform: mobileOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
          }} />
          <span style={{
            display: 'block',
            width: '22px',
            height: '1.5px',
            background: '#0c0c0c',
            transition: 'all 0.3s',
            opacity: mobileOpen ? 0 : 1,
          }} />
          <span style={{
            display: 'block',
            width: '22px',
            height: '1.5px',
            background: '#0c0c0c',
            transition: 'all 0.3s',
            transform: mobileOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
          }} />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: '#0c0c0c',
              zIndex: 99,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
              padding: '80px 40px',
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.label}
                to={link.to}
                ref={(el) => { linksRef.current[i] = el; }}
                onClick={(e) => { handleScrollLink(e, link); setMobileOpen(false); }}
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '48px',
                  fontWeight: 300,
                  color: '#ffffff',
                  textDecoration: 'none',
                  marginBottom: '16px',
                  opacity: 0,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#c9a84c'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#ffffff'; }}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .nav-links { display: none !important; }
          .btn-gold { display: none !important; }
          .hamburger { display: flex !important; }
          .navbar { padding: 0 24px !important; }
        }
      `}</style>
    </>
  );
}
