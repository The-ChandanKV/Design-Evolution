const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('#site-links');
const narrow = matchMedia('(max-width: 44rem)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
}

function syncMenu() {
  const focusedLink = links.contains(document.activeElement);
  const focusedToggle = document.activeElement === toggle;
  setMenu(false);
  if (narrow.matches && focusedLink) toggle.focus();
  if (!narrow.matches && focusedToggle) links.querySelector('a').focus();
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') === 'false');
});
document.querySelector('.nav').addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
links.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || !narrow.matches) return;
  setMenu(false);
  document.querySelector(link.hash)?.focus({ preventScroll: true });
});
narrow.addEventListener('change', syncMenu);
syncMenu();
toggle.hidden = false;
