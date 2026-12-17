import React, { useState } from 'react';
import Bookshelf from './Bookshelf.tsx';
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

export default function ProjectShelf() {
  const [index, select] = useState(0);
  const book = books[index];
  const step = direction => select(i => (i + direction + books.length) % books.length);
  return <section id="work" className="section library" aria-labelledby="shelf-title">
    <div className="library-top">
      <h2 id="shelf-title">Project bookshelf</h2>
      <a className="textlink" href="/universe/">Fly through the universe &#8599;</a>
    </div>
    <div className="shelf-layout">
      <div className="book-row">
        <Bookshelf books={books} selected={index} onSelect={select} monogram="PC"
          size={795} spineWidth={16} style={{minWidth:0,minHeight:0,cursor:'pointer',touchAction:'pan-y'}}
          advanced={{autoPlay:false,coverTitleSize:10,titleSize:38,floorColor:'#8295b3'}} />
      </div>
      <div className="book-detail">
        <div className="shelf-controls">
          <button aria-label="Previous project" onClick={() => step(-1)}>&larr;</button>
          <span>0{index + 1} / 06</span>
          <button aria-label="Next project" onClick={() => step(1)}>&rarr;</button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <small>{book.subtitle}</small>
          <h3>{book.title}</h3>
          <p>{book.copy}</p>
        </div>
        <div className="library-links">
          {book.href && <a className="textlink" href={book.href}>{index === 5 ? 'Read assessment' : 'View project'} &#8599;</a>}
          <a href="work/">All projects</a>
        </div>
      </div>
    </div>
  </section>;
}
