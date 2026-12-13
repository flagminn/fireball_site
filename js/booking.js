function initBooking() {
  const dialog = document.querySelector('#booking-dialog');
  const telegram = dialog.querySelector('#booking-telegram');
  const vk = dialog.querySelector('#booking-vk');
  telegram.href = bookingLinks.telegram;
  vk.href = bookingLinks.vk;

  document.querySelectorAll('[data-booking]').forEach((button) => {
    button.addEventListener('click', () => {
      const openDialog = document.querySelector('dialog[open]');
      if (openDialog && openDialog !== dialog) openDialog.close();
      if (!dialog.open) dialog.showModal();
      document.body.classList.add('is-locked');
    });
  });

  dialog.addEventListener('close', () => document.body.classList.remove('is-locked'));
}
