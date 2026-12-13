function initHeader() {
  const header = document.querySelector('.site-header__inner');
  const nav = document.querySelector('.main-nav');
  const toggle = document.querySelector('.menu-toggle');
  const status = document.querySelector('.club-status');
  const mobileStatus = status.cloneNode(true);
  mobileStatus.classList.add('mobile-status');
  mobileStatus.removeAttribute('role');
  mobileStatus.querySelectorAll('[hidden]').forEach((element) => element.remove());
  mobileStatus.querySelectorAll('.status-icon').forEach((element) => element.remove());
  const mobileText = mobileStatus.querySelector('.club-status__text');
  mobileText.removeAttribute('id');
  nav.prepend(mobileStatus);

  let scrollQueued = false;
  const condense = () => {
    header.classList.toggle('is-condensed', window.scrollY > 32);
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(condense);
    }
  }, { passive: true });
  condense();

  const closeMenu = (returnFocus = false) => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Открыть меню');
    document.body.classList.remove('is-locked');
    if (returnFocus) toggle.focus();
  };
  const openMenu = () => {
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Закрыть меню');
    document.body.classList.add('is-locked');
    nav.querySelector('a').focus();
  };
  toggle.addEventListener('click', () => {
    if (nav.classList.contains('is-open')) closeMenu();
    else openMenu();
  });
  nav.querySelectorAll('a, [data-booking]').forEach((control) => control.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', (event) => {
    if (!nav.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeMenu(true);
    if (event.key !== 'Tab') return;
    const focusable = [toggle, ...nav.querySelectorAll('a[href], button:not([disabled])')];
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });

  const statusText = document.querySelector('#club-status-text');
  const torch = status.querySelector('.status-torch');
  const dragon = status.querySelector('.status-dragon');
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: club.schedule.timezone,
    year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  });

  const updateStatus = () => {
    const parts = Object.fromEntries(formatter.formatToParts(new Date()).map((part) => [part.type, part.value]));
    const day = dayMap[parts.weekday];
    const seconds = Number(parts.hour) * 3600 + Number(parts.minute) * 60 + Number(parts.second);
    const closeHour = club.schedule.lateDays.includes(day) ? club.schedule.lateCloseHour : club.schedule.regularCloseHour;
    const isOpen = seconds >= club.schedule.openHour * 3600 && seconds < closeHour * 3600;
    let text;
    if (isOpen) {
      const closeLabel = closeHour === 24 ? '00:00' : '23:00';
      text = `Очаг горит! Ждём до ${closeLabel}`;
    } else {
      const isBeforeOpening = seconds < club.schedule.openHour * 3600;
      const daysToOpening = isBeforeOpening ? 0 : 1;
      const ufaCalendar = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
      const openingTimestamp = ufaCalendar + daysToOpening * 86400000 + club.schedule.openHour * 3600000 - club.schedule.utcOffsetMinutes * 60000;
      const remainingMinutes = Math.max(0, Math.ceil((openingTimestamp - Date.now()) / 60000));
      const hours = Math.floor(remainingMinutes / 60);
      const minutes = remainingMinutes % 60;
      const countdown = `${hours} ч ${String(minutes).padStart(2, '0')} мин`;
      text = `Дракончик дремлет. Очаг разожжём ${isBeforeOpening ? 'сегодня' : 'завтра'} в 11:00 · ${countdown}`;
    }
    statusText.textContent = text;
    mobileText.textContent = text;
    status.classList.toggle('is-closed', !isOpen);
    mobileStatus.classList.toggle('is-closed', !isOpen);
    torch.hidden = !isOpen;
    dragon.hidden = isOpen;
  };
  updateStatus();
  setInterval(updateStatus, 30000);
}

function initReveals() {
  const elements = document.querySelectorAll('.reveal, .reveal-item');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
  elements.forEach((element) => observer.observe(element));
}

function initHeroMotion() {
  if (!finePointer.matches || reducedMotion.matches) return;
  const hero = document.querySelector('.hero');
  const scene = document.querySelector('.hero__scene');
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frame = 0;
  const render = () => {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    scene.style.setProperty('--px', currentX.toFixed(3));
    scene.style.setProperty('--py', currentY.toFixed(3));
    if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) frame = requestAnimationFrame(render);
    else frame = 0;
  };
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    if (!frame) frame = requestAnimationFrame(render);
  }, { passive: true });
  hero.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
    if (!frame) frame = requestAnimationFrame(render);
  });

  document.querySelectorAll('.button--magnetic').forEach((button) => {
    const label = button.querySelector('span');
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      const x = Math.max(-6, Math.min(6, (event.clientX - rect.left - rect.width / 2) * 0.12));
      const y = Math.max(-6, Math.min(6, (event.clientY - rect.top - rect.height / 2) * 0.18));
      button.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      label.style.transform = `translate3d(${x / 3}px, ${y / 3}px, 0)`;
    });
    button.addEventListener('pointerleave', () => {
      button.style.transform = '';
      label.style.transform = '';
    });
  });
}

function initHeroSparks() {
  const canvas = document.querySelector('.hero__sparks');
  if (reducedMotion.matches) return;
  const context = canvas.getContext('2d');
  const hero = document.querySelector('.hero');
  let width = 0;
  let height = 0;
  let ratio = 1;
  let particles = [];
  let active = true;
  let inView = true;
  let animationFrame = 0;
  let lastTime = performance.now();
  const pointer = { x: -1000, y: -1000 };

  const createParticle = (randomY = false) => ({
    x: Math.random() * width,
    y: randomY ? Math.random() * height : height + Math.random() * 30,
    radius: 0.6 + Math.random() * 1.2,
    speed: 12 + Math.random() * 20,
    life: 1.8 + Math.random() * 2.2,
    age: randomY ? Math.random() * 2 : 0,
    phase: Math.random() * Math.PI * 2,
    color: Math.random() > 0.45 ? '#f3a443' : '#e4c98f',
  });
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = window.innerWidth < 700 ? 16 : 42;
    particles = Array.from({ length: count }, () => createParticle(true));
  };
  const draw = (time) => {
    if (!active || !inView) {
      animationFrame = 0;
      return;
    }
    const delta = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;
    context.clearRect(0, 0, width, height);
    particles.forEach((particle, index) => {
      particle.age += delta;
      if (particle.age >= particle.life || particle.y < -10) {
        particles[index] = createParticle();
        return;
      }
      particle.y -= particle.speed * delta;
      particle.x += Math.sin(particle.age * 2 + particle.phase) * 6 * delta;
      const dx = particle.x - pointer.x;
      const dy = particle.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 90 && distance > 0) particle.x += (dx / distance) * (90 - distance) * delta * 1.8;
      const fade = Math.min(particle.age / 0.4, (particle.life - particle.age) / 0.7, 1);
      context.globalAlpha = Math.max(0, fade) * 0.75;
      context.fillStyle = particle.color;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;
    animationFrame = requestAnimationFrame(draw);
  };
  const resume = () => {
    if (!animationFrame && active && inView) {
      lastTime = performance.now();
      animationFrame = requestAnimationFrame(draw);
    }
  };
  hero.addEventListener('pointermove', (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { pointer.x = -1000; pointer.y = -1000; });
  document.addEventListener('visibilitychange', () => { active = !document.hidden; resume(); });
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; resume(); }).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  resize();
  resume();
}

function initGsapIntro() {
  if (!window.gsap || reducedMotion.matches) return;
  window.gsap.from('.hero__content > *', { opacity: 0, y: 24, duration: 0.85, stagger: 0.09, ease: 'power3.out', delay: 0.15 });
}
