const dialog = document.querySelector('dialog');
const preview = dialog.querySelector('div');
const notice = document.querySelector('output');
const mobile = matchMedia('(max-width: 980px)');
const fullFrame = '0 0 1920 1080';
const exampleFrame = '498 188 1390 872';
let noticeTimer;

// On narrow screens the text appears above the illustration.
function resizeExamples(printing = false) {
  const view = mobile.matches && !printing ? exampleFrame : fullFrame;
  document.querySelectorAll('.page .art').forEach(svg => svg.setAttribute('viewBox', view));
}

resizeExamples();
mobile.addEventListener('change', () => resizeExamples());
window.addEventListener('beforeprint', () => resizeExamples(true));
window.addEventListener('afterprint', () => resizeExamples());

function zoom(button) {
  const svg = button.closest('section').querySelector('.art').cloneNode(true);
  svg.querySelectorAll('.editorial').forEach(node => node.remove());
  svg.setAttribute('viewBox', exampleFrame);
  preview.replaceChildren(svg);
  dialog.showModal();
  preview.scrollLeft = 0;
}

async function copyColor(code) {
  let message = code;
  try {
    await navigator.clipboard.writeText(code);
    message = 'Скопировано ' + code;
  } catch {
    // Keep the code visible when clipboard access is unavailable.
  }
  clearTimeout(noticeTimer);
  (dialog.open ? dialog : document.body).append(notice);
  notice.textContent = message;
  notice.style.display = 'block';
  noticeTimer = setTimeout(() => notice.style.display = 'none', 2000);
}

document.addEventListener('click', ({ target }) => {
  if (target.dataset.code) copyColor(target.dataset.code);
  if (target.matches('.zoom')) zoom(target);
  if (target === dialog || target.matches('dialog button')) dialog.close();
});

document.addEventListener('keydown', event => {
  if (event.target.dataset.code && ['Enter', ' '].includes(event.key)) {
    event.preventDefault();
    copyColor(event.target.dataset.code);
  }
});

const links = document.querySelectorAll('nav div a');
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const chapter = Number(entry.target.dataset.section);
    links.forEach((link, index) => link.classList.toggle('active', index + 1 === chapter));
  }
}, { rootMargin: '-20% 0px -45% 0px' });

document.querySelectorAll('section').forEach(section => observer.observe(section));
