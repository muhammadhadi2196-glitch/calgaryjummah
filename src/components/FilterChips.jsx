import { areas } from '../data/mosques';

export default function FilterChips({ active, onChange }) {
  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {areas.map((area) => (
        <button
          key={area}
          onClick={() => onChange(area)}
          className={`filter-chip ${active === area ? 'filter-chip-active' : 'filter-chip-inactive'}`}
        >
          {area}
        </button>
      ))}
    </div>
  );
}
