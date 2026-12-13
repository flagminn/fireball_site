function initScratchCoupon() {
  const coupon = document.querySelector('#scratch-coupon');
  const canvas = coupon.querySelector('canvas');
  const context = canvas.getContext('2d', { willReadFrequently: true });
  const revealButton = document.querySelector('#scratch-reveal');
  const reviewLinks = coupon.parentElement.querySelector('.review-links');
  let revealed = false;
  let drawing = false;
  let lastPoint = null;
  let strokes = 0;
  let ratio = 1;

  const reveal = () => {
    if (revealed) return;
    revealed = true;
    coupon.classList.add('is-revealed');
    revealButton.hidden = true;
    reviewLinks.hidden = false;
    canvas.setAttribute('aria-hidden', 'true');
  };
  const paintLayer = () => {
    const rect = coupon.getBoundingClientRect();
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const gradient = context.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, '#626a6a');
    gradient.addColorStop(.25, '#a8aeaa');
    gradient.addColorStop(.5, '#596260');
    gradient.addColorStop(.75, '#bbc0b9');
    gradient.addColorStop(1, '#5d6463');
    context.fillStyle = gradient;
    context.fillRect(0, 0, rect.width, rect.height);
    context.globalAlpha = .14;
    for (let index = 0; index < 80; index += 1) {
      context.fillStyle = index % 2 ? '#ffffff' : '#202725';
      context.fillRect(Math.random() * rect.width, Math.random() * rect.height, 1 + Math.random() * 10, 1);
    }
    context.globalAlpha = 1;
  };
  const point = (event) => {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  const erase = (from, to, touch) => {
    const radius = touch ? 32 : 24;
    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    const steps = Math.max(1, Math.ceil(distance / (radius / 2)));
    context.globalCompositeOperation = 'destination-out';
    for (let step = 0; step <= steps; step += 1) {
      const x = from.x + (to.x - from.x) * (step / steps);
      const y = from.y + (to.y - from.y) * (step / steps);
      const brush = context.createRadialGradient(x, y, radius * .35, x, y, radius);
      brush.addColorStop(0, 'rgba(0,0,0,1)');
      brush.addColorStop(1, 'rgba(0,0,0,0)');
      context.fillStyle = brush;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }
    context.globalCompositeOperation = 'source-over';
    coupon.querySelector('.scratch-coupon__label').style.opacity = '0';
    strokes += 1;
    if (strokes % 12 === 0) checkProgress();
  };
  const checkProgress = () => {
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let samples = 0;
    for (let index = 3; index < pixels.length; index += 4 * 24) {
      samples += 1;
      if (pixels[index] < 40) cleared += 1;
    }
    if (cleared / samples >= .55) reveal();
  };
  canvas.addEventListener('pointerdown', (event) => {
    if (revealed) return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    drawing = true;
    lastPoint = point(event);
    erase(lastPoint, lastPoint, event.pointerType === 'touch');
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!drawing || revealed) return;
    event.preventDefault();
    const next = point(event);
    erase(lastPoint, next, event.pointerType === 'touch');
    lastPoint = next;
  });
  const stop = () => { drawing = false; lastPoint = null; checkProgress(); };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);
  revealButton.addEventListener('click', reveal);
  if (reducedMotion.matches) reveal();
  else {
    new ResizeObserver(() => { if (!revealed) paintLayer(); }).observe(coupon);
    paintLayer();
  }
}
