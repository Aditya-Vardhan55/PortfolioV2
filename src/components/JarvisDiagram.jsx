import { useEffect, useRef } from 'react';

const OUT_Y = [12, 62, 112, 162];
const OUT_LABELS = ['Chat', 'Search', 'Apps', 'Images'];
const OUT_COLORS = ['#3de0b0', '#b9a6ff', '#ff8fc8', '#ff4d36'];
const INK = '#111114';

export default function JarvisDiagram({ reduced }) {
  const dot = useRef(null);
  const boxes = useRef([]);

  useEffect(() => {
    const circle = dot.current;
    const rects = boxes.current;
    if (!circle) return undefined;

    const place = (index, progress) => {
      const targetY = OUT_Y[index] + 18;
      let x;
      let y;

      if (progress < 0.34) {
        x = 58 + (260 - 58) * (progress / 0.34);
        y = 105;
      } else if (progress < 0.62) {
        const step = (progress - 0.34) / 0.28;
        x = 260 + 80 * step;
        y = 105 + (targetY - 105) * step;
      } else {
        x = 340;
        y = targetY;
      }

      circle.setAttribute('cx', x);
      circle.setAttribute('cy', y);
      rects.forEach((rect, i) => {
        if (rect) rect.setAttribute('fill', i === index && progress >= 0.62 ? OUT_COLORS[i] : '#ffffff');
      });
    };

    if (reduced) {
      place(0, 1);
      return undefined;
    }

    let raf;
    const tick = (now) => {
      const cycle = 3600;
      const index = Math.floor(now / cycle) % OUT_Y.length;
      place(index, (now % cycle) / cycle);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <svg
      className="diagram"
      viewBox="0 0 460 210"
      role="img"
      aria-label="Diagram: a request goes to an intent model, which routes it to chat, search, apps or images"
    >
      {OUT_Y.map((y) => (
        <path
          key={`wire-${y}`}
          d={`M260 105L340 ${y + 18}`}
          stroke={INK}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
      <path d="M106 105H180" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />

      <rect x="10" y="85" width="96" height="40" rx="10" fill="#ffe14d" stroke={INK} strokeWidth="3" />
      <text x="58" y="110" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="13">
        request
      </text>

      <rect x="180" y="68" width="80" height="74" rx="12" fill="#2b3cff" stroke={INK} strokeWidth="3" />
      <text x="220" y="110" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="13" fill="#ffffff">
        intent
      </text>

      {OUT_Y.map((y, index) => (
        <g key={`out-${y}`}>
          <rect
            ref={(element) => {
              boxes.current[index] = element;
            }}
            x="340"
            y={y}
            width="110"
            height="36"
            rx="10"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="3"
          />
          <text x="395" y={y + 23} textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="13">
            {OUT_LABELS[index]}
          </text>
        </g>
      ))}

      <circle ref={dot} r="9" fill="#ff4d36" stroke={INK} strokeWidth="3" cx="58" cy="105" />
    </svg>
  );
}
