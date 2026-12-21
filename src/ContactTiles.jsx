import React from 'react';
import PlushTile from './PlushTile.tsx';
import './contact-tiles.css';

const links = [
  { name: 'GitHub', handle: '@Prathamesh-Chavan-7671', href: 'https://github.com/Prathamesh-Chavan-7671', icon: 'https://cdn.simpleicons.org/github/ffffff', fur: '#f1f1ed' },
  { name: 'LinkedIn', handle: '/in/prathamesh-chavan-developer', href: 'https://www.linkedin.com/in/prathamesh-chavan-developer', icon: 'https://cdn.simpleicons.org/linkedin/ffffff', fur: '#6da0ed' },
  { name: 'Email', handle: 'prathameshchavan8652@gmail.com', href: 'mailto:prathameshchavan8652@gmail.com', icon: 'https://cdn.simpleicons.org/gmail/ffffff', fur: '#ef8d79' },
];

export default function ContactTiles() {
  return <div className="contact-tiles" aria-label="Contact links">
    {links.map(link => <a className="contact-tile" key={link.name} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
      <div className="contact-tile-art"><PlushTile image={{ src: link.icon, alt: '' }} background="#15161a" furColor={link.fur} artwork={{ fit: 'contain', size: 66 }} radius={18} scale={92} breeze={3} /></div>
      <strong>{link.name}</strong><span>{link.handle}</span>
    </a>)}
  </div>;
}
