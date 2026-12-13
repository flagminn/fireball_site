function initD20() {
  const dialog = document.querySelector('#d20-dialog');
  const die = dialog.querySelector('.d20-die');
  const stage = dialog.querySelector('.d20-stage');
  const rollButton = dialog.querySelector('#roll-d20');
  const result = dialog.querySelector('#game-result');
  const filters = [...dialog.querySelectorAll('[data-mood]')];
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

  function renderDie() {
    const size = die.clientWidth || 190;
    const side = size / radius;
    const unit = side / 2;
    const height = side * Math.sqrt(3) / 2;
    const lightDirection = normalize([-0.45, -0.7, 1]);
    const fragment = document.createDocumentFragment();

    faceElements = geometry.map((face, index) => {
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
      element.style.setProperty('--face-color', `rgb(${color.join(',')})`);
      label.textContent = String(index + 1);
      element.append(label);
      fragment.append(element);
      return element;
    });
    die.replaceChildren(fragment);
  }

  function targetRotation(face) {
    const matrix = [face.xAxis, face.yAxis, face.normal];
    return {
      x: degrees(Math.atan2(-matrix[1][2], matrix[2][2])),
      y: degrees(Math.asin(Math.max(-1, Math.min(1, matrix[0][2])))),
      z: degrees(Math.atan2(-matrix[0][1], matrix[0][0])),
    };
  }

  document.querySelectorAll('[data-open-d20]').forEach((button) => {
    button.addEventListener('click', () => {
      dialog.showModal();
      document.body.classList.add('is-locked');
      renderDie();
    });
  });

  window.addEventListener('resize', () => {
    if (dialog.open && !rolling) renderDie();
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

  rollButton.addEventListener('click', () => {
    if (rolling) return;
    rolling = true;
    displayedRoll = null;
    rollButton.disabled = true;
    result.hidden = true;
    result.classList.remove('is-new');
    stage.classList.remove('is-critical');
    faceElements.forEach((face) => face.classList.remove('is-current'));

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
      dialog.querySelector('#game-roll').textContent = `Выпало ${roll}!`;
      dialog.querySelector('#game-name').textContent = `Твоя игра — «${game.name}».`;
      dialog.querySelector('#game-vibe').textContent = `Вайб партии: ${game.vibe}${/[.!?…]$/.test(game.vibe) ? '' : '.'}`;
      const meta = [
        game.players && `Игроки: ${game.players}`,
        game.time && `Время: ${game.time} мин`,
        game.age && `Возраст: ${game.age}`,
      ].filter(Boolean);
      const metaElement = dialog.querySelector('#game-meta');
      metaElement.textContent = meta.join(' · ');
      metaElement.hidden = !meta.length;
      result.hidden = false;
      void result.offsetWidth;
      result.classList.add('is-new');
      if (roll === 20) {
        stage.classList.add('is-critical');
        sparkBurst(die, 12);
      }
      rollButton.textContent = 'Бросить ещё раз';
      rollButton.disabled = false;
      rolling = false;
    }, duration);
  });

  dialog.addEventListener('close', () => {
    clearTimeout(rollTimer);
    rolling = false;
    rollButton.disabled = false;
    die.classList.remove('is-rolling');
    document.body.classList.remove('is-locked');
  });
}
