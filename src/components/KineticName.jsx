import { useEffect, useRef } from 'react';
import { profile } from '../data/profile.js';

const ROWS = [profile.firstName, profile.lastName];

export default function KineticName({ reduced, pointerRef }) {
  const letters = useRef(ROWS.map(() => []));

  useEffect(() => {
    const spans = letters.current.flat();

    if (reduced) {
      spans.forEach((span) => {
        if (span) span.style.fontVariationSettings = "'wght' 700, 'wdth' 100";
      });
      return undefined;
    }

    let raf;
    const tick = (now) => {
      spans.forEach((span, index) => {
        if (!span) return;
        let weight = 700;
        let width = 100;
        const pointer = pointerRef.current;

        if (pointer) {
          const rect = span.getBoundingClientRect();
          const distance = Math.hypot(
            pointer.x - (rect.left + rect.width / 2),
            pointer.y - (rect.top + rect.height / 2),
          );
          const pull = Math.exp(-(distance * distance) / (2 * 150 * 150));
          weight = 300 + 500 * pull;
          width = 75 + 25 * pull;
        } else {
          const drift = (Math.sin(now / 900 + index * 0.7) + 1) / 2;
          weight = 420 + 300 * drift;
          width = 82 + 18 * drift;
        }

        span.style.fontVariationSettings = `'wght' ${weight.toFixed(0)}, 'wdth' ${width.toFixed(0)}`;
      });
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, pointerRef]);

  return (
    <h1 className="name" aria-label={profile.name}>
      {ROWS.map((word, row) => (
        <span key={word} className={`name-row${row ? ' alt' : ''}`} aria-hidden="true">
          {[...word].map((character, index) => (
            <span
              key={`${character}-${index}`}
              ref={(element) => {
                letters.current[row][index] = element;
              }}
            >
              {character}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
