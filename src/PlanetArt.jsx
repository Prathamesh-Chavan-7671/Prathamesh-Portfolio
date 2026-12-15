import { useLayoutEffect, useRef } from 'react';

const motifs = {
  publishing: <>
    <path d="M7 42 24 10 61 3 94 32 70 53 43 27 24 10M7 42 43 27 61 3M43 27 94 32" />
    {[[7,42],[24,10],[61,3],[94,32],[70,53],[43,27]].map(([x,y]) =>
      <circle key={x} cx={x} cy={y} r="3" fill="currentColor" />)}
  </>,
  lab: <>
    <path d="M57 16 72 7 87 16V33L72 42 57 33ZM87 16 100 8M72 42V57L86 65" />
    {[[57,16],[72,7],[87,16],[87,33],[72,42],[57,33],[100,8],[86,65]].map(([x,y]) =>
      <circle key={x} cx={x} cy={y} r="4" fill="#082e38" />)}
  </>,
  bridge: <>
    <ellipse cx="50" cy="50" rx="63" ry="21" strokeDasharray="3 4" />
    {[-12,112].map(x => <g key={x} transform={'translate('+x+' 50)'} fill="#112a5d">
      <path d="M-11-4H11V4H-11Z" /><rect x="-3" y="-6" width="6" height="12" fill="currentColor" />
    </g>)}
  </>,
  event: <>
    <circle cx="50" cy="50" r="48" strokeDasharray="18 7 3 8" />
    <circle cx="50" cy="50" r="56" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 21" />
  </>,
  cards: <>
    <ellipse cx="50" cy="50" rx="65" ry="16" />
    <ellipse cx="50" cy="50" rx="59" ry="11" opacity=".65" />
    <path d="m93 51 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="currentColor" />
  </>,
  security: <>
    <path d="M50 0Q68 13 92 15V44Q92 78 50 101Q8 78 8 44V15Q32 13 50 0Z" fill="currentColor" fillOpacity=".1" />
    <path d="M50 8 85 21V45Q85 73 50 93Q15 73 15 45V21Z" strokeDasharray="5 5" />
  </>
};

export function PlanetArt({ id }) {
  return <svg className="planet-art" viewBox="0 0 100 100" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinejoin="round">{motifs[id]}</svg>;
}

export function ProjectLink({ dialog, color, reduced }) {
  const line = useRef(null);
  useLayoutEffect(() => {
    const panel = dialog.current;
    const field = panel.closest('#work').querySelector('.flight-field');
    const globe = field.querySelector('.selected .planet');
    let frame;
    const until = performance.now() + (reduced ? 0 : 950);
    function draw() {
      const card = panel.getBoundingClientRect();
      const world = globe.getBoundingClientRect();
      const vertical = card.top > world.bottom;
      const x = vertical ? card.left + card.width / 2 : card.right;
      const y = vertical ? card.top : card.top + card.height / 2;
      const dx = world.left + world.width / 2 - x;
      const dy = world.top + world.height / 2 - y;
      const length = Math.max(0, Math.hypot(dx, dy) - world.width * .44);
      line.current.style.width = length + 'px';
      line.current.style.transform = 'translate('+x+'px,'+y+'px) rotate('+Math.atan2(dy,dx)+'rad)';
    }
    function track() {
      draw();
      if (performance.now() < until) frame = requestAnimationFrame(track);
    }
    track();
    const observer = new ResizeObserver(draw);
    observer.observe(panel);
    observer.observe(field);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [dialog, reduced]);
  return <span ref={line} className="project-link" style={{ color }} aria-hidden="true" />;
}
