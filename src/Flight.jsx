import { useEffect, useLayoutEffect, useRef } from 'react';

const directions = {
  ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1],
  ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0]
};

export default function Flight({ children, paused, land, reduced, destination }) {
  const field = useRef(null);
  const ship = useRef(null);
  const position = useRef({ x: .5, y: .5, angle: 0, dock: -1 });
  const onLand = useRef(land);
  onLand.current = land;

  useLayoutEffect(() => {
    if (destination === null || reduced) return;
    const area = field.current;
    const globe = area.querySelectorAll('.planet')[destination];
    const bounds = area.getBoundingClientRect();
    const planet = globe.getBoundingClientRect();
    const dx = bounds.left + bounds.width / 2 - planet.left - planet.width / 2;
    const dy = bounds.top + bounds.height / 2 - planet.top - planet.height / 2;
    const zoom = Math.min(6, Math.min(bounds.width, bounds.height) * .83 / planet.width);
    const approach = area.animate([
      { transform: 'scale(1)' },
      { transform: `scale(${zoom}) translate(${dx}px, ${dy}px)` }
    ], { duration: 980, easing: 'cubic-bezier(.32,0,.14,1)', fill: 'forwards' });
    return () => approach.cancel();
  }, [destination, reduced]);

  useEffect(() => {
    if (paused) return;
    const area = field.current;
    const craft = ship.current;
    const keys = new Set();
    let { x, y, angle, dock } = position.current;
    let target, pointer, frame, lastTime;
    let width, height, planets;
    let visible = false;
    function measure() {
      const bounds = area.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      planets = [...area.querySelectorAll('.planet')].map(node => {
        const box = node.getBoundingClientRect();
        return {
          x: box.left + box.width / 2 - bounds.left,
          y: box.top + box.height / 2 - bounds.top,
          radius: box.width / 2 + 10
        };
      });
      draw();
    }
    function draw() {
      craft.style.transform = `translate3d(${x * width}px,${y * height}px,0) translate(-50%,-50%) rotate(${angle}rad)`;
      if (!reduced) {
        area.style.setProperty('--drift-x', (x - .5) * -24 + 'px');
        area.style.setProperty('--drift-y', (y - .5) * -24 + 'px');
      }
    }
    function stop() {
      keys.clear();
      pointer = target = null;
      lastTime = undefined;
      cancelAnimationFrame(frame);
      frame = 0;
      craft.classList.remove('flying');
    }
    function start() {
      if (!paused && !frame && visible) frame = requestAnimationFrame(fly);
    }
    function fly(time) {
      frame = 0;
      const dt = Math.min((time - (lastTime ?? time - 16)) / 1000, .04);
      lastTime = time;
      let dx = 0, dy = 0;
      for (const key of keys) {
        dx += directions[key][0];
        dy += directions[key][1];
      }
      const destination = target?.index != null ? planets[target.index] : target;
      if (destination) {
        dx = destination.x - x * width;
        dy = destination.y - y * height;
      }
      const distance = Math.hypot(dx, dy);
      if (distance < .5) {
        craft.classList.remove('flying');
        if (!pointer) target = null;
        return;
      }
      const speed = Math.min(560, Math.max(245, width * .4));
      const step = Math.min(speed * dt, destination ? distance : Infinity);
      x = Math.max(18 / width, Math.min(1 - 18 / width, x + dx / distance * step / width));
      y = Math.max(18 / height, Math.min(1 - 18 / height, y + dy / distance * step / height));
      angle = Math.atan2(dy, dx) + Math.PI / 2;
      craft.classList.add('flying');
      draw();
      if (dock !== -1) {
        const port = planets[dock];
        if (Math.hypot(x * width - port.x, y * height - port.y) > port.radius + 12) dock = -1;
      }
      const hit = planets.findIndex((planet, i) =>
        (target?.index == null ? i !== dock : target.index === i) &&
        Math.hypot(x * width - planet.x, y * height - planet.y) <= planet.radius);
      if (hit !== -1) {
        stop();
        dock = hit;
        onLand.current(hit);
        return;
      }
      start();
    }
    function keyboard(event) {
      if (paused || !visible || event.altKey || event.ctrlKey || event.metaKey ||
          event.target.closest('input,textarea,select,[contenteditable],dialog')) return;
      if (event.code === 'Escape') return stop();
      if (!directions[event.code]) return;
      event.preventDefault();
      target = null;
      keys.add(event.code);
      start();
    }
    function release(event) {
      keys.delete(event.code);
      if (!keys.size && !target) stop();
    }
    function steer(event) {
      if (pointer !== event.pointerId) return;
      const box = area.getBoundingClientRect();
      target = {
        x: Math.max(18, Math.min(width - 18, event.clientX - box.left)),
        y: Math.max(18, Math.min(height - 18, event.clientY - box.top))
      };
      start();
    }
    function down(event) {
      if (paused || event.button !== 0 || event.target.closest('button')) return;
      pointer = event.pointerId;
      area.setPointerCapture(pointer);
      steer(event);
    }
    function up(event) {
      if (event.pointerId === pointer) pointer = null;
    }
    function select(event) {
      const button = event.target.closest('[data-destination]');
      if (paused || !button) return;
      if (!visible) area.scrollIntoView({ block: 'center', behavior: reduced ? 'instant' : 'smooth' });
      stop();
      const index = Number(button.dataset.destination);
      if (reduced || event.detail === 0 || index === dock) return onLand.current(index);
      target = { index };
      start();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .5;
      if (!visible) stop();
      else if (target) start();
    }, { threshold: [.5] });
    const resize = new ResizeObserver(measure);
    measure();
    resize.observe(area);
    observer.observe(area);
    const controller = new AbortController();
    const options = { signal: controller.signal };
    window.addEventListener('keydown', keyboard, options);
    window.addEventListener('keyup', release, options);
    window.addEventListener('blur', stop, options);
    area.addEventListener('pointerdown', down, options);
    area.addEventListener('pointermove', steer, options);
    area.addEventListener('pointerup', up, options);
    area.addEventListener('pointercancel', stop, options);
    area.addEventListener('click', select, options);
    return () => {
      position.current = { x, y, angle, dock };
      stop();
      observer.disconnect();
      resize.disconnect();
      controller.abort();
    };
  }, [paused, reduced]);

  return <div className="flight-field" ref={field}>
    {children}
    <div className="ship" ref={ship} aria-hidden="true">
      <i className="engine" /><i className="shuttle" />
    </div>
  </div>;
}
