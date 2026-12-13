const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

const formatMoney = (value) => `${new Intl.NumberFormat('ru-RU').format(value)} ₽`;

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  if (!copied) throw new Error('Copy command unavailable');
}

let toastTimer;
function showToast(message) {
  const toast = document.querySelector('.copy-toast');
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('is-visible');
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
}

function sparkBurst(element, count = 10) {
  if (reducedMotion.matches) return;
  const rect = element.getBoundingClientRect();
  const layer = document.querySelector('.spark-layer');
  for (let index = 0; index < count; index += 1) {
    const spark = document.createElement('i');
    const angle = (Math.PI * 2 * index) / count + Math.random() * 0.4;
    const distance = 24 + Math.random() * 38;
    spark.className = 'action-spark';
    spark.style.left = `${rect.left + rect.width / 2}px`;
    spark.style.top = `${rect.top + rect.height / 2}px`;
    spark.style.setProperty('--sx', `${Math.cos(angle) * distance}px`);
    spark.style.setProperty('--sy', `${Math.sin(angle) * distance}px`);
    layer.append(spark);
    spark.addEventListener('animationend', () => spark.remove(), { once: true });
  }
}

function getDialogFocusable(dialog) {
  return [...dialog.querySelectorAll('a[href]:not([aria-disabled="true"]), button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex="0"]')]
    .filter((element) => !element.hidden && element.getClientRects().length);
}
