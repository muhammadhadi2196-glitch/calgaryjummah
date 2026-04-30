import { useNavigate } from 'react-router-dom';
import { FiMapPin } from 'react-icons/fi';

function ordinal(n) { return n === 1 ? '1st' : n === 2 ? '2nd' : n === 3 ? '3rd' : `${n}th`; }

const CONFIDENCE = {
  verified:        { bg: '#f0fdf4', color: '#166534', border: '#bbf7d0', label: 'Verified ✓' },
  'single-source': { bg: '#fffbeb', color: '#92400e', border: '#fcd34d', label: 'Single Source' },
  unverified:      { bg: '#fff1f2', color: '#9f1239', border: '#fecdd3', label: 'Unconfirmed' },
};

function Badge({ confidence }) {
  const s = CONFIDENCE[confidence] || CONFIDENCE.unverified;
  return (
    <span style={{
      display: 'inline-block',
      padding: '3px 10px',
      background: s.bg, color: s.color,
      border: `1px solid ${s.border}`,
      fontFamily: 'Inter, sans-serif',
      fontSize: '10px', fontWeight: 500,
      letterSpacing: '0.2px',
      borderRadius: 0,
      whiteSpace: 'nowrap',
    }}>
      {s.label}
    </span>
  );
}

const isSuspended = (m) => m.jummaSessions[0]?.khutbahTime === 'SUSPENDED';
const isContact = (m) => m.jummaSessions[0]?.khutbahTime === 'CONTACT_MOSQUE';
const isSatellite = (m) => m.name.toLowerCase().includes('satellite');

export default function MosqueCard({ mosque, highlighted }) {
  const navigate = useNavigate();
  const suspended = isSuspended(mosque);
  const contactOnly = isContact(mosque);
  const satellite = isSatellite(mosque);

  return (
    <div
      className="card"
      id={`mosque-card-${mosque.id}`}
      onClick={() => navigate(`/mosque/${mosque.id}`)}
      style={{
        cursor: 'pointer',
        overflow: 'hidden',
        opacity: suspended ? 0.5 : 1,
        outline: highlighted ? '2px solid #c9a84c' : 'none',
        outlineOffset: '2px',
      }}
    >
      {/* Suspended banner */}
      {suspended && (
        <div style={{
          background: '#fff1f2',
          borderBottom: '1px solid #fecdd3',
          padding: '8px 24px',
          fontFamily: 'Inter, sans-serif',
          fontSize: '11px', fontWeight: 600, color: '#9f1239',
          letterSpacing: '0.5px',
        }}>
          Jummah Suspended — contact mosque for updates
        </div>
      )}

      {/* Header */}
      <div style={{ padding: '20px 24px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'flex-start' }}>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
              <span style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '22px', fontWeight: 500,
                color: suspended ? '#a39e98' : '#0c0c0c',
                lineHeight: 1.2,
              }}>
                {mosque.name}
              </span>
              {satellite && (
                <span style={{
                  padding: '2px 8px',
                  background: '#f0fdfa', color: '#0f766e',
                  border: '1px solid #99f6e4',
                  fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 500,
                  borderRadius: 0, flexShrink: 0,
                }}>
                  Satellite
                </span>
              )}
            </div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '10px', fontWeight: 500,
              letterSpacing: '2px', textTransform: 'uppercase',
              color: '#c9a84c', marginBottom: '4px',
            }}>
              {mosque.area}
            </div>
          </div>
          <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '5px' }}>
            <Badge confidence={mosque.confidence} />
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', color: '#a39e98' }}>
              {mosque.lastUpdated}
            </div>
          </div>
        </div>

        {/* Address */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#a39e98',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          marginTop: '2px',
        }}>
          <FiMapPin size={10} color="#c9a84c" style={{ flexShrink: 0 }} />
          {mosque.address}
        </div>

        {mosque.parking === false && (
          <div style={{
            display: 'inline-block', marginTop: '6px',
            padding: '2px 8px', borderRadius: 0,
            background: '#fffbeb', border: '1px solid #fcd34d',
            fontFamily: 'Inter, sans-serif', fontSize: '10px', color: '#92400e',
          }}>
            ⚠ Limited parking
          </div>
        )}
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: '#f5f0e8', margin: '16px 24px' }} />

      {/* Sessions */}
      {!suspended && (
        <div style={{ padding: '0 24px 16px' }}>
          {contactOnly ? (
            <div style={{
              fontFamily: 'Inter, sans-serif', fontSize: '13px',
              fontStyle: 'italic', color: '#a39e98', padding: '8px 0',
            }}>
              Contact mosque for times
              {mosque.phone && (
                <a
                  href={`tel:${mosque.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  style={{ color: '#c9a84c', marginLeft: '10px', fontStyle: 'normal' }}
                >
                  {mosque.phone}
                </a>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0' }}>
              {mosque.jummaSessions.map((session, idx) => (
                <div
                  key={session.session}
                  style={{
                    flex: 1,
                    paddingRight: idx < mosque.jummaSessions.length - 1 ? '20px' : 0,
                    marginRight: idx < mosque.jummaSessions.length - 1 ? '20px' : 0,
                    borderRight: idx < mosque.jummaSessions.length - 1 ? '1px solid #f5f0e8' : 'none',
                  }}
                >
                  <div style={{
                    fontFamily: 'Inter, sans-serif', fontSize: '9px',
                    fontWeight: 500, letterSpacing: '1.5px',
                    textTransform: 'uppercase', color: '#a39e98', marginBottom: '4px',
                  }}>
                    {ordinal(session.session)} Jumma
                  </div>
                  <div style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: 'clamp(28px, 4vw, 36px)',
                    fontWeight: 300, color: '#0c0c0c', lineHeight: 1.0, marginBottom: '4px',
                  }}>
                    {session.iqamahTime}
                  </div>
                  <div style={{
                    fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#c9a84c',
                  }}>
                    Khutbah {session.khutbahTime}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div style={{
        padding: '10px 24px',
        background: '#fafaf8',
        borderTop: '1px solid #f5f0e8',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        gap: '8px', flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <span style={{
            width: '5px', height: '5px', borderRadius: '50%',
            background: suspended ? '#a39e98' : '#c9a84c',
            display: 'inline-block', flexShrink: 0,
          }} />
          <span style={{
            fontFamily: 'Inter, sans-serif', fontSize: '10px',
            color: suspended ? '#a39e98' : '#a39e98',
          }}>
            {suspended
              ? 'Suspended'
              : mosque.confidence === 'verified'
                ? 'Verified · Updated weekly'
                : 'Unverified — confirm with mosque'}
          </span>
          {mosque.website && !suspended && (
            <a
              href={mosque.website}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{
                fontFamily: 'Inter, sans-serif', fontSize: '11px',
                color: '#c9a84c', borderBottom: '0.5px solid #c9a84c',
              }}
            >
              Website →
            </a>
          )}
        </div>
        <span style={{
          fontFamily: 'Inter, sans-serif', fontSize: '12px',
          color: '#c9a84c', fontWeight: 500,
        }}>
          View details →
        </span>
      </div>
    </div>
  );
}
