import React, { useLayoutEffect, useRef, useState } from 'react';
import Bookshelf, { CoverArt } from './Bookshelf.tsx';
import { projects } from './projects.js';
import './shelf.css';

const entries = [
  [projects[0], 'PharmInsights', 'Publishing', '#69579b'],
  [projects[1], 'NRG LIMS', 'Laboratory operations', '#176863'],
  [projects[3], 'BRIDGE', 'Industry collaboration', '#345488'],
  [projects[2], 'Event Gamification', 'Event engagement', '#b44a36'],
  [{ copy: 'I built the Attendee Card Generator to create personalised participation cards for events.' },
    'Attendee Cards', 'Design tools', '#a36823'],
  [{ copy: 'I investigated a slow Android phone, documented eight findings and mapped the risks to ISO 27001 controls.',
    href: 'writing/endpoint-security-capacity-assessment/' }, 'Cybersecurity', 'Risk assessment', '#693751'],
];
const books = entries.map(([project, title, subtitle, color], index) => ({
  ...project, title, subtitle, label: 'VOL. 0' + (index + 1), spineColor: color, coverColor: color,
  textColor: '#fff8ec',
}));

function Reader({ index, source, dismiss }) {
  const book = books[index];
  const dialog = useRef(null);
  const motion = useRef([]);
  const closing = useRef(false);
  const [expanded, setExpanded] = useState(false);

  useLayoutEffect(() => {
    const panel = dialog.current;
    panel.showModal();
    const page = panel.querySelector('.book-page');
    const cover = panel.querySelector('.binding');
    const start = source.getBoundingClientRect();
    const end = page.getBoundingClientRect();
    const x = start.left + start.width / 2 - end.left - end.width / 2;
    const y = start.top + start.height / 2 - end.top - end.height / 2;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timing = { duration: reduced ? 0 : 980, fill: 'both' };
    const ease = 'cubic-bezier(.22,.76,.24,1)';
    const origin = 'translate(' + x + 'px,' + y + 'px) scale(' +
      Math.min(1, start.width / end.width) + ',' + Math.min(1, start.height / end.height) + ')';
    motion.current = [
      panel.querySelector('.spread').animate([
        { transform: origin, easing: ease },
        { transform: 'translateX(var(--shift)) scale(.94)', offset: .48, easing: ease },
        { transform: 'none' }
      ], timing),
      cover.animate([
        { transform: 'rotateY(0deg)' },
        { transform: 'rotateY(0deg)', offset: .29, easing: 'cubic-bezier(.42,0,.18,1)' },
        { transform: 'rotateY(-180deg)' }
      ], timing),
      panel.querySelector('.reader-shade').animate([
        { opacity: 0 }, { opacity: 1, offset: .45 }, { opacity: 1 }
      ], timing)
    ];
    return () => {
      motion.current.forEach(animation => animation.cancel());
      panel.close();
      source.focus({ preventScroll: true });
    };
  }, [source]);

  function close() {
    if (closing.current) return;
    closing.current = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return dismiss();
    for (const animation of motion.current) animation.reverse();
    motion.current[0].finished.then(dismiss, () => {});
  }

  return <dialog className="reader" ref={dialog} aria-labelledby="volume-title"
    onCancel={event => { event.preventDefault(); close(); }}
    onClick={event => { if (event.target === dialog.current) close(); }}
    style={{ '--cloth': book.coverColor }}>
    <div className="reader-shade" onClick={close} />
    <div className="spread">
      <article className="book-page">
        <header><span>{book.label}</span><button type="button" onClick={close}>Close &#215;</button></header>
        <div className="page-copy">
          <small>{book.subtitle}</small>
          <h3 id="volume-title">{book.title}</h3>
          <p>{book.copy}</p>
          {expanded && <p>The generator turns an attendee&rsquo;s details into an individual digital card for the event, so organisers can personalise each card without editing the design by hand.</p>}
          {book.href ? <a href={book.href}>Read more &#8599;</a> :
            <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              {expanded ? 'Show less' : 'Read more'}
            </button>}
        </div>
      </article>
      <div className="binding" aria-hidden="true">
        <div className="outer-cover"><CoverArt variant={index} /><small>{book.label}</small>{book.title}</div>
        <div className="inner-cover"><CoverArt variant={index} /><span>Prathamesh Chavan</span></div>
      </div>
    </div>
  </dialog>;
}

export default function ProjectShelf() {
  const [index, select] = useState(0);
  const [reader, setReader] = useState(null);
  function open(i, source) {
    select(i);
    setReader({ index: i, source });
  }
  return <section id="work" className="section library" aria-labelledby="shelf-title">
    <div className="library-top">
      <h2 id="shelf-title">Project bookshelf</h2>
      <a className="textlink" href="/universe/">Fly through the universe &#8599;</a>
    </div>
    <div className="book-row">
      <Bookshelf books={books} selected={index} onSelect={select} onOpen={open} monogram="PC"
        size={795} spineWidth={16} style={{minWidth:0,minHeight:0,touchAction:'pan-y'}}
        advanced={{autoPlay:false,coverTitleSize:10,titleSize:38,floorColor:'#8295b3'}} />
    </div>
    <div className="library-links">
      <span>Choose a book to open it</span>
      <a className="textlink" href="work/">All projects &#8599;</a>
    </div>
    {reader && <Reader {...reader} dismiss={() => setReader(null)} />}
  </section>;
}
