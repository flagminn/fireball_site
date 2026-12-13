function initLinks() {
  document.querySelectorAll('[data-link]').forEach((link) => {
    const url = links[link.dataset.link];
    if (url) {
      link.href = url;
      return;
    }
    link.removeAttribute('href');
    link.setAttribute('aria-disabled', 'true');
    link.setAttribute('tabindex', '-1');
    link.addEventListener('click', (event) => event.preventDefault());
  });
}

function initPhoneCopy() {
  const button = document.querySelector('.copy-phone');
  button.addEventListener('click', async () => {
    try {
      await copyText(club.phoneDisplay);
      showToast('Скопировано в инвентарь!');
      sparkBurst(button, 10);
    } catch {
      showToast(`Номер для вызова: ${club.phoneDisplay}`);
    }
  });
}

function initFriendInvite() {
  const button = document.querySelector('.invite-friend');
  button.addEventListener('click', async () => {
    try {
      await copyText(friendInvitation);
      showToast('Приглашение скопировано — отправь его другу!');
      sparkBurst(button, 10);
    } catch {
      showToast('Не удалось скопировать приглашение. Попробуй ещё раз.');
    }
  });
}
