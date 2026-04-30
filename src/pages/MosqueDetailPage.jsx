import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiMapPin, FiNavigation, FiExternalLink, FiGlobe, FiPhone } from 'react-icons/fi';
import mosques from '../data/mosques';
import DailyPrayerWidget from '../components/DailyPrayerWidget';
import usePrayerTimes from '../hooks/usePrayerTimes';

function ordinal(n) {
  return n === 1 ? '1st' : n === 2 ? '2nd' : n === 3 ? '3rd' : `${n}th`;
}

function InfoRow({ label, value }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '10px 0', borderBottom: '1px solid #f5f0e8',
    }}>
      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#a39e98', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
        {label}
      </span>
      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#0c0c0c', fontWeight: 400 }}>
        {value}
      </span>
    </div>
  );
}

function LanguagePill({ lang }) {
  return (
    <span style={{
      display: 'inline-block', padding: '4px 12px',
      background: '#faf8f4', border: '1px solid #ede8e0',
      fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#6b6560',
    }}>
      {lang}
    </span>
  );
}

function isSuspended(mosque) {
  return mosque.jummaSessions[0]?.khutbahTime === 'SUSPENDED';
}

function isContactMosque(session) {
  return session.khutbahTime === 'CONTACT_MOSQUE';
}

export default function MosqueDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const mosque = mosques.find((m) => m.id === id);
  const { hijriDate } = usePrayerTimes(mosque?.lat, mosque?.lng);

  if (!mosque) {
    return (
      <div style={{ padding: '120px 80px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '32px', color: '#0c0c0c', marginBottom: '16px', fontWeight: 300 }}>
          Mosque not found
        </h2>
        <Link to="/" style={{ color: '#c9a84c', fontFamily: 'Inter, sans-serif', fontSize: '14px' }}>
          ← Back to all mosques
        </Link>
      </div>
    );
  }

  const suspended = isSuspended(mosque);
  const nearby = mosques.filter((m) => m.id !== mosque.id && m.area === mosque.area).slice(0, 3);

  return (
    <div>
      {/* Hero band */}
      <div style={{ background: '#0c0c0c', padding: '64px 80px 48px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04 }}>
          <svg width="100%" height="100%" aria-hidden="true">
            <defs>
              <pattern id="detail-pattern" patternUnits="userSpaceOnUse" width="80" height="80">
                <polygon points="40,2 47,16 62,16 50,24 55,39 40,30 25,39 30,24 18,16 33,16"
                  fill="none" stroke="#c9a84c" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#detail-pattern)" />
          </svg>
        </div>
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1, paddingTop: '30px' }}>
          <Link to="/" style={{
            fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#c9a84c',
            display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '28px',
            letterSpacing: '0.5px',
          }}>
            ← All Mosques
          </Link>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap', marginBottom: '12px' }}>
            <h1 style={{
              fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 5vw, 56px)',
              fontWeight: 300,
              color: suspended ? '#6b6560' : '#ffffff', lineHeight: 1.05, flex: 1,
            }}>
              {mosque.name}
            </h1>
            <span style={{
              background: '#c9a84c', color: '#0c0c0c', padding: '4px 12px',
              fontFamily: 'Inter, sans-serif', fontSize: '11px',
              fontWeight: 500, letterSpacing: '0.5px', alignSelf: 'flex-start', marginTop: '12px',
            }}>
              {mosque.area}
            </span>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            fontFamily: 'Inter, sans-serif', fontSize: '13px',
            color: 'rgba(255,255,255,0.4)', marginBottom: '8px',
          }}>
            <FiMapPin size={11} color="rgba(201,168,76,0.6)" />
            {mosque.address}
          </div>
          {hijriDate && (
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: 'rgba(255,255,255,0.25)' }}>
              {hijriDate.day} {hijriDate.month} {hijriDate.year} AH
            </p>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div style={{
        background: '#ffffff', padding: '20px 80px',
        borderBottom: '1px solid #ede8e0',
        display: 'flex', gap: '10px', flexWrap: 'wrap',
      }} className="detail-actions">
        {[
          { label: 'Google Maps', url: mosque.googleMapsUrl, Icon: FiMapPin },
          { label: 'Apple Maps', url: mosque.appleMapsUrl, Icon: FiNavigation },
          { label: 'Mosque Website', url: mosque.website, Icon: FiExternalLink, disabled: !mosque.website },
        ].map(({ label, url, Icon, disabled }) => (
          <a
            key={label}
            href={disabled ? undefined : url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              padding: '9px 18px',
              border: `1px solid ${disabled ? '#ede8e0' : '#c9a84c'}`,
              fontFamily: 'Inter, sans-serif', fontSize: '12px',
              color: disabled ? '#a39e98' : '#c9a84c',
              textDecoration: 'none', transition: 'background 200ms, color 200ms',
              cursor: disabled ? 'not-allowed' : 'pointer',
              pointerEvents: disabled ? 'none' : 'auto',
              letterSpacing: '0.3px',
            }}
            onMouseEnter={(e) => { if (!disabled) { e.currentTarget.style.background = '#c9a84c'; e.currentTarget.style.color = '#0c0c0c'; } }}
            onMouseLeave={(e) => { if (!disabled) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#c9a84c'; } }}
          >
            <Icon size={13} /> {label}
          </a>
        ))}
        {mosque.dailyPrayerTimesUrl && (
          <a
            href={mosque.dailyPrayerTimesUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              padding: '9px 18px',
              border: '1px solid #c9a84c', background: '#c9a84c',
              fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#0c0c0c',
              textDecoration: 'none', transition: 'background 200ms',
              fontWeight: 500,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#b89640'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#c9a84c'; }}
          >
            <FiExternalLink size={13} /> View Live Prayer Times →
          </a>
        )}
      </div>

      {/* Confidence / suspended notice */}
      {(suspended || mosque.confidence !== 'verified') && (
        <div style={{
          padding: '12px 80px',
          background: suspended ? '#fff1f2' : '#fdf7e8',
          borderBottom: `1px solid ${suspended ? '#fecdd3' : '#e8d5a3'}`,
          borderLeft: `3px solid ${suspended ? '#f87171' : '#c9a84c'}`,
        }} className="detail-notice">
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: suspended ? '#9f1239' : '#6b6560', margin: 0 }}>
              {suspended
                ? '⛔ Jummah at this location is currently suspended. Contact AMCIA at 403-590-8200 for updates.'
                : `⚠ Note: Jummah times for this mosque are ${mosque.confidence === 'single-source' ? 'from a single source and may not reflect the current schedule' : 'unverified'}. Please confirm directly with the mosque before attending.`}
            </p>
          </div>
        </div>
      )}

      {/* Main content */}
      <div style={{
        padding: '64px 80px', maxWidth: '1200px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: '60% 1fr', gap: '48px',
        background: '#faf8f4',
      }} className="detail-grid">

        {/* Left column */}
        <div>
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: '28px',
            fontWeight: 300, marginBottom: '24px', color: '#0c0c0c',
          }}>
            Jumma Sessions
          </h2>

          {suspended ? (
            <div style={{
              padding: '24px',
              background: '#fff1f2',
              borderLeft: '3px solid #f87171',
              marginBottom: '48px',
              fontFamily: 'Inter, sans-serif', fontSize: '14px', color: '#9f1239',
            }}>
              Jummah is currently suspended at this location.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '48px' }}>
              {mosque.jummaSessions.map((session) => (
                <div key={session.session} style={{
                  background: '#ffffff',
                  border: '1px solid #ede8e0',
                  borderLeft: '3px solid #c9a84c',
                  padding: '24px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                    <div style={{
                      fontFamily: 'Cormorant Garamond, serif', fontSize: '52px',
                      fontWeight: 200, color: '#c9a84c', lineHeight: 1, minWidth: '60px',
                    }}>
                      {session.session}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontFamily: 'Inter, sans-serif', fontSize: '10px',
                        color: '#a39e98', letterSpacing: '2px', textTransform: 'uppercase',
                        marginBottom: '12px',
                      }}>
                        {ordinal(session.session)} Jumma Session
                      </div>
                      {isContactMosque(session) ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                          <span style={{
                            display: 'inline-block', padding: '6px 14px',
                            background: '#faf8f4', color: '#6b6560',
                            border: '1px solid #ede8e0',
                            fontFamily: 'Inter, sans-serif', fontSize: '13px',
                          }}>
                            Contact mosque for times
                          </span>
                          {mosque.phone && (
                            <a href={`tel:${mosque.phone}`} style={{
                              fontFamily: 'Inter, sans-serif', fontSize: '13px',
                              color: '#c9a84c', display: 'flex', alignItems: 'center', gap: '4px',
                            }}>
                              <FiPhone size={13} /> {mosque.phone}
                            </a>
                          )}
                        </div>
                      ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                          {[
                            { label: 'Khutbah', time: session.khutbahTime },
                            { label: 'Iqamah', time: session.iqamahTime },
                          ].map(({ label, time }) => (
                            <div key={label}>
                              <div style={{
                                fontFamily: 'Inter, sans-serif', fontSize: '10px',
                                color: '#a39e98', letterSpacing: '1.5px', textTransform: 'uppercase',
                                marginBottom: '6px',
                              }}>
                                {label}
                              </div>
                              <div style={{
                                fontFamily: 'Cormorant Garamond, serif', fontSize: '32px',
                                fontWeight: 300, color: '#0c0c0c',
                              }}>
                                {time}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Historic note */}
          {mosque.historicNote && (
            <blockquote style={{
              borderLeft: '3px solid #c9a84c', paddingLeft: '20px',
              fontFamily: 'Cormorant Garamond, serif', fontSize: '18px',
              fontStyle: 'italic', color: '#6b6560', lineHeight: 1.7,
              background: '#fdf7e8', padding: '16px 20px',
              marginBottom: '28px',
            }}>
              {mosque.historicNote}
            </blockquote>
          )}

          {/* About section */}
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: '28px',
            fontWeight: 300, marginBottom: '16px', color: '#0c0c0c',
          }}>
            About this mosque
          </h2>
          <p style={{
            fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300,
            color: '#6b6560', lineHeight: 1.8, marginBottom: '32px',
          }}>
            {mosque.description}
          </p>

          {/* Languages */}
          {mosque.languages.length > 0 && (
            <div style={{ marginBottom: '32px' }}>
              <div style={{
                fontFamily: 'Inter, sans-serif', fontSize: '10px', color: '#a39e98',
                letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '10px',
              }}>
                Languages
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {mosque.languages.map((lang) => <LanguagePill key={lang} lang={lang} />)}
              </div>
            </div>
          )}

          {/* Data Sources */}
          {mosque.sourceUrls?.length > 0 && (
            <div style={{
              background: '#ffffff', border: '1px solid #ede8e0',
              padding: '20px 24px', marginBottom: '16px',
            }}>
              <div style={{
                fontFamily: 'Inter, sans-serif', fontSize: '10px', color: '#a39e98',
                letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px',
              }}>
                Data Sources
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {mosque.sourceUrls.map((url, i) => (
                  <a
                    key={i}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#c9a84c',
                      textDecoration: 'none', wordBreak: 'break-all',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.textDecoration = 'underline'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.textDecoration = 'none'; }}
                  >
                    <FiGlobe size={13} style={{ flexShrink: 0 }} />
                    View source ↗
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right column */}
        <div>
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: '22px',
            fontWeight: 300, marginBottom: '16px', color: '#0c0c0c',
          }}>
            Today's Prayer Times
          </h2>
          <div style={{ marginBottom: '32px' }}>
            <DailyPrayerWidget lat={mosque.lat} lng={mosque.lng} compact />
          </div>

          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: '22px',
            fontWeight: 300, marginBottom: '16px', color: '#0c0c0c',
          }}>
            Mosque Info
          </h2>
          <div style={{
            background: '#ffffff', border: '1px solid #ede8e0',
            padding: '16px 20px', marginBottom: '32px',
          }}>
            <InfoRow label="Capacity" value={mosque.capacity ? `${mosque.capacity.toLocaleString()} worshippers` : '—'} />
            <InfoRow label="Parking" value={mosque.parking === null ? '—' : mosque.parking ? '✓ Available' : '✗ Limited'} />
            <InfoRow label="Sisters' Section" value={mosque.sistersPrayer === null ? '—' : mosque.sistersPrayer ? '✓ Yes' : '✗ No'} />
            <InfoRow label="Wheelchair" value={mosque.wheelchairAccessible === null ? '—' : mosque.wheelchairAccessible ? '✓ Accessible' : '✗ Not confirmed'} />
            <div style={{
              padding: '10px 0', borderBottom: '1px solid #f5f0e8',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#a39e98', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                Phone
              </span>
              {mosque.phone
                ? <a href={`tel:${mosque.phone}`} style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#c9a84c', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <FiPhone size={12} /> {mosque.phone}
                  </a>
                : <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#0c0c0c' }}>—</span>
              }
            </div>
            <InfoRow label="Last Updated" value={mosque.lastUpdated} />
          </div>

          {nearby.length > 0 && (
            <>
              <h2 style={{
                fontFamily: 'Cormorant Garamond, serif', fontSize: '22px',
                fontWeight: 300, marginBottom: '16px', color: '#0c0c0c',
              }}>
                Nearby Mosques
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {nearby.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => navigate(`/mosque/${m.id}`)}
                    style={{
                      background: '#ffffff', border: '1px solid #ede8e0',
                      padding: '12px 16px',
                      cursor: 'pointer', transition: 'border-color 150ms',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#c9a84c'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#ede8e0'; }}
                  >
                    <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '17px', fontWeight: 400, color: '#0c0c0c' }}>
                      {m.shortName}
                    </span>
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#c9a84c' }}>
                      {m.jummaSessions[0]?.khutbahTime === 'CONTACT_MOSQUE' || m.jummaSessions[0]?.khutbahTime === 'SUSPENDED'
                        ? 'Contact mosque'
                        : m.jummaSessions[0]?.iqamahTime}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .detail-grid { grid-template-columns: 1fr !important; padding: 32px 20px !important; }
          .detail-actions { padding: 16px 20px !important; }
          .detail-notice { padding: 12px 20px !important; }
          div[style*="64px 80px 48px"] { padding: 80px 20px 32px !important; }
          h1 { font-size: 32px !important; }
        }
      `}</style>
    </div>
  );
}
