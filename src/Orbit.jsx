import { useEffect, useRef } from 'react';

export default function Orbit({ reduced, light }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let frame, size, visible = false, previous = 0;
    let target = 0, turn = 0;
    const tau = Math.PI * 2;
    const samples = Array.from({ length: 181 }, (_, i) => {
      const angle = tau * i / 180;
      return [Math.cos(angle), Math.sin(angle), Math.cos(3 * angle), Math.sin(3 * angle)];
    });

    function paint(time) {
      if (!size) return;
      const contours = size < 440 ? 80 : 126;
      const phase = reduced ? 0 : time * .00028;
      turn += (target - turn) * .06;
      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.translate(size / 2, size / 2);
      ctx.rotate(-.5 + turn + .16 * Math.sin(phase));
      ctx.scale(size, size);
      ctx.lineWidth = .00125;
      const gradient = ctx.createLinearGradient(-.36, -.33, .32, .37);
      gradient.addColorStop(0, light ? '#5828ae' : '#8a69ff');
      gradient.addColorStop(.36, light ? '#983885' : '#e0adff');
      gradient.addColorStop(.68, light ? '#b83422' : '#ff764e');
      gradient.addColorStop(1, light ? '#782b16' : '#ffe3b6');
      ctx.strokeStyle = gradient;
      for (let i = 0; i < contours; i++) {
        const t = i / (contours - 1);
        const twist = t * 4.3 + phase;
        const a = Math.cos(twist), b = Math.sin(twist);
        ctx.globalAlpha = .42 + .46 * Math.sin(t * Math.PI);
        ctx.beginPath();
        for (const [x, y, u, v] of samples) {
          const radius = .15 + .242 * t + .073 * (u * a + v * b);
          ctx.lineTo(x * radius + .055 * a, y * radius * (.87 + .11 * b) + .047 * b);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();
    }
    function tick(time) {
      if (time - previous >= 32) {
        paint(time);
        previous = time;
      }
      if (visible && !reduced) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && !reduced) frame = requestAnimationFrame(tick);
    });
    const resize = new ResizeObserver(() => {
      size = canvas.clientWidth;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = canvas.height = Math.round(size * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint(performance.now());
    });
    function move(event) {
      target = (event.offsetX / size - .5) * .75;
    }
    canvas.addEventListener('pointermove', move);
    observer.observe(canvas);
    resize.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener('pointermove', move);
      observer.disconnect();
      resize.disconnect();
    };
  }, [light, reduced]);
  return <canvas className="orbit" ref={ref} aria-hidden="true" />;
}
