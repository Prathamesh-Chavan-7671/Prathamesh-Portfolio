import React from 'react';
import Spiral3DSlider from './Spiral3DSlider.tsx';
import { projects } from './projects.js';
import './project-spiral.css';

const items = projects.map(project => ({
  image: project.image,
  alt: project.title,
}));

export default function ProjectSpiral() {
  return <section className="section project-spiral" aria-labelledby="spiral-title">
    <div className="section-head"><p>Project archive</p><h2 id="spiral-title">A visual trail through the work.</h2><span>Drag or scroll to browse the platforms, workflows and interfaces I have shipped.</span></div>
    <div className="project-spiral-stage">
      <Spiral3DSlider items={items} radius={360} verticalGap={70} cardWidth={255} cardHeight={350} autoRotate autoSpeed={18} smoothing={.16} blur={5} fov={38} cornerRadius={8} background="transparent" />
    </div>
  </section>;
}
