import React, { Suspense, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useScroll, useTransform } from 'framer-motion';
import '../assets/design.css';
import './home.css';
import './security-graphic.css';
import HeroSkillCloud from './HeroSkillCloud.jsx';

import { Showcase, PortfolioSearch, ContactForm } from './PortfolioTools.jsx';
import './studio.css';
import Orbit from './Orbit.jsx';
import './edition.css';
const Workspace = React.lazy(() => import('./Workspace.jsx'));
const PortraitAura = React.lazy(() => import('./PortraitAura.jsx'));

const projects = [
  { title: 'Knowledge-sharing platform', label: 'Editorial platform · Multi-role workflows', copy: 'Publishing and peer review in one structured workspace for contributors, editors and reviewers.', image: 'https://ik.imagekit.io/c9crfmeez/Pharminsight.png', href: 'work/knowledge-sharing-platform/', tone: 'sage', graphic: 'publishing' },
  { title: 'NRG LIMS', label: 'Research operations · Lab lifecycle', copy: 'One platform for inventory, procurement, samples, safety and research publications.', image: 'https://ik.imagekit.io/c9crfmeez/LIMS%20Dashboard.png', href: 'work/inventory-management-app/', tone: 'moss', graphic: 'lab' },
  { title: 'Exhibitor Engagement Program', label: 'Event engagement · Progressive web app', copy: 'QR-led booth engagement with quizzes and a live leaderboard for conference teams.', image: 'https://ik.imagekit.io/c9crfmeez/event.png', href: 'work/event-gamification-app/', tone: 'cream', graphic: 'event' },
  { title: 'BRIDGE', label: 'Innovation platform · Industry collaboration', copy: 'A collaboration space for Mumbai Biocluster and industry partners, built for deployment.', image: 'https://ik.imagekit.io/c9crfmeez/Bridge.png', href: 'work/bridge-innovation-platform/', tone: 'forest', graphic: 'bridge' }
];
const roles = [
  ['2024 to present', 'Full Stack Developer and IT Associate', 'Mumbai Biocluster'],
  ['2023 to 2024', 'Frontend Developer Intern', 'Nanomedicine Research Group'],
  ['3 months', 'Frontend Developer Intern', 'Essentia.dev'],
];
const certificates = [
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco', mark: 'CS', href: 'https://www.credly.com/badges/37eb97b7-5b1a-4703-aeb1-9b2ee6483c43/linked_in_profile', group: 'Security' },
  { title: 'JavaScript (Basic)', issuer: 'HackerRank', mark: 'HR', href: 'https://www.hackerrank.com/certificates/51a3d0df22bb', group: 'Development' },
  { title: 'JavaScript (Intermediate)', issuer: 'HackerRank', mark: 'HR', href: 'https://www.hackerrank.com/certificates/28a16cc4ed9e', group: 'Development' },
  { title: 'Artificial Intelligence Virtual Experience Program', issuer: 'Cognizant · Forage', mark: 'CG', href: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Cognizant/5N2ygyhzMWjKQmgCK_Cognizant_RpvsBasvB6QPJFg6p_1687643909570_completion_certificate.pdf', group: 'AI' },
  { title: 'Cybersecurity Basics', issuer: 'IBM · edX', mark: 'IBM', href: 'https://courses.edx.org/certificates/92a74319f3c24eebb7953f2863d6fd01', group: 'Security' },
  { title: 'AI for Everyone: Master the Basics', issuer: 'IBM · edX', mark: 'IBM', href: 'https://courses.edx.org/certificates/6282f1b02b884c19963398c4915d12e2', group: 'AI' },
  { title: 'AWS Cloud Technical Essentials', issuer: 'AWS · edX', mark: 'AWS', href: 'https://courses.edx.org/certificates/a9b58ac67e23482796f9e0f877f2e531', group: 'Cloud' },
  { title: 'Python Basics for Data Science', issuer: 'IBM · edX', mark: 'IBM', href: 'https://courses.edx.org/certificates/38e0af52b88246fbb402edbac77a99db', group: 'Data' },
  { title: 'Software Engineering Virtual Experience Program', issuer: 'Wells Fargo · Forage', mark: 'WF', href: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Wells%20Fargo/9Wvq4L2WCFQDyyPp3_Wells%20Fargo_RpvsBasvB6QPJFg6p_1686239730239_completion_certificate.pdf', group: 'Development' },
  { title: 'Cyber Security Management Virtual Experience Program', issuer: 'ANZ Australia · Forage', mark: 'ANZ', href: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ANZ%20Australia/Hf4QMESoFeQwXPsiH_ANZ%20Australia_RpvsBasvB6QPJFg6p_1686221034913_completion_certificate.pdf', group: 'Security' },
  { title: 'Solutions Architecture Virtual Experience Program', issuer: 'AWS APAC · Forage', mark: 'AWS', href: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/AWS%20APAC/kkE9HyeNcw6rwCRGw_AWS%20APAC_RpvsBasvB6QPJFg6p_1686157593390_completion_certificate.pdf', group: 'Cloud' },
];

const easing = [0.22, 1, 0.36, 1];
const rise = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: easing } } };

function App() {
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReduced(preference.matches);
    preference.addEventListener('change', syncMotion);
    syncMotion();
    return () => preference.removeEventListener('change', syncMotion);
  }, []);
  const [view, setView] = useState('Orbit');
  const [group, setGroup] = useState('All');
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light');
  function toggleTheme() {
    const theme = light ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    setLight(!light);
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
  }
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef(null);
  const hero = useRef(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const portraitRotate = useTransform(scrollYProgress, [0, 1], [0, 5]);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = matchMedia('(min-width: 761px)');
    function closeOnDesktop(event) {
      if (event.matches) setMenuOpen(false);
    }
    function closeOnEscape(event) {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuToggle.current.focus();
    }
    document.documentElement.classList.add('menu-open');
    desktop.addEventListener('change', closeOnDesktop);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.documentElement.classList.remove('menu-open');
      desktop.removeEventListener('change', closeOnDesktop);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <nav className="nav" aria-label="Primary">
      <a className="brand" href="#top" aria-current="page" onClick={() => setMenuOpen(false)}><b className="mono">PC</b><span>Prathamesh Chavan</span></a>
      <button className="burger" ref={menuToggle} type="button" aria-expanded={menuOpen} aria-controls="home-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
        <span className="ic" aria-hidden="true"><i /><i /><i /></span>
      </button>
      <div id="home-menu" className={'navlinks' + (menuOpen ? ' open' : '')}>
        <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
        <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
        <a href="#security" onClick={() => setMenuOpen(false)}>Security</a>
        <a href="writing/">Writing</a>
        <button className="theme-button" onClick={toggleTheme}>{light ? 'Dark' : 'Light'} mode</button>
        <a className="navcta"  href="#contact" onClick={() => setMenuOpen(false)}>Start a project</a>
      </div>
    </nav>
    <main id="main" tabIndex={-1} inert={menuOpen ? "" : undefined}>
    <section className="hero" id="top" ref={hero}><div className="hero-copy"><motion.p variants={rise} initial={reduced ? false : "hidden"} animate="show" className="eyebrow">Full-stack engineer · Mumbai, India</motion.p><motion.h1 variants={rise} initial={reduced ? false : "hidden"} animate="show" transition={{ delay: .08 }}>Production<br />platforms,<br /><em>built to hold up.</em></motion.h1><motion.p variants={rise} initial={reduced ? false : "hidden"} animate="show" transition={{ delay: .16 }} className="lede">I design and ship web software from interface to deployment, with security-minded engineering built in from the start.</motion.p><motion.div variants={rise} initial={reduced ? false : "hidden"} animate="show" transition={{ delay: .24 }} className="hero-actions"><a className="button primary" href="#contact">Start a project</a><a className="textlink" href="#work">Explore selected work</a><a className="textlink" href="mailto:prathameshchavan8652@gmail.com?subject=Resume%20request">Request r&eacute;sum&eacute;</a></motion.div></div><motion.div className="portrait-stage" style={reduced ? undefined : { y: portraitY, rotateZ: portraitRotate }} initial={reduced ? false : { opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .75, delay: .16, ease: easing }}><div className="stage-view">
        {view === 'Orbit' ? <Orbit light={light} reduced={reduced} /> : view === 'Skills' ? <><Suspense fallback={null}>{!reduced && <PortraitAura />}</Suspense><HeroSkillCloud /></> :
          <div className="room"><Suspense fallback={null}>{!reduced && <Workspace />}</Suspense></div>}
      </div>
      <div className="choices switcher" aria-label="Hero display">
        {['Orbit', 'Workspace', 'Skills'].map(option =>
          <button key={option} aria-pressed={view === option} onClick={() => setView(option)}>{option}</button>
        )}
      </div><div className="portrait-glass"><span>BUILD</span><span>SHIP</span><span>SECURE</span></div></motion.div><div className="hero-meta"><span>Available for new work</span><span>Next.js · PostgreSQL · Docker</span></div></section>
    <section className="section work" id="work"><div className="section-head"><p>01 / Selected work</p><motion.h2 className="work-statement" initial="muted" whileInView="readable" viewport={{ once: true, amount: .5 }} aria-label="Work that makes complex operations feel straightforward.">{'Work that makes complex operations feel straightforward.'.split(' ').map((word, index) => <React.Fragment key={word}><motion.span aria-hidden="true" variants={{ muted: { opacity: reduced ? 1 : .32 }, readable: { opacity: 1, transition: { delay: reduced ? 0 : index * .06, duration: reduced ? 0 : .5, ease: easing } } }}>{word}</motion.span>{' '}</React.Fragment>)}</motion.h2><a className="textlink" href="work/">View all projects</a></div><div className="project-grid">{projects.map((project, i) => <motion.a key={project.title} href={project.href} className={`project-card ${project.tone}`} initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .08, duration: .65, ease: easing }} whileHover={reduced ? {} : { y: -6 }}><div className="project-visual"><span aria-hidden="true">{project.title}</span><img onError={event => { event.currentTarget.hidden = true; }} src={project.image} alt={project.title + " preview"} loading="lazy" /></div><div className="project-card-content"><p>{project.label}</p><h3>{project.title}</h3><span>{project.copy}</span><b>View project <i>↗</i></b></div></motion.a>)}</div><Showcase /></section>
    <section className="proof" aria-label="Portfolio highlights">{[['2+', 'Years in production'], ['3', 'Live platforms shipped'], ['45.7%', 'Traffic growth delivered'], ['7', 'Websites managed'], ['5', 'Major projects'], ['1,782', 'Records migrated'], [String(certificates.length), 'Credentials']].map(([number, label], i) => <motion.div key={label} initial={reduced ? false : { opacity: 0, scale: .86 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: .5 }} transition={{ delay: i * .1, duration: .65, ease: easing }} whileHover={reduced ? {} : { y: -5 }}><strong>{number}</strong><span>{label}</span></motion.div>)}</section>
    <PortfolioSearch projects={projects} roles={roles} certificates={certificates} />
    <section className="section experience" id="experience"><div className="section-head"><p>02 / Experience</p><h2>Full-stack work, connected to real-world outcomes.</h2><a className="textlink" href="experience/">Full experience</a></div><div className="timeline">{roles.map(([date, role, company], i) => <motion.article key={company} initial={reduced ? false : { opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .4 }} transition={{ delay: i * .1, duration: .65, ease: easing }} whileHover={reduced ? {} : { x: 8 }}><span>{date}</span><div><h3>{role}</h3><p>{company}</p></div></motion.article>)}</div></section>
    <section className="section credentials" id="credentials"><div className="section-head"><p>03 / Credentials</p><h2>Learning that ships into the work.</h2><span>Verified training across cloud, security, AI and development.</span></div><div className="choices">{['All', ...new Set(certificates.map(item => item.group))].map(category =>
      <button key={category} aria-pressed={group === category} onClick={() => setGroup(category)}>{category}</button>)}</div>
    <div className="credential-grid">{certificates.filter(item => group === 'All' || item.group === group).map((certificate, index) => <motion.a className="credential-card" href={certificate.href} target="_blank" rel="noreferrer" key={certificate.title} initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: Math.min(index, 6) * .05, duration: .65, ease: easing }} whileHover={reduced ? {} : { y: -6 }}><span className="credential-mark">{certificate.mark}</span><div><small>{certificate.group}</small><h3>{certificate.title}</h3><p>{certificate.issuer}</p></div><b aria-label={`Verify ${certificate.title}`}>↗</b></motion.a>)}</div></section>
    <section className="section security" id="security"><div><p>04 / Security-minded delivery</p><h2>Security is part of the build, not a follow-up task.</h2><p className="lede">I am developing practical application-security skills alongside full-stack work—thinking about authentication, access control and safe data handling from the first implementation.</p><a className="button secondary" href="security/">Explore security work</a></div><motion.div className="security-visual" aria-hidden="true" initial={reduced ? false : { opacity: 0, scale: .85, rotate: -5 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .65, ease: easing }}><div className="security-grid" /><svg viewBox="0 0 360 360" role="presentation"><circle className="ring ring-a" cx="180" cy="180" r="132" /><circle className="ring ring-b" cx="180" cy="180" r="92" /><path className="link" d="M65 180H132M228 180H294M180 65V132M180 228V295M100 100l47 47M260 100l-47 47M100 260l47-47M260 260l-47-47" /><path className="shield" d="M180 111l52 20v44c0 38-22 61-52 75-30-14-52-37-52-75v-44l52-20Z" /><path className="lock" d="M164 174v-12a16 16 0 0 1 32 0v12m-37 0h42v35h-42z" /></svg><span className="security-node node-auth">AUTH</span><span className="security-node node-rbac">RBAC</span><span className="security-node node-data">DATA</span><span className="security-node node-deploy">DEPLOY</span><span className="security-status"><i />controls active</span><i className="security-scan" /></motion.div></section>
    <section className="section writing"><div className="section-head"><p>05 / Writing</p><h2>Notes from the work.</h2></div><a className="article" href="writing/endpoint-security-capacity-assessment/"><small>CASE STUDY · 14 NOVEMBER 2026</small><h3>From a Slow Phone to a GRC Risk Assessment: My First Learning Project</h3><span>Read the case study ↗</span></a></section>
    <section className="contact" id="contact"><p>06 / Contact</p><h2>Have a platform<br />to build?</h2><a href="mailto:prathameshchavan8652@gmail.com">prathameshchavan8652@gmail.com</a><span>Tell me what you need to build, improve or secure.</span><ContactForm /></section>
    </main>
    <footer className="home-footer" inert={menuOpen ? "" : undefined}>© 2026 Prathamesh Chavan <span><a href="skills/">Skills</a><a href="writing/">Writing</a><a href="https://www.linkedin.com/in/prathamesh-chavan-developer" rel="noreferrer">LinkedIn</a><a href="https://github.com/Prathamesh-Chavan-7671">GitHub</a></span></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
