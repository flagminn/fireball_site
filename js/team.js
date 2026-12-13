function initTeam() {
  const deck = document.querySelector('#hero-deck');
  const details = document.querySelector('#hero-details');
  deck.setAttribute('role', 'region');
  deck.setAttribute('aria-roledescription', 'карусель');
  deck.innerHTML = `
    <div class="hero-deck__viewport">
      <div class="hero-deck__track">${team.map((member) => `<button class="hero-card" type="button" data-hero="${member.id}" aria-pressed="false" aria-label="${member.name} — ${member.title}"><picture><img src="assets/images/card-${member.id}.webp" srcset="assets/images/card-${member.id}-392.webp 392w, assets/images/card-${member.id}.webp 785w" sizes="(max-width: 700px) 64vw, (max-width: 900px) 240px, 300px" width="785" height="1100" alt="Коллекционная карта: ${member.name}, ${member.title}" loading="lazy" draggable="false"></picture><span class="hero-card__glare" aria-hidden="true"></span></button>`).join('')}</div>
    </div>
    <div class="hero-deck__controls">
      <button class="hero-deck__arrow" type="button" data-team-prev aria-label="Предыдущий герой"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
      <span class="hero-deck__counter" aria-hidden="true"><strong id="team-current">1</strong> / ${team.length}</span>
      <button class="hero-deck__arrow" type="button" data-team-next aria-label="Следующий герой"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
    </div>`;

  const viewport = deck.querySelector('.hero-deck__viewport');
  const cards = [...deck.querySelectorAll('.hero-card')];
  const counter = deck.querySelector('#team-current');
  let activeIndex = 0;
  let changeTimer;
  let autoTimer;
  let inView = false;
  let hovered = false;
  let focused = false;
  let pointerStart = null;
  let didSwipe = false;

  const updateDetails = (member) => {
    clearTimeout(changeTimer);
    details.classList.add('is-changing');
    changeTimer = setTimeout(() => {
      document.querySelector('#hero-name').textContent = member.name;
      document.querySelector('#hero-title').textContent = member.title;
      document.querySelector('#hero-roles').textContent = member.roles.join(' · ');
      document.querySelector('#hero-quote').textContent = `«${member.quote}».`;
      details.classList.remove('is-changing');
    }, reducedMotion.matches ? 0 : 160);
  };

  const render = () => {
    cards.forEach((card, index) => {
      const position = (index - activeIndex + team.length) % team.length;
      const isActive = position === 0;
      const isRight = position === 1;
      const isLeft = position === team.length - 1;
      const isVisible = isActive || isRight || isLeft;
      card.classList.toggle('is-active', isActive);
      card.classList.toggle('is-right', isRight);
      card.classList.toggle('is-left', isLeft);
      card.classList.toggle('is-hidden', !isVisible);
      card.setAttribute('aria-pressed', String(isActive));
      card.setAttribute('aria-hidden', String(!isVisible));
      card.tabIndex = isVisible ? 0 : -1;
    });
    counter.textContent = String(activeIndex + 1);
  };

  const canPlay = () => inView && !hovered && !focused && !document.hidden && !reducedMotion.matches;
  const stopAuto = () => clearTimeout(autoTimer);
  const schedule = () => {
    stopAuto();
    if (canPlay()) autoTimer = setTimeout(() => goTo(activeIndex + 1), 4200);
  };
  const goTo = (index, manual = false) => {
    const nextIndex = (index + team.length) % team.length;
    if (nextIndex === activeIndex) {
      if (manual) schedule();
      return;
    }
    activeIndex = nextIndex;
    render();
    updateDetails(team[activeIndex]);
    schedule();
  };

  deck.querySelector('[data-team-prev]').addEventListener('click', () => goTo(activeIndex - 1, true));
  deck.querySelector('[data-team-next]').addEventListener('click', () => goTo(activeIndex + 1, true));
  deck.addEventListener('click', (event) => {
    const card = event.target.closest('.hero-card');
    if (!card) return;
    if (didSwipe) {
      event.preventDefault();
      didSwipe = false;
      return;
    }
    const index = cards.indexOf(card);
    if (index !== activeIndex) goTo(index, true);
  });
  deck.addEventListener('focusin', (event) => {
    focused = true;
    stopAuto();
    const card = event.target.closest('.hero-card');
    if (card) {
      const index = cards.indexOf(card);
      if (index !== activeIndex) goTo(index, true);
    }
  });
  deck.addEventListener('focusout', (event) => {
    if (deck.contains(event.relatedTarget)) return;
    focused = false;
    schedule();
  });
  deck.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(activeIndex - 1, true);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(activeIndex + 1, true);
    }
  });
  deck.addEventListener('pointerenter', () => { hovered = true; stopAuto(); });
  deck.addEventListener('pointerleave', () => { hovered = false; schedule(); });

  viewport.addEventListener('pointerdown', (event) => {
    if (event.isPrimary) pointerStart = { x: event.clientX, y: event.clientY };
  });
  viewport.addEventListener('pointerup', (event) => {
    if (!pointerStart) return;
    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      didSwipe = true;
      goTo(activeIndex + (deltaX < 0 ? 1 : -1), true);
      setTimeout(() => { didSwipe = false; }, 350);
    }
  });
  viewport.addEventListener('pointercancel', () => { pointerStart = null; });

  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', schedule);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  }, { threshold: 0.2 }).observe(deck);
  render();
}
