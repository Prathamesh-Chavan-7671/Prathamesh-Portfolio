import { useState } from 'react';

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
