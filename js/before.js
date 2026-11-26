const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('#site-links');
const narrow = matchMedia('(max-width: 44rem)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  links.hidden = narrow.matches && !open;
}

function syncMenu() {
  toggle.hidden = !narrow.matches;
  setMenu(false);
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') === 'false');
});
links.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
narrow.addEventListener('change', syncMenu);
syncMenu();
