function renderServices() {
  document.querySelector('#rpg-services').innerHTML = services.map((service, index) => `<article class="rpg-service reveal-item"><span class="price-card__rune">0${index + 1}</span><h3>${service.title}</h3><strong class="rpg-service__price">${service.price}</strong><p>${service.description}</p><small>${service.note}</small></article>`).join('');
}

function initDialogs() {
  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.querySelectorAll('[data-close-dialog]').forEach((button) => button.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('cancel', () => document.body.classList.remove('is-locked'));
  });
}

renderServices();
initHeader();
initLinks();
initBooking();
initD20();
initCalculator();
initCookie();
initQuest();
initMenu();
initScratchCoupon();
initTeam();
initWeekGames();
initGallery();
initFaq();
initPhoneCopy();
initFriendInvite();
initDialogs();

document.documentElement.classList.add('motion-ready');
initReveals();
initGsapIntro();
initHeroMotion();
initHeroSparks();
