export default function Sticky({ title, note, accent = 'lemon', rotate = 0, offset = 0, draggable = false }) {
  return (
    <div
      className="sticky"
      data-drag={draggable ? '' : undefined}
      style={{
        '--c': `var(--${accent})`,
        transform: `rotate(${rotate}deg)`,
        marginTop: offset ? `${offset}px` : undefined,
      }}
    >
      {title}
      {note ? <small>{note}</small> : null}
    </div>
  );
}
