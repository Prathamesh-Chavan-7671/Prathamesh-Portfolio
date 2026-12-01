import { mountSkillSphere } from './skill-sphere.js';

const search = document.getElementById('find');
const count = document.getElementById('count');
const chips = document.querySelectorAll('.chip');

search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let matches = 0;
  for (const chip of chips) {
    const match = Boolean(query) && chip.textContent.toLowerCase().includes(query);
    chip.classList.toggle('is-match', match);
    if (match) matches++;
  }

  count.textContent = query ? (matches ? matches + ' match' + (matches === 1 ? '' : 'es') : 'No matches yet') : '';
});

mountSkillSphere(document.querySelector('.skill-cloud'));
