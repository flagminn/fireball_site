function escapeContent(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;',
  })[character]);
}

async function fetchContent(path) {
  if (!/^https?:$/.test(window.location.protocol)) return null;
  try {
    const response = await fetch(path, { cache: 'no-store' });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

function initWeekGames() {
  const grid = document.querySelector('#week-games-grid');
  const dialog = document.querySelector('#poster-dialog');
  const dialogImage = dialog.querySelector('img');
  let items = weekGames;

  const render = () => {
    grid.innerHTML = items.map((item, index) => {
      const src = `${item.src}?v=${encodeURIComponent(item.version)}`;
      return `<button class="week-poster" type="button" data-week-index="${index}" aria-label="Открыть афишу ${index + 1}"><img src="${src}" width="${item.width}" height="${item.height}" alt="${escapeContent(item.alt)}" loading="lazy"><span class="week-poster__hint">Открыть афишу</span></button>`;
    }).join('');
  };

  grid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-week-index]');
    if (!button) return;
    const item = items[Number(button.dataset.weekIndex)];
    if (!item) return;
    dialogImage.src = `${item.src}?v=${encodeURIComponent(item.version)}`;
    dialogImage.width = item.width;
    dialogImage.height = item.height;
    dialogImage.alt = item.alt;
    dialog.showModal();
    document.body.classList.add('is-locked');
  });
  dialog.addEventListener('close', () => document.body.classList.remove('is-locked'));
  render();
  fetchContent('assets/data/week-games.json').then((freshItems) => {
    if (!Array.isArray(freshItems) || !freshItems.length) return;
    items = freshItems;
    render();
  });
}

function initGallery() {
  const gallery = document.querySelector('#gallery');
  const slidesContainer = gallery.querySelector('#gallery-slides');
  const dots = gallery.querySelector('#gallery-dots');
  const currentLabel = gallery.querySelector('#gallery-current');
  const totalLabel = gallery.querySelector('#gallery-total');
  const toggle = gallery.querySelector('[data-gallery-toggle]');
  let current = 0;
  let timer;
  let inView = false;
  let hoverPaused = false;
  let focusPaused = false;
  let userPaused = false;
  let touchStart = null;

  slidesContainer.innerHTML = galleryPhotos.map((photo, index) => {
    const query = `?v=${encodeURIComponent(photo.version)}`;
    const avif = `${photo.base}-960.avif${query} 960w, ${photo.base}-1920.avif${query} 1920w`;
    const webp = `${photo.base}-960.webp${query} 960w, ${photo.base}-1920.webp${query} 1920w`;
    return `<div class="club-gallery__slide${index === 0 ? ' is-active' : ''}" aria-hidden="${index !== 0}"><picture><source srcset="${avif}" sizes="100vw" type="image/avif"><img src="${photo.base}-1920.webp${query}" srcset="${webp}" sizes="100vw" width="${photo.width}" height="${photo.height}" alt="${escapeContent(photo.alt)}" loading="${index === 0 ? 'eager' : 'lazy'}"></picture></div>`;
  }).join('');
  dots.innerHTML = galleryPhotos.map((photo, index) => `<button class="club-gallery__dot" type="button" data-gallery-index="${index}" aria-label="Фотография ${index + 1}" aria-current="${index === 0}"></button>`).join('');
  totalLabel.textContent = String(galleryPhotos.length).padStart(2, '0');

  const slides = [...slidesContainer.children];
  const dotButtons = [...dots.children];
  const schedule = () => {
    clearTimeout(timer);
    if (reducedMotion.matches || !inView || document.hidden || hoverPaused || focusPaused || userPaused) return;
    timer = setTimeout(() => goTo(current + 1), 6000);
  };
  const goTo = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dotButtons.forEach((dot, dotIndex) => dot.setAttribute('aria-current', String(dotIndex === current)));
    currentLabel.textContent = String(current + 1).padStart(2, '0');
    schedule();
  };

  gallery.querySelector('[data-gallery-prev]').addEventListener('click', () => goTo(current - 1));
  gallery.querySelector('[data-gallery-next]').addEventListener('click', () => goTo(current + 1));
  dots.addEventListener('click', (event) => {
    const dot = event.target.closest('[data-gallery-index]');
    if (dot) goTo(Number(dot.dataset.galleryIndex));
  });
  toggle.addEventListener('click', () => {
    userPaused = !userPaused;
    toggle.setAttribute('aria-pressed', String(userPaused));
    toggle.textContent = userPaused ? 'Продолжить' : 'Пауза';
    schedule();
  });
  gallery.addEventListener('mouseenter', () => { hoverPaused = true; schedule(); });
  gallery.addEventListener('mouseleave', () => { hoverPaused = false; schedule(); });
  gallery.addEventListener('focusin', () => { focusPaused = true; schedule(); });
  gallery.addEventListener('focusout', () => {
    setTimeout(() => {
      focusPaused = gallery.contains(document.activeElement);
      schedule();
    });
  });
  gallery.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') touchStart = { x: event.clientX, y: event.clientY };
  }, { passive: true });
  gallery.addEventListener('pointerup', (event) => {
    if (!touchStart) return;
    const deltaX = event.clientX - touchStart.x;
    const deltaY = event.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) goTo(current + (deltaX < 0 ? 1 : -1));
  }, { passive: true });
  gallery.querySelector('.club-gallery__controls').addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(current - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); goTo(current + 1); }
  });
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; schedule(); }, { threshold: .2 }).observe(gallery);
  } else {
    inView = true;
  }
  schedule();
}

function initFaq() {
  const chaptersContainer = document.querySelector('#faq-chapters');

  const render = (data) => {
    chaptersContainer.innerHTML = data.chapters.map((chapter) => `<section class="faq-chapter"><h3>${escapeContent(chapter.title)}</h3>${chapter.items.map((item) => {
      const number = String(item.id).padStart(2, '0');
      return `<article class="faq-item"><h4><button class="faq-item__question" id="faq-question-${item.id}" type="button" aria-expanded="false" aria-controls="faq-answer-${item.id}"><span class="faq-item__number">${number}</span><span class="faq-item__title">${escapeContent(item.question)}</span><span class="faq-item__icon" aria-hidden="true"></span></button></h4><div class="faq-item__answer" id="faq-answer-${item.id}" role="region" aria-labelledby="faq-question-${item.id}" aria-hidden="true"><div><p>${escapeContent(item.answer)}</p></div></div></article>`;
    }).join('')}</section>`).join('');
  };

  chaptersContainer.addEventListener('click', (event) => {
    const button = event.target.closest('.faq-item__question');
    if (!button) return;
    const opening = button.getAttribute('aria-expanded') !== 'true';
    chaptersContainer.querySelectorAll('.faq-item__question').forEach((question) => {
      question.setAttribute('aria-expanded', 'false');
      question.closest('.faq-item').classList.remove('is-open');
      document.querySelector(`#${question.getAttribute('aria-controls')}`).setAttribute('aria-hidden', 'true');
    });
    if (opening) {
      button.setAttribute('aria-expanded', 'true');
      button.closest('.faq-item').classList.add('is-open');
      document.querySelector(`#${button.getAttribute('aria-controls')}`).setAttribute('aria-hidden', 'false');
    }
  });
  render(faqData);
  fetchContent('assets/data/faq.json').then((freshData) => {
    if (freshData?.chapters?.length) render(freshData);
  });
}
