export function mountSkillSphere(cloud, { autoRotate = false } = {}) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const items = [...cloud.children];
  const points = items.map((item, index) => {
    const y = 1 - (2 * (index + .5)) / items.length;
    const radius = Math.sqrt(1 - y * y);
    const angle = index * goldenAngle;
    return { item, x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius };
  });

  let frame = 0;
  let previousTime;
  let visible = false;
  let enabled = false;
  let size = 0;
  let spin = .65;
  let yaw = 0;
  let pitch = -.12;

  function draw(time) {
    frame = 0;
    if (!enabled) return;
    if (autoRotate && previousTime !== undefined) {
      spin += Math.min(time - previousTime, 32) * .00012;
    }

    previousTime = time;
    const radius = size * (autoRotate ? .34 : .42);
    const sinYaw = Math.sin(spin + yaw);
    const cosYaw = Math.cos(spin + yaw);
    const sinPitch = Math.sin(pitch);
    const cosPitch = Math.cos(pitch);

    for (const { item, x, y, z } of points) {
      const rotatedX = x * cosYaw + z * sinYaw;
      const rotatedZ = z * cosYaw - x * sinYaw;
      const rotatedY = y * cosPitch - rotatedZ * sinPitch;
      const depth = (y * sinPitch + rotatedZ * cosPitch + 1) / 2;
      const scale = .57 + depth * .5;
      item.style.setProperty('--logo-x', `${rotatedX * radius * scale}px`);
      item.style.setProperty('--logo-y', `${rotatedY * radius * scale}px`);
      item.style.setProperty('--logo-scale', scale);
      item.style.setProperty('--logo-opacity', .38 + depth * .62);
      item.style.setProperty('--logo-depth', Math.round(depth * 100));
    }

    if (autoRotate && visible) schedule();
  }

  function schedule() {
    if (enabled && !frame) frame = requestAnimationFrame(draw);
  }

  function updateMode() {
    enabled = motion.matches && (autoRotate || finePointer.matches);
    cloud.classList.toggle('is-sphere', enabled);
    size = cloud.clientWidth;
    previousTime = undefined;
    schedule();
  }

  function move(event) {
    if (!enabled || event.pointerType !== 'mouse') return;
    const bounds = cloud.getBoundingClientRect();
    yaw = ((event.clientX - bounds.left) / bounds.width - .5) * Math.PI;
    pitch = -.12 + ((event.clientY - bounds.top) / bounds.height - .5) * 1.35;
    schedule();
  }

  const resize = new ResizeObserver(() => {
    size = cloud.clientWidth;
    schedule();
  });
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    previousTime = undefined;
    if (visible) schedule();
  });

  resize.observe(cloud);
  if (autoRotate) visibility.observe(cloud);
  cloud.addEventListener('pointermove', move, { passive: true });
  motion.addEventListener('change', updateMode);
  finePointer.addEventListener('change', updateMode);
  updateMode();

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    visibility.disconnect();
    cloud.removeEventListener('pointermove', move);
    motion.removeEventListener('change', updateMode);
    finePointer.removeEventListener('change', updateMode);
    cloud.classList.remove('is-sphere');
  };
}
