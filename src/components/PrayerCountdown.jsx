import useCountdown from '../hooks/useCountdown';

export default function PrayerCountdown({ nextPrayer }) {
  const { hours, minutes, seconds } = useCountdown(nextPrayer?.time);

  if (!nextPrayer) return null;

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div style={{ paddingTop: '12px', borderTop: '0.5px solid #f2ece0', marginTop: '4px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span style={{ fontSize: '10px', fontFamily: 'Inter', letterSpacing: '1px', textTransform: 'uppercase', color: '#a09070' }}>Next:</span>
        <span style={{ fontSize: '11px', fontFamily: 'Inter', color: '#b8962e', fontWeight: 500 }}>
          {nextPrayer.name}
        </span>
        <span style={{ fontSize: '12px', fontFamily: 'Inter', color: '#b8962e', fontWeight: 400, marginLeft: 'auto' }}>
          {pad(hours)}:{pad(minutes)}:{pad(seconds)}
        </span>
      </div>
    </div>
  );
}
