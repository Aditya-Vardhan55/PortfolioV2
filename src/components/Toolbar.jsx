export default function Toolbar({
  caption,
  list,
  motionOn,
  tourOn,
  onFit,
  onToggleList,
  onToggleMotion,
  onToggleTour,
  onZoomIn,
  onZoomOut,
}) {
  return (
    <div className="toolbar" role="toolbar" aria-label="Canvas controls">
      <button type="button" data-canvas-only aria-pressed={tourOn} onClick={onToggleTour}>
        {tourOn ? '❚❚ Pause' : '▶ Tour'}
      </button>
      <span className="toolbar-caption" data-canvas-only aria-live="polite">
        {caption}
      </span>
      <button type="button" data-canvas-only aria-label="Zoom out" onClick={onZoomOut}>
        −
      </button>
      <button type="button" data-canvas-only aria-label="Zoom in" onClick={onZoomIn}>
        +
      </button>
      <button type="button" data-canvas-only onClick={onFit}>
        Fit
      </button>
      <button type="button" aria-pressed={list} onClick={onToggleList}>
        {list ? 'Canvas view' : 'List view'}
      </button>
      <button type="button" aria-pressed={motionOn} onClick={onToggleMotion}>
        Motion {motionOn ? 'on' : 'off'}
      </button>
    </div>
  );
}
