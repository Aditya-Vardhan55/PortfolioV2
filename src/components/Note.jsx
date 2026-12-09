export default function Note({ note }) {
  return (
    <div
      className="note"
      aria-hidden="true"
      style={{
        left: note.left,
        top: note.top,
        transform: `rotate(${note.rotate}deg)`,
        '--c': `var(--${note.accent})`,
      }}
    >
      {note.text}
      {note.arrow ? (
        <svg viewBox="0 0 90 60">
          <path
            d="M80 52C50 54 18 40 10 8M10 8l-2 16M10 8l15 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : null}
    </div>
  );
}
