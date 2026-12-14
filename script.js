/* Accessible image enlargement; all navigation remains ordinary HTML links. */
const dialog = document.querySelector('#lightbox');
const preview = document.querySelector('#lightbox-image');
const caption = document.querySelector('#lightbox-caption');
const closeButton = document.querySelector('#lightbox-close');
let previousFocus;
if (dialog && typeof dialog.showModal === 'function') {
  document.querySelectorAll('a.zoom').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      previousFocus = link;
      preview.src = link.href;
      preview.alt = link.querySelector('img')?.alt || 'Project image';
      caption.textContent = preview.alt;
      dialog.showModal();
      closeButton.focus();
    });
  });
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    preview.removeAttribute('src');
    previousFocus?.focus();
  });
}

/* Independent book sliders. Previous/next wrap around; all images remain zoomable. */
document.querySelectorAll('[data-book-slider]').forEach(slider => {
  const slides = Array.from(slider.querySelectorAll('.book-slides > figure'));
  const count = slider.querySelector('.slider-count');
  if (!slides.length || !count) return;
  let current = 0;
  const show = index => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    count.textContent = `${current + 1} / ${slides.length}`;
  };
  slider.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  });
  slider.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  slider.classList.add('is-ready');
  show(0);
});
