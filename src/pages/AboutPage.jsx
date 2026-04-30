const steps = [
  {
    num: '01',
    title: 'We track mosque websites',
    body: "Our team monitors the websites and social media pages of every mosque in Calgary, collecting Jumma time information as it's published.",
  },
  {
    num: '02',
    title: 'We update every week',
    body: "Mosque times can shift with the seasons as Dhuhr moves earlier or later. We verify and update every Friday's times at least once a week.",
  },
  {
    num: '03',
    title: 'You find your mosque in seconds',
    body: 'All 20+ mosques, filtered by area, with every Jumma session time — on one page, in one place.',
  },
];

const techStack = [
  { name: 'React 18', note: 'UI library' },
  { name: 'Vite', note: 'Build tool' },
  { name: 'GSAP', note: 'Animations' },
  { name: 'Lenis', note: 'Smooth scroll' },
  { name: 'Leaflet', note: 'Map' },
  { name: 'Fuse.js', note: 'Search' },
  { name: 'Aladhan API', note: 'Prayer times' },
  { name: 'React Router', note: 'Navigation' },
];

export default function AboutPage() {
  return (
    <div style={{ paddingTop: '68px', background: '#faf8f4', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: '#0c0c0c', padding: '80px 80px 64px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04 }}>
          <svg width="100%" height="100%" aria-hidden="true">
            <defs>
              <pattern id="about-pattern" patternUnits="userSpaceOnUse" width="80" height="80">
                <polygon points="40,2 47,16 62,16 50,24 55,39 40,30 25,39 30,24 18,16 33,16"
                  fill="none" stroke="#c9a84c" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#about-pattern)" />
          </svg>
        </div>
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: '#c9a84c',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}>
            <span style={{ display: 'inline-block', width: '24px', height: '1px', background: '#c9a84c' }} />
            About Calgary Jummah
          </div>
          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(36px, 5vw, 56px)',
            fontWeight: 300,
            color: '#ffffff',
            lineHeight: 1.05,
            maxWidth: '700px',
          }}>
            Built for Calgary's{' '}
            <em style={{ color: '#c9a84c', fontStyle: 'italic', fontWeight: 200 }}>Muslim community</em>
          </h1>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '80px 80px', maxWidth: '1200px', margin: '0 auto' }} className="about-body">

        {/* Mission quote */}
        <div style={{ maxWidth: '640px', marginBottom: '72px' }}>
          <p style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', fontStyle: 'italic',
            color: '#0c0c0c', lineHeight: 1.6, marginBottom: '20px',
            borderLeft: '3px solid #c9a84c', paddingLeft: '24px',
          }}>
            "Calgary Jummah was built by a member of Calgary's Muslim community to solve a simple
            problem: finding Jumma times shouldn't be hard."
          </p>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300, color: '#6b6560', lineHeight: 1.8 }}>
            Every Friday, thousands of Muslims in Calgary ask the same question: what time is Jumma
            at my mosque? The answer used to mean checking multiple websites, calling ahead, or just
            showing up early and hoping. Calgary Jummah puts every mosque, every session, and every
            time on one page — updated weekly, completely free.
          </p>
        </div>

        {/* How it works */}
        <div style={{ marginBottom: '72px' }}>
          <div style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: '#c9a84c',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}>
            <span style={{ display: 'inline-block', width: '24px', height: '1px', background: '#c9a84c' }} />
            How it works
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="steps-grid">
            {steps.map((step) => (
              <div
                key={step.num}
                style={{
                  background: '#ffffff',
                  border: '1px solid #ede8e0',
                  borderTop: '3px solid #c9a84c',
                  padding: '28px 24px',
                  transition: 'border-color 200ms',
                }}
              >
                <div style={{
                  fontFamily: 'Cormorant Garamond, serif', fontSize: '52px',
                  fontWeight: 200, color: '#c9a84c', lineHeight: 1, marginBottom: '16px',
                }}>
                  {step.num}
                </div>
                <h3 style={{
                  fontFamily: 'Cormorant Garamond, serif', fontSize: '20px',
                  fontWeight: 400, color: '#0c0c0c', marginBottom: '10px',
                }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: '#6b6560', lineHeight: 1.7 }}>
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Corrections */}
        <div style={{
          background: '#fdf7e8',
          borderLeft: '3px solid #c9a84c',
          padding: '28px 32px',
          marginBottom: '64px',
        }}>
          <h3 style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: '24px',
            fontWeight: 300, color: '#0c0c0c', marginBottom: '8px',
          }}>
            Submit a correction
          </h3>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300, color: '#6b6560', lineHeight: 1.7, marginBottom: '16px' }}>
            If you notice a time is wrong or a mosque is missing, please let us know. We update times
            within 24 hours of a verified report.
          </p>
          <a
            href="mailto:corrections@calgaryjummah.ca"
            style={{
              fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#c9a84c',
              textDecoration: 'none', borderBottom: '1px solid rgba(201,168,76,0.4)',
              transition: 'border-color 150ms',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderBottomColor = '#c9a84c'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderBottomColor = 'rgba(201,168,76,0.4)'; }}
          >
            corrections@calgaryjummah.ca →
          </a>
        </div>

        {/* Tech stack */}
        <div>
          <div style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: '#c9a84c',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}>
            <span style={{ display: 'inline-block', width: '24px', height: '1px', background: '#c9a84c' }} />
            Built with
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {techStack.map((tech) => (
              <div
                key={tech.name}
                style={{
                  background: '#ffffff', border: '1px solid #ede8e0',
                  padding: '10px 18px',
                  display: 'flex', flexDirection: 'column', gap: '2px',
                }}
              >
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#0c0c0c', fontWeight: 500 }}>
                  {tech.name}
                </span>
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#a39e98' }}>
                  {tech.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-body { padding: 48px 20px !important; }
          div[style*="80px 80px 64px"] { padding: 80px 20px 48px !important; }
          .steps-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
