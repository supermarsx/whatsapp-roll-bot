'use strict';

const input = document.querySelector('#search');
const status = document.querySelector('#status');
const links = [...document.querySelectorAll('nav a')];
const index = links.map(link => ({
  link,
  terms: (document.querySelector(link.hash)?.textContent || '').toLowerCase(),
}));

input.addEventListener('input', () => {
  const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const { link, terms } of index) {
    link.hidden = !words.every(word => terms.includes(word));
    if (!link.hidden) count++;
  }
  status.textContent = words.length
    ? count === 0
      ? 'No matching sections.'
      : (count + (count === 1 ? ' matching section.' : ' matching sections.'))
    : '';
});
