import React, { lazy, Suspense, useState } from 'react';
import './keyboard.css';

const Board = lazy(() => import('./MechKeyboard.tsx'));
const skills = {
  R: ['React', 'react', 'Reusable components and interactive interfaces'],
  J: ['JavaScript', 'javascript', 'Browser interactions and application logic'],
  T: ['TypeScript', 'typescript', 'Typed data models and API contracts'],
  X: ['Next.js', 'nextjs', 'Server rendering and routing for React apps'],
  H: ['HTML', 'html5', 'Semantic structure and accessible forms'],
  C: ['CSS', 'css3', 'Responsive layouts and animations'],
  W: ['Tailwind CSS', 'tailwindcss', 'Utility classes for consistent interfaces'],
  N: ['Node.js', 'nodejs', 'Server-side JavaScript and backend services'],
  E: ['Express', 'express', 'API routes and middleware'],
  P: ['PostgreSQL', 'postgresql', 'Relational data models and SQL queries'],
  A: ['AWS', 'amazonwebservices', 'Cloud hosting and infrastructure'],
  D: ['Docker', 'docker', 'Containerised development and deployment'],
  G: ['Git', 'git', 'Version control and branching'],
  B: ['GitHub', 'github', 'Pull requests and code review'],
};
const letters = Object.keys(skills);

export default function SkillKeyboard({ reduced }) {
  const [active, selectSkill] = useState('R');
  const [preview, previewSkill] = useState(null);
  const [sound, setSound] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [name, logo, description] = skills[preview || active];
  const simple = reduced || fallback;
  const buttons = <div className="skill-keys">{letters.map(letter =>
    <button type="button" key={letter} aria-pressed={letter === active}
      onMouseEnter={() => previewSkill(letter)} onMouseLeave={() => previewSkill(null)}
      onClick={() => selectSkill(letter)}><img width="20" height="20" alt="" src={'assets/skill-logos/' + skills[letter][1] + '.svg'} />{skills[letter][0]}</button>)}</div>;

  return <div className="skill-board" role="group" aria-label="Interactive technology skills">
    <div className="board-controls">
      <span>{simple ? 'Choose a skill' : 'Hover to preview, tap a logo to select'}</span>
      {!simple && <button type="button" aria-pressed={sound} onClick={() => setSound(!sound)}>
        Sound {sound ? 'on' : 'off'}</button>}
    </div>
    {simple ? buttons : <div className="board-model">
      <Suspense fallback={buttons}>
        <Board skills={skills} previewSkill={previewSkill} active={active} selectSkill={selectSkill} unavailable={() => setFallback(true)}
          finish="plastic" caseColor="#374259" keyColor="#293448" modColor="#192336"
          pressColor="#ffbf83" legendColor="#ffffff" modLegendColor="#cdd6ef"
          tilt={17} size={101} stiffness={20} gap={5} shadows sound={sound} followPointer strength={6} />
      </Suspense>
    </div>}
    <div className="skill-output">
      <img src={'assets/skill-logos/' + logo + '.svg'} alt="" width="44" height="44" />
      <div aria-live="polite" aria-atomic="true"><strong>{name}</strong><p>{description}</p></div>
      <select aria-label="Select a technology" value={preview || active} onChange={e => selectSkill(e.target.value)}>
        {letters.map(letter => <option key={letter} value={letter}>{letter} &middot; {skills[letter][0]}</option>)}
      </select>
    </div>
  </div>;
}
