function initD20() {
  const scene = document.querySelector('#d20-travel');
  const heroTrigger = document.querySelector('[data-roll-d20]');
  const heroDie = heroTrigger.querySelector('.d20-die');
  const die = scene.querySelector('.d20-die');
  const stage = scene.querySelector('.d20-stage');
  const hint = scene.querySelector('#d20-travel-hint');
  const closeButton = scene.querySelector('.d20-travel__close');
  const rollButton = scene.querySelector('#roll-d20');
  const result = scene.querySelector('#game-result');
  const filters = [...scene.querySelectorAll('[data-mood]')];
  const phi = (1 + Math.sqrt(5)) / 2;
  const radius = Math.sqrt(1 + phi * phi);
  const vertices = [
    [0, 1, phi], [0, 1, -phi], [0, -1, phi], [0, -1, -phi],
    [1, phi, 0], [1, -phi, 0], [-1, phi, 0], [-1, -phi, 0],
    [phi, 0, 1], [-phi, 0, 1], [phi, 0, -1], [-phi, 0, -1],
  ];
  const subtract = (a, b) => a.map((value, index) => value - b[index]);
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const dot = (a, b) => a.reduce((sum, value, index) => sum + value * b[index], 0);
  const normalize = (vector) => {
    const length = Math.hypot(...vector);
    return vector.map((value) => value / length);
  };
  const degrees = (radians) => radians * 180 / Math.PI;
  const geometry = [];

  for (let a = 0; a < vertices.length - 2; a += 1) {
    for (let b = a + 1; b < vertices.length - 1; b += 1) {
      for (let c = b + 1; c < vertices.length; c += 1) {
        const triangle = [vertices[a], vertices[b], vertices[c]];
        const distances = [subtract(triangle[1], triangle[0]), subtract(triangle[2], triangle[1]), subtract(triangle[0], triangle[2])];
        if (!distances.every((edge) => Math.abs(dot(edge, edge) - 4) < 0.001)) continue;
        let normal = normalize(cross(subtract(triangle[1], triangle[0]), subtract(triangle[2], triangle[0])));
        const center = triangle.reduce((sum, point) => sum.map((value, index) => value + point[index] / 3), [0, 0, 0]);
        if (dot(normal, center) < 0) {
          [triangle[1], triangle[2]] = [triangle[2], triangle[1]];
          normal = normal.map((value) => -value);
        }
        const xAxis = normalize(subtract(triangle[1], triangle[0]));
        const yAxis = cross(normal, xAxis);
        geometry.push({ points: triangle, normal, xAxis, yAxis });
      }
    }
  }

  let mood = 'all';
  let rolling = false;
  let displayedRoll = 20;
  let restRotation = { x: -18, y: -28, z: -6 };
  let faceElements = [];
  let rollTimer;
  let stageAnimation;

  function renderDie(target) {
    const size = target.clientWidth || 190;
    const side = size / radius;
    const unit = side / 2;
    const height = side * Math.sqrt(3) / 2;
    const lightDirection = normalize([-0.45, -0.7, 1]);
    const fragment = document.createDocumentFragment();

    const renderedFaces = geometry.map((face, index) => {
      const element = document.createElement('div');
      const label = document.createElement('span');
      const [a] = face.points;
      const { xAxis: x, yAxis: y, normal: n } = face;
      const matrix = [
        x[0], x[1], x[2], 0,
        y[0], y[1], y[2], 0,
        n[0], n[1], n[2], 0,
        a[0] * unit, a[1] * unit, a[2] * unit, 1,
      ];
      const light = 0.3 + Math.max(0, dot(n, lightDirection)) * 0.7;
      const color = [72, 45, 25].map((base, channel) => Math.round(base + ([126, 91, 45][channel] - base) * light));
      element.className = `d20-face${index + 1 === displayedRoll ? ' is-current' : ''}`;
      element.style.width = `${side}px`;
      element.style.height = `${height}px`;
      element.style.transform = `matrix3d(${matrix.join(',')})`;
      element.style.setProperty('--d20-number-size', `${Math.max(11, side * .23)}px`);
      element.style.setProperty('--face-color', `rgb(${color.join(',')})`);
      label.textContent = String(index + 1);
      element.append(label);
      fragment.append(element);
      return element;
    });
    target.replaceChildren(fragment);
    if (target === die) faceElements = renderedFaces;
  }

  function targetRotation(face) {
    const matrix = [face.xAxis, face.yAxis, face.normal];
    return {
      x: degrees(Math.atan2(-matrix[1][2], matrix[2][2])),
      y: degrees(Math.asin(Math.max(-1, Math.min(1, matrix[0][2])))),
      z: degrees(Math.atan2(-matrix[0][1], matrix[0][0])),
    };
  }

  function landingPosition() {
    const size = stage.offsetWidth || 180;
    const verticalPosition = window.innerWidth <= 700 ? .28 : .36;
    return {
      x: (window.innerWidth - size) / 2,
      y: window.innerHeight * verticalPosition - size / 2,
    };
  }

  function translate(x, y, scale = 1) {
    return `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  }

  function animateStage(origin) {
    const end = landingPosition();
    const endTransform = translate(end.x, end.y);
    stage.style.transform = endTransform;
    if (reducedMotion.matches) return;

    let keyframes;
    if (origin) {
      const size = stage.offsetWidth || 180;
      const startX = origin.left + origin.width / 2 - size / 2;
      const startY = origin.top + origin.height / 2 - size / 2;
      const distance = end.x - startX;
      const arc = Math.min(130, Math.abs(distance) * .16 + 56);
      keyframes = [
        { transform: translate(startX, startY, .55), offset: 0 },
        { transform: translate(startX + distance * .38, Math.min(startY, end.y) - arc, .88), offset: .42 },
        { transform: translate(startX + distance * .82, end.y + 32, 1.06), offset: .78 },
        { transform: endTransform, offset: 1 },
      ];
    } else {
      keyframes = [
        { transform: endTransform },
        { transform: translate(end.x, end.y - 24, .94), offset: .45 },
        { transform: translate(end.x, end.y + 8, 1.03), offset: .78 },
        { transform: endTransform },
      ];
    }
    if (stageAnimation) stageAnimation.cancel();
    stageAnimation = stage.animate(keyframes, { duration: 1600, easing: 'cubic-bezier(.22,.61,.36,1)' });
    stageAnimation.onfinish = () => {
      stage.style.transform = endTransform;
      stageAnimation = null;
    };
  }

  function closeScene(returnFocus = true) {
    clearTimeout(rollTimer);
    if (stageAnimation) {
      stageAnimation.cancel();
      stageAnimation = null;
    }
    rolling = false;
    scene.hidden = true;
    scene.classList.remove('has-result');
    result.hidden = true;
    die.classList.remove('is-rolling');
    heroTrigger.classList.remove('is-away');
    heroTrigger.disabled = false;
    if (displayedRoll === null) displayedRoll = 20;
    renderDie(heroDie);
    if (returnFocus) heroTrigger.focus({ preventScroll: true });
  }

  function startRoll(initial) {
    if (rolling) return;
    rolling = true;
    displayedRoll = null;
    rollButton.disabled = true;
    result.hidden = true;
    result.classList.remove('is-new');
    scene.classList.remove('has-result');
    hint.hidden = false;
    hint.textContent = initial ? 'Кубик судьбы выбирает игру…' : 'Кубик снова в воздухе…';
    stage.classList.remove('is-critical');
    faceElements.forEach((face) => face.classList.remove('is-current'));

    let origin;
    if (initial) {
      origin = heroDie.getBoundingClientRect();
      scene.hidden = false;
      heroTrigger.classList.add('is-away');
      heroTrigger.disabled = true;
      renderDie(die);
    }
    animateStage(origin);

    const matchingGames = mood === 'all' ? games : games.filter((game) => game.moods.includes(mood));
    const available = matchingGames.length ? matchingGames : games;
    const game = available[Math.floor(Math.random() * available.length)];
    const roll = Math.floor(Math.random() * 20) + 1;
    const target = targetRotation(geometry[roll - 1]);
    const duration = reducedMotion.matches ? 100 : 1600;
    const rotations = {
      x: [restRotation.x, target.x + 720],
      y: [restRotation.y, target.y + 1080],
      z: [restRotation.z, target.z + 720],
    };
    Object.entries(rotations).forEach(([axis, values]) => {
      ['from', 'to'].forEach((point, index) => die.style.setProperty(`--d20-${point}-${axis}`, `${values[index]}deg`));
    });
    die.classList.remove('is-rolling');
    void die.offsetWidth;
    if (!reducedMotion.matches) die.classList.add('is-rolling');

    rollTimer = setTimeout(() => {
      faceElements.forEach((face, index) => face.classList.toggle('is-current', index + 1 === roll));
      restRotation = target;
      Object.entries(target).forEach(([axis, value]) => die.style.setProperty(`--d20-rest-${axis}`, `${value}deg`));
      die.classList.remove('is-rolling');
      displayedRoll = roll;
      scene.querySelector('#game-roll').textContent = `Выпало ${roll}!`;
      scene.querySelector('#game-name').textContent = `Твоя игра — «${game.name}».`;
      scene.querySelector('#game-vibe').textContent = `Вайб партии: ${game.vibe}${/[.!?…]$/.test(game.vibe) ? '' : '.'}`;
      const meta = [
        game.players && `Игроки: ${game.players}`,
        game.time && `Время: ${game.time} мин`,
        game.age && `Возраст: ${game.age}`,
      ].filter(Boolean);
      const metaElement = scene.querySelector('#game-meta');
      metaElement.textContent = meta.join(' · ');
      metaElement.hidden = !meta.length;
      hint.hidden = true;
      result.hidden = false;
      scene.classList.add('has-result');
      void result.offsetWidth;
      result.classList.add('is-new');
      if (roll === 20) {
        stage.classList.add('is-critical');
        sparkBurst(die, 12);
      }
      rollButton.disabled = false;
      rollButton.focus({ preventScroll: true });
      rolling = false;
    }, duration);
  }

  renderDie(heroDie);
  heroTrigger.addEventListener('click', () => startRoll(true));
  rollButton.addEventListener('click', () => startRoll(false));
  closeButton.addEventListener('click', () => closeScene());
  scene.querySelector('[data-booking]').addEventListener('click', () => closeScene(false));

  window.addEventListener('resize', () => {
    renderDie(heroDie);
    if (scene.hidden || rolling) return;
    renderDie(die);
    const end = landingPosition();
    stage.style.transform = translate(end.x, end.y);
  });

  filters.forEach((button) => {
    button.addEventListener('click', () => {
      mood = button.dataset.mood;
      filters.forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle('is-active', active);
        filter.setAttribute('aria-pressed', String(active));
      });
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !scene.hidden) closeScene();
  });
}
