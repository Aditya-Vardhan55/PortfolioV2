import { useEffect, useRef } from 'react';
import { canvas } from '../data/profile.js';

const COLORS = ['#ffe14d', '#3de0b0', '#ff8fc8', '#b9a6ff', '#ff4d36', '#2b3cff'];
const WIDTH = 150;
const WORLD_WIDTH = canvas.world.width;
const ITEM_COUNT = canvas.frames.length + 4;

export default function Minimap({ stageRef, worldRef, camRef, hidden }) {
  const dots = useRef([]);
  const viewport = useRef(null);

  useEffect(() => {
    if (hidden) return undefined;

    let raf;
    const tick = () => {
      const world = worldRef.current;
      const stage = stageRef.current;

      if (world && stage) {
        const scale = WIDTH / WORLD_WIDTH;
        const cam = camRef.current;

        world.querySelectorAll('[data-item]').forEach((element, index) => {
          const dot = dots.current[index];
          if (!dot) return;
          dot.style.left = `${element.offsetLeft * scale}px`;
          dot.style.top = `${element.offsetTop * scale}px`;
          dot.style.width = `${Math.max(4, element.offsetWidth * scale)}px`;
          dot.style.height = `${Math.max(3, element.offsetHeight * scale)}px`;
        });

        if (viewport.current) {
          viewport.current.style.left = `${(-cam.x / cam.s) * scale}px`;
          viewport.current.style.top = `${(-cam.y / cam.s) * scale}px`;
          viewport.current.style.width = `${(stage.clientWidth / cam.s) * scale}px`;
          viewport.current.style.height = `${(stage.clientHeight / cam.s) * scale}px`;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hidden, stageRef, worldRef, camRef]);

  return (
    <div className="minimap" aria-hidden="true">
      {Array.from({ length: ITEM_COUNT }).map((_, index) => (
        <i
          key={index}
          style={{ '--c': COLORS[index % COLORS.length] }}
          ref={(element) => {
            dots.current[index] = element;
          }}
        />
      ))}
      <u ref={viewport} />
    </div>
  );
}
