const HISTORY = 24;
const FORECAST = 8;

const value = (i) => 110 - i * 1.7 + Math.sin(i * 0.8) * 20 + Math.sin(i * 2.3) * 7;
const xAt = (i) => 12 + (i * 436) / (HISTORY + FORECAST - 1);

function buildPaths() {
  let history = '';
  for (let i = 0; i < HISTORY; i += 1) {
    history += `${i ? 'L' : 'M'}${xAt(i)} ${value(i)}`;
  }

  let forecast = '';
  const upper = [];
  const lower = [];
  for (let i = HISTORY - 1; i < HISTORY + FORECAST; i += 1) {
    const step = i - HISTORY + 1;
    const y = value(i);
    forecast += `${step ? 'L' : 'M'}${xAt(i)} ${y}`;
    upper.push(`${xAt(i)},${y - step * 3}`);
    lower.unshift(`${xAt(i)},${y + step * 3}`);
  }

  return { history, forecast, band: upper.concat(lower).join(' '), divider: xAt(HISTORY - 1) };
}

const paths = buildPaths();

export default function ForecastChart() {
  return (
    <svg
      className="diagram"
      viewBox="0 0 460 170"
      role="img"
      aria-label="Illustrative demand chart with a forecast. Sample data only."
    >
      <polygon points={paths.band} fill="#ff4d36" opacity="0.2" />
      <path d={paths.history} fill="none" stroke="#111114" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d={paths.forecast}
        fill="none"
        stroke="#ff4d36"
        strokeWidth="3.5"
        strokeDasharray="8 6"
        strokeLinecap="round"
      />
      <line x1={paths.divider} x2={paths.divider} y1="0" y2="170" stroke="#aaaaaa" strokeWidth="2" />
    </svg>
  );
}
