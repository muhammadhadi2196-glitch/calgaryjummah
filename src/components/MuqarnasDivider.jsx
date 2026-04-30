export default function MuqarnasDivider({ flipped = false }) {
  const arches = Array.from({ length: 20 });

  return (
    <div style={{
      width: '100%',
      height: '60px',
      overflow: 'hidden',
      transform: flipped ? 'scaleY(-1)' : 'none',
      lineHeight: 0,
    }}>
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        width="100%"
        height="60"
        xmlns="http://www.w3.org/2000/svg"
      >
        {arches.map((_, i) => {
          const w = 60;
          const x = i * w;
          const cx = x + w / 2;
          return (
            <g key={i}>
              {/* Main arch */}
              <path
                d={`M${x},60 L${x},38 Q${cx},8 ${x + w},38 L${x + w},60 Z`}
                fill="#faf8f4"
                stroke="#c9a84c"
                strokeWidth="0.8"
              />
              {/* Inner smaller arch */}
              <path
                d={`M${x + 8},60 L${x + 8},42 Q${cx},18 ${x + w - 8},42 L${x + w - 8},60 Z`}
                fill="none"
                stroke="#c9a84c"
                strokeWidth="0.5"
                opacity="0.5"
              />
              {/* Top diamond */}
              <polygon
                points={`${cx},10 ${cx + 5},16 ${cx},22 ${cx - 5},16`}
                fill="none"
                stroke="#c9a84c"
                strokeWidth="0.6"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
