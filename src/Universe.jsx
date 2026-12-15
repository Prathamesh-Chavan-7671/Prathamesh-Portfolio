import { useLayoutEffect, useRef, useState } from 'react';
import Flight from './Flight.jsx';
import './universe.css';

const stations = [
  { id: 'publishing', name: 'PharmInsights', place: 'Editorial station', color: '#d6a7ff', x: 28, y: 16 },
  { id: 'lab', name: 'NRG LIMS', place: 'Research laboratory', color: '#73eedc', x: 71, y: 14 },
  { id: 'bridge', name: 'BRIDGE', place: 'Innovation hub', color: '#78acff', x: 86, y: 47 },
  { id: 'event', name: 'Event Gamification', place: 'Interactive arena', color: '#ff9770', x: 72, y: 79 },
  { id: 'cards', name: 'Attendee Cards', place: 'Design studio', color: '#ffd783', x: 28, y: 81 },
  { id: 'security', name: 'Cybersecurity', place: 'Security centre', color: '#e998cc', x: 14, y: 47 }
];

export default function Universe({ projects, reduced, menuOpen }) {
  const [indexMode, setIndexMode] = useState(false);
  const [returning, setReturning] = useState(false);
  const [active, setActive] = useState(null);
  const [visited, setVisited] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('visited-stations'));
      return stations.filter(item => Array.isArray(saved) && saved.includes(item.id)).map(item => item.id);
    } catch { return []; }
  });
  const dialog = useRef(null);
  const station = stations[active];
  const project = projects.find(item => item.graphic === station?.id);

  function closeProject() {
    if (indexMode || reduced) dialog.current.close();
    else setReturning(true);
  }

  useLayoutEffect(() => {
    if (!returning) return;
    const timer = setTimeout(() => dialog.current.close(), 900);
    return () => clearTimeout(timer);
  }, [returning]);

  function explore(index) {
    if (returning) return;
    const next = (index + stations.length) % stations.length;
    setActive(next);
    const id = stations[next].id;
    if (!visited.includes(id)) {
      const updated = [...visited, id];
      setVisited(updated);
      try { localStorage.setItem('visited-stations', JSON.stringify(updated)); } catch {}
    }
  }

  useLayoutEffect(() => {
    if (active === null) return;
    const panel = dialog.current;
    if (!panel.open) {
      if (!indexMode) panel.closest('#work').scrollIntoView({ block: 'start', behavior: 'instant' });
      panel.showModal();
    }
    panel.scrollTop = 0;
    panel.querySelector('h2').focus({ preventScroll: true });
  }, [active, indexMode, reduced]);

  const destinations = stations.map((item, i) => (
    <button type="button" key={item.id} data-destination={i}
      className={'station planet-' + item.id + (active === i ? ' selected' : '')}
      style={{
        '--x': item.x + 'cqw', '--y': item.y + 'cqh', '--planet': item.color,
        '--angle': (i - active) * 360 / stations.length + 'deg'
      }}
      onClick={indexMode ? () => explore(i) : undefined} aria-haspopup="dialog">
      <span className="planet" aria-hidden="true" />
      <span>{item.name}{visited.includes(item.id) && <span aria-label=" visited"> ✓</span>}</span>
      {indexMode && <small>{item.place}</small>}
    </button>
  ));

  return <section className={active !== null && !indexMode && !returning ? 'universe exploring' : 'universe'} id="work" aria-label="Engineering universe">
    <div className="universe-bar">
      <span>Engineering universe</span>
      <button onClick={() => setIndexMode(!indexMode)}>{indexMode ? 'Fly spaceship' : 'Project index'}</button>
    </div>
    {indexMode ? <div className="station-list">{destinations}</div> :
      <Flight paused={active !== null || menuOpen} reduced={reduced} land={explore}>
        <div className="star-dust" aria-hidden="true">
          {Array.from({ length: 320 }, (_, i) => <i key={i} style={{
            left: ((i * 137.51) % 100) + '%', top: ((i * i * 1.73) % 100) + '%',
            opacity: .18 + (i % 7) / 12
          }} />)}
        </div>
        {destinations}
      </Flight>}
    <div className="universe-bar legend">
      <span aria-live="polite">{visited.length} / 6 visited</span>
      {!indexMode && <span className="pilot-help">WASD or arrows to fly · Drag to steer · Select a planet to land</span>}
      <a href="work/">View all projects</a>
    </div>
    <dialog className={'station-panel' + (indexMode ? '' : ' landing') + (returning ? ' returning' : '')}
      ref={dialog} onClose={() => { setActive(null); setReturning(false); }}
      onCancel={event => { event.preventDefault(); closeProject(); }}
      aria-labelledby="station-title" onClick={event => {
        if (event.target === dialog.current) closeProject();
      }} onKeyDown={event => {
        if (event.key === 'ArrowLeft') explore(active - 1);
        if (event.key === 'ArrowRight') explore(active + 1);
      }}>
      {station && <div key={station.id} style={{ '--planet': station.color }}>
        <header><span>{station.place}</span><button onClick={closeProject}>Close</button></header>
        <h2 id="station-title" tabIndex={-1}>{station.name}</h2>
        {project && <>
          <img src={project.image} alt={project.title + ' preview'} onError={event => { event.currentTarget.hidden = true; }} />
          <p>{project.copy}</p>
          <a className="button" href={project.href}>View project</a>
        </>}
        {station.id === 'cards' && <>
          <p>I built the Attendee Card Generator to create personalised participation cards for events.</p>
        </>}
        {station.id === 'security' && <>
          <p>I investigated a slow Android phone, documented eight findings and mapped the risks to ISO 27001 controls.</p>
          <a className="button" href="writing/endpoint-security-capacity-assessment/">Read the assessment</a>
          <a href="security/">Explore security work</a>
        </>}
        <footer><button onClick={() => explore(active - 1)}>Previous</button>
          <span>{active + 1} / 6</span><button onClick={() => explore(active + 1)}>Next</button></footer>
      </div>}
    </dialog>
  </section>;
}
