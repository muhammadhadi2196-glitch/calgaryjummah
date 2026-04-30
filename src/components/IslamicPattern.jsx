let _id = 0;
function uid() { return `ip${++_id}`; }

export default function IslamicPattern({ color = '#c9a84c', opacity = 0.04, animate = true }) {
  const id = uid();
  const s = 120;
  const h = s / 2;

  return (
    <svg
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: '-20%',
        width: '140%',
        height: '140%',
        pointerEvents: 'none',
      }}
    >
      <defs>
        <pattern id={id} x="0" y="0" width={s} height={s} patternUnits="userSpaceOnUse">
          {/* Two overlapping squares = 8-point star skeleton */}
          <rect x={s*0.22} y={s*0.22} width={s*0.56} height={s*0.56}
            fill="none" stroke={color} strokeWidth="0.7" />
          <rect x={s*0.22} y={s*0.22} width={s*0.56} height={s*0.56}
            fill="none" stroke={color} strokeWidth="0.7"
            transform={`rotate(45 ${h} ${h})`} />
          {/* Outer frame */}
          <rect x={s*0.08} y={s*0.08} width={s*0.84} height={s*0.84}
            fill="none" stroke={color} strokeWidth="0.4" />
          {/* Corner connectors */}
          <line x1="0" y1="0" x2={s*0.22} y2={s*0.22} stroke={color} strokeWidth="0.4"/>
          <line x1={s} y1="0" x2={s*0.78} y2={s*0.22} stroke={color} strokeWidth="0.4"/>
          <line x1={s} y1={s} x2={s*0.78} y2={s*0.78} stroke={color} strokeWidth="0.4"/>
          <line x1="0" y1={s} x2={s*0.22} y2={s*0.78} stroke={color} strokeWidth="0.4"/>
          {/* Center dot */}
          <circle cx={h} cy={h} r="1.5" fill={color} />
          {/* Cross lines */}
          <line x1={h} y1={s*0.08} x2={h} y2={s*0.22} stroke={color} strokeWidth="0.4"/>
          <line x1={h} y1={s*0.78} x2={h} y2={s*0.92} stroke={color} strokeWidth="0.4"/>
          <line x1={s*0.08} y1={h} x2={s*0.22} y2={h} stroke={color} strokeWidth="0.4"/>
          <line x1={s*0.78} y1={h} x2={s*0.92} y2={h} stroke={color} strokeWidth="0.4"/>
        </pattern>
      </defs>
      <g
        className={animate ? 'pattern-rotate' : ''}
        style={{ transformOrigin: '70% 70%' }}
      >
        <rect width="100%" height="100%" fill={`url(#${id})`} opacity={opacity} />
      </g>
    </svg>
  );
}
