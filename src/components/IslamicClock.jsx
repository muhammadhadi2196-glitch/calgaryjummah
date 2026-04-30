import { useState, useEffect } from 'react';

export default function IslamicClock({ size = 260 }) {
  const [time, setTime] = useState(() => {
    const now = new Date();
    return { h: now.getHours() % 12, m: now.getMinutes(), s: now.getSeconds() };
  });

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime({ h: now.getHours() % 12, m: now.getMinutes(), s: now.getSeconds() });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const hourDeg   = (time.h * 30) + (time.m * 0.5) + (time.s * (0.5 / 60));
  const minuteDeg = (time.m * 6) + (time.s * 0.1);
  const secondDeg = time.s * 6;

  // ViewBox is 200×200; center at (100,100), outer radius 90
  const cx = 100, cy = 100, R = 90;

  const hourMarks = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * 2 * Math.PI - Math.PI / 2;
    const r = R - 7;
    const mx = cx + Math.cos(angle) * r;
    const my = cy + Math.sin(angle) * r;
    const ds = i % 3 === 0 ? 4.5 : 2.8;
    return { mx, my, ds, rotDeg: i * 30, large: i % 3 === 0 };
  });

  return (
    <div style={{ width: size, height: size, flexShrink: 0 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer ring */}
        <circle cx={cx} cy={cy} r={R} stroke="#c9a84c" strokeWidth="1" />

        {/* Inner ring */}
        <circle cx={cx} cy={cy} r={R - 12} stroke="rgba(201,168,76,0.2)" strokeWidth="0.5" />

        {/* Subtle cross guides */}
        <line x1={cx - R + 20} y1={cy} x2={cx + R - 20} y2={cy} stroke="rgba(201,168,76,0.06)" strokeWidth="1" />
        <line x1={cx} y1={cy - R + 20} x2={cx} y2={cy + R - 20} stroke="rgba(201,168,76,0.06)" strokeWidth="1" />

        {/* Diamond hour marks */}
        {hourMarks.map(({ mx, my, ds, rotDeg, large }, i) => (
          <polygon
            key={i}
            points={`0,${-ds} ${ds * 0.6},0 0,${ds} ${-ds * 0.6},0`}
            fill={large ? '#c9a84c' : 'rgba(201,168,76,0.5)'}
            transform={`translate(${mx}, ${my}) rotate(${rotDeg})`}
          />
        ))}

        {/* Hour hand — pivots at (cx, cy) */}
        <g transform={`rotate(${hourDeg}, ${cx}, ${cy})`}>
          <line
            x1={cx} y1={cy + 8}
            x2={cx} y2={cy - R * 0.5}
            stroke="#c9a84c"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </g>

        {/* Minute hand — pivots at (cx, cy) */}
        <g transform={`rotate(${minuteDeg}, ${cx}, ${cy})`}>
          <line
            x1={cx} y1={cy + 10}
            x2={cx} y2={cy - R * 0.72}
            stroke="#c9a84c"
            strokeWidth="1.2"
            strokeLinecap="square"
          />
        </g>

        {/* Second hand — pivots at (cx, cy) */}
        <g transform={`rotate(${secondDeg}, ${cx}, ${cy})`}>
          <line
            x1={cx} y1={cy + 16}
            x2={cx} y2={cy - R * 0.82}
            stroke="rgba(201,168,76,0.5)"
            strokeWidth="0.7"
            strokeLinecap="square"
          />
        </g>

        {/* Center dot */}
        <circle cx={cx} cy={cy} r="3.5" fill="#c9a84c" />
      </svg>
    </div>
  );
}
