import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { FiNavigation, FiX } from 'react-icons/fi';
import mosques from '../data/mosques';

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}

const mosqueIcon = L.divIcon({
  className: '',
  html: `<div style="
    width:22px;height:22px;
    background:#c9a84c;
    border:2px solid #ffffff;
    transform:rotate(45deg);
    box-shadow:0 2px 10px rgba(0,0,0,0.3);
  "></div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
  popupAnchor: [0, -14],
});

const userIcon = L.divIcon({
  className: 'user-location-icon',
  html: `<div class="user-pulse-dot"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

function isSuspended(m) {
  return m.jummaSessions[0]?.khutbahTime === 'SUSPENDED';
}

function isContact(m) {
  return m.jummaSessions[0]?.khutbahTime === 'CONTACT_MOSQUE';
}

const pinMosques = mosques.filter(
  (m) =>
    !isSuspended(m) &&
    m.lat != null &&
    m.lng != null &&
    !m.address.toLowerCase().includes('verify')
);

function FlyToUser({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.flyTo(position, 13, { duration: 1.5 });
  }, [map, position]);
  return null;
}

function MosquePopupContent({ mosque }) {
  const navigate = useNavigate();
  return (
    <div style={{ minWidth: '180px', fontFamily: 'Inter, sans-serif' }}>
      <div style={{
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: '17px',
        fontWeight: 500,
        color: '#0c0c0c',
        marginBottom: '3px',
        lineHeight: 1.3,
      }}>
        {mosque.name}
      </div>
      <div style={{
        fontSize: '10px',
        color: '#c9a84c',
        textTransform: 'uppercase',
        letterSpacing: '1.5px',
        marginBottom: '8px',
        fontFamily: 'Inter, sans-serif',
      }}>
        {mosque.area.replace(' Calgary', '').replace(' (near Calgary)', '')}
      </div>
      <div style={{ fontSize: '12px', color: '#6b6560', marginBottom: '10px', fontFamily: 'Inter, sans-serif' }}>
        {isContact(mosque)
          ? 'Contact mosque for Jummah times'
          : mosque.jummaSessions.map((s, i) => (
              <div key={i}>Session {i + 1}: {s.khutbahTime}</div>
            ))}
      </div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button
          onClick={() => navigate(`/mosque/${mosque.id}`)}
          style={{
            fontSize: '12px',
            color: '#c9a84c',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 500,
            padding: 0,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          View Details →
        </button>
        {mosque.googleMapsUrl && (
          <a
            href={mosque.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: '12px', color: '#a39e98', textDecoration: 'none', fontFamily: 'Inter, sans-serif' }}
          >
            Directions →
          </a>
        )}
      </div>
    </div>
  );
}

export default function MapSection() {
  const navigate = useNavigate();
  const [locating, setLocating] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [nearestMosques, setNearestMosques] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  function showToast(msg) {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3500);
  }

  function getFirstTime(mosque) {
    const s = mosque.jummaSessions[0];
    if (!s || s.khutbahTime === 'CONTACT_MOSQUE') return 'Contact mosque';
    return s.khutbahTime;
  }

  function handleFindNearest() {
    if (!navigator.geolocation) {
      showToast('Geolocation is not supported by your browser');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        const { latitude, longitude } = pos.coords;
        setUserLocation([latitude, longitude]);
        const withDist = pinMosques.map((m) => ({
          mosque: m,
          distKm: haversineKm(latitude, longitude, m.lat, m.lng),
        }));
        withDist.sort((a, b) => a.distKm - b.distKm);
        setNearestMosques(withDist.slice(0, 5));
      },
      () => {
        setLocating(false);
        showToast('Location access denied — please enable location in your browser');
      }
    );
  }

  return (
    <section
      style={{ padding: '96px 80px', background: '#faf8f4', position: 'relative' }}
    >
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="map-toast"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              top: '80px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#0c0c0c',
              color: '#ffffff',
              padding: '12px 24px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              zIndex: 200,
              whiteSpace: 'nowrap',
              boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
            }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '32px',
        }}>
          <div>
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
              Calgary Map
            </div>

            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(32px, 3.5vw, 48px)',
              fontWeight: 300,
              color: '#0c0c0c',
              lineHeight: 1.05,
              marginBottom: '10px',
            }}>
              Find a{' '}
              <em style={{ color: '#c9a84c', fontStyle: 'italic', fontWeight: 200 }}>Mosque</em>
            </h2>

            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: 300,
              color: '#6b6560',
              lineHeight: 1.8,
              margin: 0,
            }}>
              Every mosque in Calgary. Click a pin for Jumma times.
            </p>
          </div>

          <button
            onClick={handleFindNearest}
            disabled={locating}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: '#0c0c0c',
              color: '#ffffff',
              border: 'none',
              padding: '12px 22px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 500,
              cursor: locating ? 'wait' : 'pointer',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              transition: 'background 150ms',
              letterSpacing: '0.3px',
            }}
            onMouseEnter={(e) => { if (!locating) e.currentTarget.style.background = '#2a2a2a'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#0c0c0c'; }}
          >
            <FiNavigation
              size={14}
              style={locating ? { animation: 'mapSpin 1s linear infinite' } : {}}
            />
            {locating ? 'Locating...' : 'Nearest Mosque'}
          </button>
        </div>

        {/* Map */}
        <div style={{
          border: '1px solid #ede8e0',
          overflow: 'hidden',
        }}>
          <MapContainer
            center={[51.0447, -114.0719]}
            zoom={11}
            style={{ height: '500px', width: '100%' }}
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            />

            {pinMosques.map((mosque) => (
              <Marker key={mosque.id} position={[mosque.lat, mosque.lng]} icon={mosqueIcon}>
                <Popup>
                  <MosquePopupContent mosque={mosque} />
                </Popup>
              </Marker>
            ))}

            {userLocation && (
              <Marker position={userLocation} icon={userIcon} />
            )}

            {userLocation && <FlyToUser position={userLocation} />}
          </MapContainer>
        </div>

        {/* Nearest Mosque Panel */}
        <AnimatePresence>
          {nearestMosques && (
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                background: '#ffffff',
                border: '1px solid #ede8e0',
                borderTop: 'none',
                padding: '24px 28px',
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px',
              }}>
                <span style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '24px',
                  fontWeight: 300,
                  color: '#0c0c0c',
                }}>
                  Mosques near you
                </span>
                <button
                  onClick={() => { setNearestMosques(null); setUserLocation(null); }}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#a39e98',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  aria-label="Close"
                >
                  <FiX size={18} />
                </button>
              </div>

              {nearestMosques.map(({ mosque, distKm }, i) => (
                <div
                  key={mosque.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '14px 0',
                    borderBottom: i < nearestMosques.length - 1 ? '1px solid #f5f0e8' : 'none',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ flex: 1, minWidth: '140px' }}>
                    <div style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '19px',
                      fontWeight: 400,
                      color: '#0c0c0c',
                      marginBottom: '3px',
                    }}>
                      {mosque.name}
                    </div>
                    <div style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '12px',
                      color: '#a39e98',
                    }}>
                      Next Jummah: {getFirstTime(mosque)}
                    </div>
                  </div>
                  <span style={{
                    background: '#fdf7e8',
                    color: '#c9a84c',
                    border: '1px solid #ede8e0',
                    padding: '3px 10px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    fontWeight: 500,
                    flexShrink: 0,
                  }}>
                    {distKm.toFixed(1)} km
                  </span>
                  <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                    {mosque.googleMapsUrl && (
                      <a
                        href={mosque.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '12px',
                          color: '#6b6560',
                          border: '1px solid #ede8e0',
                          padding: '5px 12px',
                          textDecoration: 'none',
                          whiteSpace: 'nowrap',
                          transition: 'border-color 150ms',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#c9a84c'; e.currentTarget.style.color = '#c9a84c'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#ede8e0'; e.currentTarget.style.color = '#6b6560'; }}
                      >
                        Directions
                      </a>
                    )}
                    <button
                      onClick={() => navigate(`/mosque/${mosque.id}`)}
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '12px',
                        color: '#c9a84c',
                        border: '1px solid #c9a84c',
                        padding: '5px 12px',
                        background: 'transparent',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        transition: 'background 150ms, color 150ms',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#c9a84c'; e.currentTarget.style.color = '#0c0c0c'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#c9a84c'; }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @keyframes mapSpin {
          from { transform: rotate(0deg) }
          to { transform: rotate(360deg) }
        }
        @keyframes userPulse {
          0% { box-shadow: 0 0 0 0 rgba(59,130,246,0.5) }
          70% { box-shadow: 0 0 0 12px rgba(59,130,246,0) }
          100% { box-shadow: 0 0 0 0 rgba(59,130,246,0) }
        }
        .user-pulse-dot {
          width: 20px;
          height: 20px;
          background: rgba(59,130,246,0.35);
          border: 3px solid #3b82f6;
          border-radius: 50%;
          animation: userPulse 2s infinite;
        }
        @media (max-width: 768px) {
          section[style*="padding: 96px 80px"] { padding: 48px 20px !important; }
        }
      `}</style>
    </section>
  );
}
