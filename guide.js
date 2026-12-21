const dialog = document.querySelector('dialog');
const preview = dialog.querySelector('.preview');
const notice = document.querySelector('output');
let noticeTimer;

document.addEventListener('click', async event => {
  const swatch = event.target.closest('[data-code]');
  if (swatch) {
    const code = swatch.dataset.code;
    let message = code;
    try {
      await navigator.clipboard.writeText(code);
      message = 'Скопировано ' + code;
    } catch {
      // The color remains visible if clipboard access is unavailable.
    }
    clearTimeout(noticeTimer);
    notice.textContent = message;
    notice.style.display = 'block';
    noticeTimer = setTimeout(() => notice.style.display = 'none', 2000);
  }
  if (event.target.closest('.zoom')) {
    const svg = event.target.closest('.diagram-box').querySelector('.diagram');
    preview.replaceChildren(svg.cloneNode(true));
    dialog.showModal();
    preview.scrollLeft = 0;
  }
  if (event.target === dialog || event.target.closest('.close')) dialog.close();
});

const links = [...document.querySelectorAll('nav a')];
const chapters = [...document.querySelectorAll('main .chapter')];
let frame;
function updateNavigation() {
  const offset = document.querySelector('.topbar').getBoundingClientRect().height + 40;
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
  const active = atBottom ? chapters.at(-1) : chapters.filter(chapter => chapter.getBoundingClientRect().top <= offset).at(-1);
  links.forEach(link => link.classList.toggle('active', active && link.hash === '#' + active.id));
}
window.addEventListener('scroll', () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(updateNavigation);
}, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();
