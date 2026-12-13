function initQuest() {
  const form = document.querySelector('#quest-form');
  const result = document.querySelector('#quest-result');
  const output = document.querySelector('#quest-text');
  const status = document.querySelector('#quest-status');
  const error = document.querySelector('#quest-error');
  const submit = form.querySelector('[type="submit"]');
  const dateInput = form.elements.date;
  const ufaDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Yekaterinburg', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  dateInput.min = ufaDate;

  form.elements.service.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      const format = radio.value === 'Выездной мастер' ? 'На выезде' : 'В клубе';
      form.elements.format.forEach((option) => { option.checked = option.value === format; });
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      error.textContent = 'Заполни дату, время, количество участников и контакт для связи.';
      form.reportValidity();
      return;
    }
    error.textContent = '';
    submit.disabled = true;
    const value = (name) => form.elements[name].value.trim();
    const text = `Привет, «Огненный Шар»! Хочу оставить заявку на игру.\n\nСобытие: ${value('service')}\nФормат: ${value('format')}\nДата и время: ${value('date')}, ${value('time')}\nКомпания: ${value('guests')} чел.\nОпыт: ${value('experience')}\nЖанр: ${value('genre')}\nКомментарий: ${value('comment') || '—'}\nКонтакт для связи: ${value('contact')}\n\nПодскажите, пожалуйста, свободен ли мастер и какова итоговая стоимость?`;
    output.textContent = text;
    form.classList.remove('is-stamped', 'is-shaking');
    void form.offsetWidth;
    form.classList.add('is-stamped', 'is-shaking');
    await new Promise((resolve) => setTimeout(resolve, 440));
    result.hidden = false;
    const pageUrl = window.location.protocol.startsWith('http') ? window.location.href.split('#')[0] : '';
    document.querySelector('#quest-telegram').href = `https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(text)}`;
    document.querySelector('#quest-vk').href = `https://vk.com/share.php?url=${encodeURIComponent(pageUrl)}&title=${encodeURIComponent(text)}`;
    try {
      await copyText(text);
      status.textContent = 'Печать поставлена! Заявка скопирована — отправь её мастеру.';
    } catch {
      status.textContent = 'Печать готова. Выдели текст заявки и скопируй его вручную.';
      output.focus();
    }
    submit.disabled = false;
  });
}
