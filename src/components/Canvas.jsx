import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { canvas, profile } from '../data/profile.js';
import ContactBlock from './ContactBlock.jsx';
import Frame from './Frame.jsx';
import KineticName from './KineticName.jsx';
import Minimap from './Minimap.jsx';
import Note from './Note.jsx';
import Sticky from './Sticky.jsx';
import Toolbar from './Toolbar.jsx';
import Who from './Who.jsx';

const WORLD = canvas.world;
const PAD = 260;
const MIN_ZOOM = 0.3;
const MAX_ZOOM = 1.4;

function readMotion() {
  try {
    const stored = window.localStorage.getItem('aditya-motion');
    if (stored === 'off') return false;
    if (stored === 'on') return true;
  } catch {
    /* storage can be blocked; fall through to the system preference */
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function Canvas() {
  const stageRef = useRef(null);
  const worldRef = useRef(null);
  const camRef = useRef({ x: 24, y: 40, s: 0.8 });
  const animRef = useRef(null);
  const dragRef = useRef(null);
  const panRef = useRef(null);
  const pointerRef = useRef(null);
  const tourIndex = useRef(0);
  const stopCount = useRef(0);

  const [list, setList] = useState(() => window.innerWidth < 800);
  const [motionOn, setMotionOn] = useState(readMotion);
  const [prefersReduce, setPrefersReduce] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [tourOn, setTourOn] = useState(false);
  const [caption, setCaption] = useState('');

  const reduced = !motionOn || prefersReduce;

  const apply = useCallback(() => {
    const world = worldRef.current;
    const stage = stageRef.current;
    if (!world || !stage) return;
    const { x, y, s } = camRef.current;
    world.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    stage.style.backgroundPosition = `${x}px ${y}px`;
    stage.style.backgroundSize = `${28 * s}px ${28 * s}px`;
  }, []);

  const start = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const s = Math.max(0.45, Math.min(1, stage.clientWidth / 1700));
    camRef.current = { x: 24, y: 40, s };
    apply();
  }, [apply]);

  const viewOf = useCallback((element, padding = PAD) => {
    const stage = stageRef.current;
    if (!stage) return { x: 0, y: 0, s: 1 };
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const itemWidth = element.offsetWidth;
    const itemHeight = element.offsetHeight;
    const centreX = element.offsetLeft + itemWidth / 2;
    const centreY = element.offsetTop + itemHeight / 2;
    const s = Math.min(
      1.15,
      width / (itemWidth + padding),
      height / (itemHeight + padding),
    );
    return { x: width / 2 - centreX * s, y: height / 2 - centreY * s, s };
  }, []);

  const fly = useCallback(
    (x, y, s, ms = 1100) => {
      if (reduced || list) {
        camRef.current = { x, y, s };
        apply();
        return;
      }
      animRef.current = { from: { ...camRef.current }, to: { x, y, s }, start: performance.now(), ms };
    },
    [reduced, list, apply],
  );

  const stopTour = useCallback(() => {
    setTourOn(false);
  }, []);

  const go = useCallback(
    (index) => {
      const stops = worldRef.current?.querySelectorAll('[data-tour]');
      if (!stops || !stops.length) return;
      const next = ((index % stops.length) + stops.length) % stops.length;
      tourIndex.current = next;
      const element = stops[next];
      const view = viewOf(element);
      fly(view.x, view.y, view.s, 1300);
      setCaption(`${next + 1}/${stops.length} ${element.dataset.tour}`);
    },
    [viewOf, fly],
  );

  const zoomAt = useCallback(
    (factor, px, py) => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const x = (px ?? rect.left + rect.width / 2) - rect.left;
      const y = (py ?? rect.top + rect.height / 2) - rect.top;
      const current = camRef.current;
      const next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, current.s * factor));
      const k = next / current.s;
      camRef.current = { x: x - (x - current.x) * k, y: y - (y - current.y) * k, s: next };
      apply();
    },
    [apply],
  );

  const toggleTour = () => {
    if (tourOn) {
      stopTour();
      return;
    }
    setTourOn(true);
    go(tourIndex.current);
  };

  const fit = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stopTour();
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const s = Math.min(width / WORLD.width, height / WORLD.height) * 0.96;
    fly((width - WORLD.width * s) / 2, (height - WORLD.height * s) / 2, s, 900);
  };

  const hire = (event) => {
    if (list) return;
    event.preventDefault();
    stopTour();
    const cta = worldRef.current?.querySelector('#cta');
    if (!cta) return;
    const view = viewOf(cta, 200);
    fly(view.x, view.y, view.s, 1200);
  };

  const onPointerDown = (event) => {
    if (list) return;
    if (event.target.closest('.toolbar, .minimap')) return;

    stopTour();
    animRef.current = null;

    if (event.target.closest('button, a, input, textarea, select')) return;

    const stage = stageRef.current;
    const item = event.target.closest('[data-drag]');

    if (item) {
      dragRef.current = {
        element: item,
        x: event.clientX,
        y: event.clientY,
        left: item.offsetLeft,
        top: item.offsetTop,
      };
      worldRef.current
        ?.querySelectorAll('.is-up')
        .forEach((node) => node.classList.remove('is-up'));
      item.classList.add('is-up');
    } else {
      panRef.current = {
        x: event.clientX,
        y: event.clientY,
        cx: camRef.current.x,
        cy: camRef.current.y,
      };
      stage?.classList.add('is-pan');
    }

    try {
      stage?.setPointerCapture?.(event.pointerId);
    } catch {
      /* the pointer may already be gone; panning still works without capture */
    }
  };

  const onPointerMove = (event) => {
    pointerRef.current = { x: event.clientX, y: event.clientY };

    const dragging = dragRef.current;
    if (dragging) {
      dragging.element.style.left = `${dragging.left + (event.clientX - dragging.x) / camRef.current.s}px`;
      dragging.element.style.top = `${dragging.top + (event.clientY - dragging.y) / camRef.current.s}px`;
      return;
    }

    const panning = panRef.current;
    if (panning) {
      camRef.current = {
        ...camRef.current,
        x: panning.cx + event.clientX - panning.x,
        y: panning.cy + event.clientY - panning.y,
      };
      apply();
    }
  };

  const endPointer = (event) => {
    dragRef.current = null;
    panRef.current = null;
    const stage = stageRef.current;
    stage?.classList.remove('is-pan');
    try {
      if (stage?.hasPointerCapture?.(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    } catch {
      /* capture already released */
    }
  };

  const onKeyDown = (event) => {
    if (list || event.target !== stageRef.current) return;
    const shift = {
      ArrowLeft: [80, 0],
      ArrowRight: [-80, 0],
      ArrowUp: [0, 80],
      ArrowDown: [0, -80],
    }[event.key];
    if (!shift) return;

    event.preventDefault();
    stopTour();
    animRef.current = null;
    camRef.current = {
      ...camRef.current,
      x: camRef.current.x + shift[0],
      y: camRef.current.y + shift[1],
    };
    apply();
  };

  /* camera tween, applied outside React state */
  useEffect(() => {
    let raf;
    const tick = (now) => {
      const active = animRef.current;
      if (active) {
        const u = Math.min(1, (now - active.start) / active.ms);
        const eased = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        const { from, to } = active;
        camRef.current = {
          x: from.x + (to.x - from.x) * eased,
          y: from.y + (to.y - from.y) * eased,
          s: from.s + (to.s - from.s) * eased,
        };
        apply();
        if (u >= 1) animRef.current = null;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [apply]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const onWheel = (event) => {
      if (list) return;
      event.preventDefault();
      stopTour();
      animRef.current = null;

      if (event.ctrlKey) {
        zoomAt(event.deltaY < 0 ? 1.1 : 0.9, event.clientX, event.clientY);
        return;
      }

      camRef.current = {
        ...camRef.current,
        x: camRef.current.x - event.deltaX,
        y: camRef.current.y - event.deltaY,
      };
      apply();
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [list, apply, stopTour, zoomAt]);

  useEffect(() => {
    const onResize = () => {
      if (!list) apply();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [list, apply]);

  useEffect(() => {
    document.body.classList.toggle('list', list);
    return () => document.body.classList.remove('list');
  }, [list]);

  useEffect(() => {
    if (list) {
      stopTour();
      animRef.current = null;
      return;
    }
    start();
  }, [list, start, stopTour]);

  useLayoutEffect(() => {
    const stops = worldRef.current?.querySelectorAll('[data-tour]');
    stopCount.current = stops ? stops.length : 0;
    setCaption(`Frames: ${stopCount.current}`);
  }, []);

  useEffect(() => {
    if (!tourOn) {
      setCaption(`Frames: ${stopCount.current}`);
      return undefined;
    }
    const id = window.setInterval(() => go(tourIndex.current + 1), 4300);
    return () => window.clearInterval(id);
  }, [tourOn, go]);

  useEffect(() => {
    try {
      window.localStorage.setItem('aditya-motion', motionOn ? 'on' : 'off');
    } catch {
      /* storage can be blocked */
    }
  }, [motionOn]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setPrefersReduce(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <header className="top">
        <span className="top-brand">{profile.name}</span>
        <span className="pill">{profile.availability}</span>
        <a className="top-hire" href="#cta" onClick={hire}>
          Hire me
        </a>
      </header>

      <main
        className="stage"
        ref={stageRef}
        tabIndex={0}
        aria-label="Portfolio canvas. Drag to pan, or use the arrow keys."
        onKeyDown={onKeyDown}
        onPointerCancel={endPointer}
        onPointerDown={onPointerDown}
        onPointerLeave={() => {
          pointerRef.current = null;
        }}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
      >
        <div className="world" ref={worldRef}>
          <section
            className="item hero"
            data-item
            data-tour={canvas.hero.tour}
            style={{
              left: canvas.hero.left,
              top: canvas.hero.top,
              width: canvas.hero.width,
            }}
          >
            <KineticName reduced={reduced} pointerRef={pointerRef} />
            <p className="hero-line">{canvas.hero.line}</p>
            <div className="tags">
              {canvas.hero.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </section>

          <Who item={canvas.who} />

          {canvas.frames.map((frame) => (
            <Frame key={frame.id} item={frame} reduced={reduced} />
          ))}

          <section
            className="item build"
            data-item
            data-tour={canvas.build.tour}
            style={{
              left: canvas.build.left,
              top: canvas.build.top,
              width: canvas.build.width,
            }}
          >
            {canvas.build.stickies.map((sticky) => (
              <Sticky key={sticky.title} {...sticky} draggable />
            ))}
          </section>

          <ContactBlock item={canvas.cta} />

          {canvas.notes.map((note) => (
            <Note key={note.id} note={note} />
          ))}
        </div>

        <Minimap stageRef={stageRef} worldRef={worldRef} camRef={camRef} hidden={list} />

        <Toolbar
          caption={caption}
          list={list}
          motionOn={motionOn}
          tourOn={tourOn}
          onFit={fit}
          onToggleList={() => setList((value) => !value)}
          onToggleMotion={() => setMotionOn((value) => !value)}
          onToggleTour={toggleTour}
          onZoomIn={() => {
            stopTour();
            zoomAt(1.2);
          }}
          onZoomOut={() => {
            stopTour();
            zoomAt(1 / 1.2);
          }}
        />
      </main>
    </>
  );
}
