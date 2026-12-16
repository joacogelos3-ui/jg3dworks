(() => {
  const lang = document.documentElement.dataset.siteLanguage;
  function rememberLanguage(value) {
    if (!['es','pt','en'].includes(value)) return;
    try {
      localStorage.setItem('jg3d-language', value);
      localStorage.setItem('jg3d-language-confirmed-v1', '1');
    } catch { /* Private browsing */ }
  }
  document.querySelectorAll('nav a, .p-tools a, footer a').forEach(a => {
    a.addEventListener('click', () => {
      if (a.origin === location.origin) rememberLanguage(a.dataset.language || lang);
    });
  });
  const $ = selector => document.querySelector(selector);
  const thumbs = [...document.querySelectorAll('.p-thumbs button')];
  const zoom = $('.p-view');
  const caption = $('.p-caption');
  const pictures = document.querySelectorAll('.p-current');
  const pad = number => String(number).padStart(2, '0');
  let active = 0;

  // If the full-size file cannot load, keep the matching preview visible.
  function fallback(image) {
    const preview = thumbs[active].querySelector('img').src;
    if (image.src !== preview) image.src = preview;
  }
  for (const image of pictures) {
    image.addEventListener('error', () => fallback(image));
    if (image.hasAttribute('src') && image.complete && !image.naturalWidth) fallback(image);
  }

  function show(index) {
    active = (index + thumbs.length) % thumbs.length;
    const preview = thumbs[active].querySelector('img');
    const { alt } = preview;
    const src = preview.dataset.full || preview.src;
    thumbs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === active)));
    const strip = thumbs[active].parentElement;
    if (strip.scrollWidth > strip.clientWidth) {
      const current = thumbs[active].getBoundingClientRect();
      const bounds = strip.getBoundingClientRect();
      strip.scrollLeft += current.left - bounds.left - (bounds.width - current.width) / 2;
    }
    for (const image of pictures) {
      if (image.getAttribute('src') !== src) image.src = src;
      image.alt = alt;
    }
    $('.p-number').textContent = pad(active + 1) + ' / ' + pad(thumbs.length);
    $('figcaption').textContent = alt;
    if (caption) caption.textContent = alt;
  }

  thumbs.forEach((button, i) => button.addEventListener('click', () => show(i)));
  document.querySelectorAll('[data-shift]').forEach(button => {
    button.addEventListener('click', () => show(active + Number(button.dataset.shift)));
  });
  document.addEventListener('keydown', event => {
    if (event.metaKey || event.altKey || event.ctrlKey) return;
    if (!zoom.open && !event.target.closest('.p-gallery')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(active + (event.key === 'ArrowLeft' ? -1 : 1));
      if (event.target.closest('.p-thumbs')) thumbs[active].focus();
    }
  });

  let swiped = false;
  for (const image of pictures) {
    let start;
    image.addEventListener('touchstart', event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
      swiped = false;
    }, { passive: true });
    image.addEventListener('touchend', event => {
      if (!start) return;
      const dx = event.changedTouches[0].clientX - start.clientX;
      const dy = event.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.45) {
        show(active + (dx < 0 ? 1 : -1));
        swiped = true;
        setTimeout(() => { swiped = false; }, 400);
      }
    }, { passive: true });
  }
  $('.p-open').addEventListener('click', () => {
    if (swiped) return;
    show(active);
    zoom.showModal();
  });
  zoom.addEventListener('click', e => {
    if (e.target === zoom || e.target.closest('.close')) zoom.close();
  });

  const copy = $('#copy');
  const label = copy.querySelector('span');
  const initial = label.textContent;
  let restore;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      label.textContent = copy.dataset.done;
      clearTimeout(restore);
      restore = setTimeout(() => { label.textContent = initial; }, 1800);
    } catch {
      window.prompt(initial, location.href);
    }
  });
})();
