import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export default function Workspace() {
  const canvas = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const element = canvas.current;
    const context = element.getContext('webgl2', { alpha: true, antialias: true });
    if (!context) return;
    const renderer = new THREE.WebGLRenderer({ canvas: element, context, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-9, 9, 9, -9, .1, 100);
    camera.position.set(10, 10, 13);
    camera.lookAt(0, 2.5, 0);
    const key = new THREE.DirectionalLight(0xfff4df, 2.1);
    key.position.set(4, 9, 6);
    scene.add(key, new THREE.HemisphereLight(0xe2efff, 0xb19fdf, 1.65));
    let room, disposed = false;
    function release(model) {
      model.traverse(node => {
        node.geometry?.dispose();
        node.material?.dispose();
      });
    }
    function render() {
      if (room) renderer.render(scene, camera);
    }
    const resize = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = element;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      const extent = Math.max(8.6, 6.7 * width / height);
      camera.right = extent;
      camera.left = -extent;
      camera.top = extent * height / width;
      camera.bottom = -camera.top;
      camera.updateProjectionMatrix();
      render();
    });
    resize.observe(element);
    new GLTFLoader().load('/assets/isometric-developer-room.glb', model => {
      if (disposed) return release(model.scene);
      room = model.scene;
      scene.add(room);
      render();
      setReady(true);
    }, undefined, () => setReady(false));
    function move(event) {
      if (!room || event.pointerType !== 'mouse') return;
      const box = element.getBoundingClientRect();
      room.rotation.y = ((event.clientX - box.left) / box.width - .5) * .46;
      key.position.x = 2 + 6 * (event.clientY - box.top) / box.height;
      render();
    }
    element.addEventListener('pointermove', move);
    return () => {
      disposed = true;
      resize.disconnect();
      element.removeEventListener('pointermove', move);
      if (room) release(room);
      renderer.dispose();
    };
  }, []);
  return <canvas ref={canvas} className="studio" aria-label="Interactive 3D developer workspace" style={{ opacity: ready ? 1 : 0 }} />;
}
