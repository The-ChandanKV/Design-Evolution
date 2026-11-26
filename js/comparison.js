const controls = document.querySelector('.viewport-control');
const buttons = controls.querySelectorAll('button');
const previews = document.querySelectorAll('.preview-window');
const sizes = {
  desktop: { width: 1440, height: 1000 },
  mobile: { width: 390, height: 844 },
};
let mode = 'desktop';

function resizePreviews() {
  const { width, height } = sizes[mode];
  for (const preview of previews) {
    const scale = Math.min(1, preview.clientWidth / width);
    preview.style.setProperty('--frame-width', width + 'px');
    preview.style.setProperty('--frame-height', height + 'px');
    preview.style.setProperty('--frame-scale', scale);
    preview.style.height = height * scale + 'px';
    preview.dataset.scaled = '';
  }
}

function setMode(nextMode) {
  mode = nextMode;
  document.documentElement.dataset.previewMode = mode;
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.view === mode));
  }
  resizePreviews();
}

controls.addEventListener('click', event => {
  const button = event.target.closest('button[data-view]');
  if (button) setMode(button.dataset.view);
});
const observer = new ResizeObserver(resizePreviews);
for (const preview of previews) observer.observe(preview);
setMode(matchMedia('(max-width: 37.5rem)').matches ? 'mobile' : 'desktop');
controls.hidden = false;
