import { useState } from 'react';

const stages = ['Submission', 'Peer review', 'Revision', 'Copy editing', 'Approval', 'Publication'];
const owners = ['Author', 'Reviewer', 'Author', 'Copy editor', 'Editor', 'Publisher'];
const tools = ['PharmInsights', 'NRG LIMS', 'Event gamification', 'BRIDGE', 'Attendee cards', 'SEO'];
const inventory = ['Gloves', 'Sample tubes', 'Pipette tips'];
const paths = {
  Researcher: ['Browse challenges', 'Submit innovation', 'Review submission'],
  Partner: ['Identify a challenge', 'Connect with researchers', 'Explore collaboration']
};

export function Showcase() {
  const [selected, select] = useState(0);
  const [stage, setStage] = useState(0);
  const [stock, setStock] = useState([50, 24, 100]);
  const [score, setScore] = useState(0);
  const [role, setRole] = useState('Researcher');
  const [name, setName] = useState('');
  const [october, setOctober] = useState(false);
  const visits = october ? [['October 2024', 1232], ['October 2026', 4843]] : [['Full year 2025', 30955], ['Jan–Oct 2026', 36335]];
  return <section className="demo" aria-label="Interactive project examples">
    <h3>Explore the projects</h3>
    <div className="choices">{tools.map((title, i) => <button key={title} aria-pressed={selected === i} onClick={() => select(i)}>{title}</button>)}</div>
    <div className="demo-body">
      {selected === 0 && <>
        <p>Editorial workflow simulation</p>
        <input aria-label="Editorial stage" type="range" min="0" max="5" value={stage} onChange={event => setStage(Number(event.target.value))} />
        <h3>{stage + 1}. {stages[stage]} · {owners[stage]}</h3>
        <p>Next.js → Role permissions → Prisma → PostgreSQL</p>
      </>}
      {selected === 1 && <>
        <p>Sample inventory · Select an item to record one unit used.</p>
        <div className="choices">{inventory.map((item, i) => <button key={item} disabled={!stock[i]} onClick={() => setStock(stock.map((count, j) => j === i ? count - 1 : count))}>{item} · {stock[i]}</button>)}
          <button onClick={() => setStock([50, 24, 100])}>Reset inventory</button></div>
        <p>Next.js → Prisma → PostgreSQL · Redis and BullMQ for background jobs</p>
      </>}
      {selected === 2 && <>
        <p>Sample leaderboard · Each booth visit earns 10 points.</p>
        <ol>{[['You', score], ['Alex', 25], ['Sam', 15]].sort((a,b) => b[1] - a[1]).map(([player, points]) => <li key={player}>{player} · {points}</li>)}</ol>
        <button onClick={() => setScore(score + 10)}>Visit a booth</button> <button onClick={() => setScore(0)}>Reset</button>
      </>}
      {selected === 3 && <>
        <div className="choices">{Object.keys(paths).map(value => <button key={value} aria-pressed={role === value} onClick={() => setRole(value)}>{value}</button>)}</div>
        <h3>{paths[role].join(' → ')}</h3>
      </>}
      {selected === 4 && <>
        <label>Preview an attendee card <input value={name} maxLength={50} placeholder="Your name" onChange={event => setName(event.target.value)} /></label>
        <div className="pass"><small>Event participant</small><h3>{name.trim() || 'Your name'}</h3></div>
      </>}
      {selected === 5 && <>
        <p>Biologics Workshop · Unique visitors</p>
        {visits.map(([period, total]) => <div key={period}>{period} · {total.toLocaleString('en-US')}<meter min="0" max={visits[1][1]} value={total} /></div>)}
        <button onClick={() => setOctober(!october)}>{october ? 'Show reporting periods' : 'Compare October traffic'}</button>{' '}
        <a href="writing/biologics-workshop-seo-growth/">Read the analysis</a>
      </>}
    </div>
  </section>;
}

export function PortfolioSearch({ projects, roles, certificates }) {
  const [query, setQuery] = useState('');
  const records = [
    ...projects.map(item => [item.title, item.copy, item.href]),
    ...roles.map(([date, role, company]) => [company, role + ', ' + date, 'experience/']),
    ...certificates.map(item => [item.title, item.issuer, item.href]),
    ['Cloud and backend', 'AWS EC2, S3, Docker, PostgreSQL, Prisma, REST APIs and Node.js', 'skills/'],
    ['Frontend skills', 'React, Next.js, TypeScript, Figma and JavaScript', 'skills/'],
    ['Application security', 'Access control, authentication and GRC risk assessment', 'security/'],
    ['Attendee Card Generator', 'Personalised event participation cards', '#work']
  ];
  const terms = query.toLowerCase().split(/[^a-z0-9]+/).filter(word => word.length > 1 && !['what','has','he','does','his','the','show','me','about','experience','with','is'].includes(word));
  const matches = records.filter(([title, detail]) => terms.every(term => (title + ' ' + detail).toLowerCase().includes(term)));
  return <details className="finder"><summary>Search skills, projects and credentials</summary>
    <input aria-label="Search portfolio" type="search" placeholder="Try AWS, React or security" value={query} onChange={event => setQuery(event.target.value)} />
    {query.trim() && (matches.length ? matches.map(([title, detail, href]) => <a key={title} href={href}><strong>{title}</strong> — {detail}</a>) : <p>No matches. Try a skill or project name.</p>)}
  </details>;
}

export function ContactForm() {
  function draft(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = data.get('message') + '\n\n' + data.get('email');
    location.href = 'mailto:prathameshchavan8652@gmail.com?subject=Project%20enquiry&body=' + encodeURIComponent(body);
  }
  return <form className="enquiry" onSubmit={draft}>
    <label>Your email<input name="email" type="email" autoComplete="email" required /></label>
    <label>Project details<textarea name="message" rows="3" maxLength={1200} required /></label>
    <button>Open draft in email app</button>
  </form>;
}
