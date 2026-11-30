import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function CinematicWebGL() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = canvasRef.current;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, 1, .1, 100);
    camera.position.set(0, 0, 8);

    const group = new THREE.Group(); scene.add(group);
    const count = 320, positions = new Float32Array(count * 3), colors = new Float32Array(count * 3);
    const sage = new THREE.Color('#83C5A2'), gold = new THREE.Color('#D9B26B');
    for (let i = 0; i < count; i += 1) {
      const radius = 1.5 + Math.random() * 7.2, angle = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - .5) * 9;
      positions[i * 3 + 2] = (Math.random() - .5) * 3;
      const c = Math.random() > .72 ? gold : sage;
      colors.set([c.r, c.g, c.b], i * 3);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const points = new THREE.Points(particleGeo, new THREE.PointsMaterial({ size: .028, vertexColors: true, transparent: true, opacity: .68, depthWrite: false }));
    group.add(points);

    const grid = new THREE.GridHelper(20, 26, '#83C5A2', '#244638');
    grid.material.transparent = true; grid.material.opacity = .18; grid.rotation.x = Math.PI / 2.7; grid.position.y = -3.1; grid.position.z = -2.3; group.add(grid);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.4, .008, 6, 120), new THREE.MeshBasicMaterial({ color: '#D9B26B', transparent: true, opacity: .35 }));
    ring.rotation.set(.7, -.35, .2); group.add(ring);

    let targetScroll = 0, pointerX = 0, pointerY = 0, frame;
    const resize = () => { const { width, height } = canvas.getBoundingClientRect(); renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix(); };
    const onScroll = () => { targetScroll = window.scrollY / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1); };
    const onPointer = (event) => { pointerX = event.clientX / window.innerWidth - .5; pointerY = event.clientY / window.innerHeight - .5; };
    const render = () => {
      group.rotation.y += .0012;
      group.rotation.x += (pointerY * .24 + targetScroll * .5 - group.rotation.x) * .02;
      group.rotation.z += (-pointerX * .16 + targetScroll * .32 - group.rotation.z) * .018;
      group.position.y += ((targetScroll - .5) * 1.4 - group.position.y) * .025;
      ring.rotation.z -= .003;
      renderer.render(scene, camera); frame = requestAnimationFrame(render);
    };
    resize(); onScroll(); render();
    window.addEventListener('resize', resize); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('pointermove', onPointer, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); window.removeEventListener('scroll', onScroll); window.removeEventListener('pointermove', onPointer); particleGeo.dispose(); points.material.dispose(); grid.geometry.dispose(); grid.material.dispose(); ring.geometry.dispose(); ring.material.dispose(); renderer.dispose(); };
  }, []);

  return <canvas ref={canvasRef} className="cinematic-webgl" aria-hidden="true" />;
}
