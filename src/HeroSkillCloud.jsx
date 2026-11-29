import { useEffect, useRef } from 'react';

const logos = ['nodejs','express','nextjs','react','typescript','javascript','tailwindcss','html5','css3','postgresql','amazonwebservices','docker','git','github'];

export default function HeroSkillCloud() {
  const cloudRef = useRef(null);
  useEffect(() => {
    const cloud = cloudRef.current;
    const items = [...cloud.children];
    let frame; let yaw = .18; let pitch = -.18;
    const draw = () => {
      const radius = cloud.clientWidth * .33;
      items.forEach((item, index) => {
        const a = index * 2.399963; const y = 1 - (2 * (index + .5)) / items.length; const r = Math.sqrt(1 - y * y);
        const x = Math.cos(a) * r; const z = Math.sin(a) * r;
        const xr = x * Math.cos(yaw) + z * Math.sin(yaw); const zr = z * Math.cos(yaw) - x * Math.sin(yaw);
        const yr = y * Math.cos(pitch) - zr * Math.sin(pitch); const depth = (y * Math.sin(pitch) + zr * Math.cos(pitch) + 1) / 2;
        item.style.transform = `translate(-50%,-50%) translate(${xr * radius}px,${yr * radius}px) scale(${.58 + depth * .48})`;
        item.style.opacity = .35 + depth * .65; item.style.zIndex = Math.round(depth * 100);
      });
      yaw += .002; frame = requestAnimationFrame(draw);
    };
    const move = (event) => { const box = cloud.getBoundingClientRect(); yaw += ((event.clientX - box.left) / box.width - .5) * .04; pitch += ((event.clientY - box.top) / box.height - .5) * .02; };
    frame = requestAnimationFrame(draw); cloud.addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(frame); cloud.removeEventListener('pointermove', move); };
  }, []);
  return <div className="hero-skill-cloud" ref={cloudRef} aria-label="Technology skills">{logos.map((logo) => <span key={logo}><img src={`assets/skill-logos/${logo}.svg`} alt={logo} /></span>)}</div>;
}
