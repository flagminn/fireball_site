function initCalculator() {
  const durationInput = document.querySelector('#duration-range');
  const guestsInput = document.querySelector('#guests-range');
  const durationOutput = document.querySelector('#duration-output');
  const guestsOutput = document.querySelector('#guests-output');
  const minuteOutput = document.querySelector('#minute-total');
  const stopOutput = document.querySelector('#stop-total');
  const hint = document.querySelector('#calculator-hint');
  const note = document.querySelector('#calculator-note');
  const stopFlask = document.querySelector('.flask--stop');
  const stopBadge = document.querySelector('#stop-badge');
  let wasWinning = true;

  const setProgress = (input) => {
    const progress = ((Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min))) * 100;
    input.style.setProperty('--range-progress', `${progress}%`);
  };
  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return hours ? `${hours} ч${rest ? ` ${rest} мин` : ''}` : `${rest} мин`;
  };
  const update = () => {
    const minutes = Number(durationInput.value);
    const guests = Number(guestsInput.value);
    const minuteTotal = Math.max(minutes, pricing.minimumMinutes) * pricing.generalMinute * guests;
    const stopTotal = pricing.stopCheck * guests;
    const savingsTotal = minuteTotal - stopTotal;
    const savingsPerPerson = Math.max(0, pricing.generalMinute * Math.max(minutes, 60) - pricing.stopCheck);
    const isWinning = minutes >= pricing.breakEvenMinutes;
    durationOutput.textContent = formatDuration(minutes);
    guestsOutput.textContent = String(guests);
    minuteOutput.textContent = formatMoney(minuteTotal);
    stopOutput.textContent = formatMoney(stopTotal);
    document.querySelector('.flask--minute .flask__liquid').style.transform = `scaleY(${0.12 + 0.78 * minuteTotal / Math.max(minuteTotal, stopTotal)})`;
    document.querySelector('.flask--stop .flask__liquid').style.transform = `scaleY(${0.12 + 0.78 * stopTotal / Math.max(minuteTotal, stopTotal)})`;
    stopFlask.classList.toggle('is-winning', isWinning);
    if (isWinning) {
      hint.textContent = `Стоп-чек выгоднее на ${formatMoney(savingsPerPerson)} с человека — ${formatMoney(savingsTotal)} для компании!`;
      note.textContent = 'Дальше цена стоп-чека не растёт — можно спокойно затягивать финал.';
      stopBadge.textContent = `Выгоднее на ${formatMoney(savingsTotal)}!`;
      if (!wasWinning && window.gsap) window.gsap.fromTo(stopFlask, { scale: 0.97 }, { scale: 1, duration: 0.65, ease: 'back.out(1.7)' });
    } else if (minutes < 60) {
      hint.textContent = `Действует минимальная оплата: ${formatMoney(180)} с человека за первый час.`;
      note.textContent = `Поминутный тариф для компании — ${formatMoney(minuteTotal)}.`;
    } else if (minutes >= 174) {
      hint.textContent = 'Ещё немного — и стоп-чек зажжётся золотом.';
      note.textContent = `Пока поминутный тариф для компании — ${formatMoney(minuteTotal)}.`;
    } else {
      hint.textContent = `Пока выгоднее платить по минутам: ${formatMoney(minuteTotal)} для компании.`;
      note.textContent = 'Стоп-чек становится выгоднее с 3 ч 4 мин.';
    }
    wasWinning = isWinning;
    setProgress(durationInput);
    setProgress(guestsInput);
  };
  durationInput.addEventListener('input', update);
  guestsInput.addEventListener('input', update);
  update();
}

function initCookie() {
  const button = document.querySelector('.cookie-easter-egg');
  const message = document.querySelector('#cookie-message');
  let bites = 0;
  button.addEventListener('click', () => {
    if (bites >= 3) return;
    bites += 1;
    button.dataset.bites = String(bites);
    message.textContent = bites === 3 ? 'Печенье в инвентаре. За следующим — к мастеру таверны.' : bites === 1 ? '+1 к настроению' : 'Критически вкусно! +1 к настроению';
    for (let index = 0; index < 5; index += 1) {
      const crumb = document.createElement('i');
      crumb.className = 'cookie-crumb';
      crumb.style.setProperty('--x', `${8 + Math.random() * 20}px`);
      crumb.style.setProperty('--y', `${-16 + Math.random() * 36}px`);
      button.append(crumb);
      crumb.addEventListener('animationend', () => crumb.remove(), { once: true });
    }
    if (bites === 3) {
      button.disabled = true;
      button.setAttribute('aria-label', 'Печенье в инвентаре. За следующим — к мастеру таверны.');
    }
  });
}
