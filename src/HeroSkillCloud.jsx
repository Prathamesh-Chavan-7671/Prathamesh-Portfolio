import { useEffect, useRef } from 'react';
import { mountSkillSphere } from '../assets/skill-sphere.js';

const logos = ['nodejs','express','nextjs','react','typescript','javascript','tailwindcss','html5','css3','postgresql','amazonwebservices','docker','git','github'];

export default function HeroSkillCloud() {
  const cloud = useRef(null);
  useEffect(() => mountSkillSphere(cloud.current, { autoRotate: true }), []);

  return <ul ref={cloud} className="hero-skill-cloud" aria-label="Technology skills">
    {logos.map(logo => <li key={logo}><img src={`assets/skill-logos/${logo}.svg`} alt={logo} width="40" height="40" /></li>)}
  </ul>;
}
