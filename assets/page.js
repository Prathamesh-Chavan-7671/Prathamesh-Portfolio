const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const desktop = matchMedia('(min-width: 961px)');

function setMenu(open) {
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.setAttribute('aria-hidden', !open);
  menu.inert = !open;
  menu.classList.toggle('open', open);
  document.documentElement.classList.toggle('menu-open', open);
}

setMenu(false);
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
desktop.addEventListener('change', event => {
  if (event.matches) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    burger.focus();
  }
});

const progress = document.getElementById('pg');
let frame = 0;
function updateProgress() {
  frame = 0;
  const available = document.documentElement.scrollHeight - innerHeight;
  const ratio = available > 0 ? Math.max(0, Math.min(1, scrollY / available)) : 0;
  progress.style.transform = 'scaleX(' + ratio + ')';
}
function scheduleProgress() {
  if (!frame) frame = requestAnimationFrame(updateProgress);
}
addEventListener('scroll', scheduleProgress, { passive: true });
addEventListener('resize', scheduleProgress);
updateProgress();
