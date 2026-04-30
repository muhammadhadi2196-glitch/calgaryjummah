export default function SkeletonLoader({ lines = 5 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '8px 0' }}>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0' }}>
          <div className="skeleton" style={{ width: '60px', height: '12px' }} />
          <div className="skeleton" style={{ width: '50px', height: '14px' }} />
        </div>
      ))}
    </div>
  );
}
