import React from 'react';
import { createRoot } from 'react-dom/client';
import { useReducedMotion } from 'framer-motion';
import '../assets/design.css';
import '../assets/observatory.css';
import { projects } from './projects.js';
import Universe from './Universe.jsx';

function FlightPage() {
  const reduced = useReducedMotion();
  return <>
    <a className="back-to-shelf" href="/#work">&larr; Project bookshelf</a>
    <Universe projects={projects} reduced={reduced} />
  </>;
}
createRoot(document.getElementById('root')).render(<FlightPage />);
