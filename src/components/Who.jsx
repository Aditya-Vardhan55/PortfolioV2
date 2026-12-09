import { profile } from '../data/profile.js';

export default function Who({ item }) {
  return (
    <article
      className="item frame who"
      data-item
      data-tour={item.tour}
      style={{
        left: item.left,
        top: item.top,
        width: item.width,
        '--c': 'var(--paper)',
      }}
    >
      <span className="frame-tab">{item.tab}</span>
      <div className="who-grid">
        <img
          className="who-portrait"
          src={profile.portrait}
          alt={`Portrait of ${profile.name}`}
          width="740"
          height="991"
          loading="lazy"
          decoding="async"
        />
        <div className="who-copy">
          {item.lines.map((line, index) => (
            <p key={line} className={index === item.lines.length - 1 ? 'who-open' : undefined}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
