import ChatLoop from './ChatLoop.jsx';
import ForecastChart from './ForecastChart.jsx';
import JarvisDiagram from './JarvisDiagram.jsx';
import QuestionSticky from './QuestionSticky.jsx';
import Sticky from './Sticky.jsx';

const visuals = {
  jarvis: JarvisDiagram,
  forecast: ForecastChart,
  question: QuestionSticky,
  chat: ChatLoop,
};

export default function Frame({ item, reduced }) {
  const Visual = item.visual ? visuals[item.visual] : null;

  return (
    <article
      className="item frame"
      data-item
      data-drag={item.draggable ? '' : undefined}
      data-tour={item.tour}
      style={{
        left: item.left,
        top: item.top,
        width: item.width,
        '--c': `var(--${item.accent})`,
      }}
    >
      <span className="frame-tab">{item.tab}</span>

      {item.stack ? (
        <div className="frame-stack">
          {item.stack.map((sticky) => (
            <Sticky key={sticky.title} {...sticky} />
          ))}
        </div>
      ) : null}

      {Visual ? <Visual reduced={reduced} /> : null}

      {item.title ? <h3 className="frame-title">{item.title}</h3> : null}
      {item.text ? <p className="frame-text">{item.text}</p> : null}

      {item.tags ? (
        <div className="tags">
          {item.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      ) : null}

      {item.image ? (
        <img
          className="frame-shot"
          src={item.image}
          alt={`${item.title} screenshot`}
          loading="lazy"
          decoding="async"
        />
      ) : item.link ? (
        <a className="frame-link" href={item.link} target="_blank" rel="noreferrer">
          {item.linkLabel}
          <span aria-hidden="true">↗</span>
        </a>
      ) : item.placeholder ? (
        <div className="frame-slot">{item.placeholder}</div>
      ) : null}
    </article>
  );
}
