import React from 'react';
import Spiral3DSlider from './Spiral3DSlider.tsx';
import { projects } from './projects.js';
import './project-spiral.css';

const skills = [
  ['React', 'Frontend', '#263f63'], ['JavaScript', 'Frontend', '#655b29'], ['TypeScript', 'Frontend', '#285778'],
  ['Next.js', 'Framework', '#242424'], ['HTML & CSS', 'Frontend', '#704435'], ['Tailwind CSS', 'Frontend', '#236b78'],
  ['Node.js', 'Backend', '#285d49'], ['Express', 'Backend', '#373737'], ['PostgreSQL', 'Database', '#315172'],
  ['AWS', 'Cloud', '#754f29'], ['Docker', 'DevOps', '#285a83'], ['Git', 'Workflow', '#713d30'],
  ['GitHub', 'Workflow', '#34343d'], ['Figma', 'Design', '#713d58'],
];
const items = skills.map(([text, eyebrow, color]) => ({ text, eyebrow, color, alt: text }));

export default function ProjectSpiral() {
  return <section className="section project-spiral" aria-labelledby="spiral-title">
    <div className="section-head"><p>Technical orbit</p><h2 id="spiral-title">The tools behind the work.</h2><span>Drag the spiral to explore the technologies I use to design, build and deploy platforms.</span></div>
    <div className="project-spiral-stage">
      <Spiral3DSlider items={items} radius={360} verticalGap={70} cardWidth={255} cardHeight={350} autoRotate={false} autoSpeed={0} smoothing={.16} blur={5} fov={38} cornerRadius={8} background="transparent" />
    </div>
  </section>;
}
