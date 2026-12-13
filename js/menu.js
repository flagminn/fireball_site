function initMenu() {
  const tabs = document.querySelector('#menu-tabs');
  const grid = document.querySelector('#drink-grid');
  const description = document.querySelector('#menu-tab-description');
  const categories = [
    ...tavernMenu.categories,
    {
      id: 'corkage',
      title: 'Пробковый сбор',
      items: tavernMenu.corkage_fee.items.map((item, index) => ({
        id: `corkage-${index}`,
        name: item.name,
        ingredients: tavernMenu.corkage_fee.note,
        variants: [{ size: item.volume, price: item.price }],
      })),
    },
  ];
  const number = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });
  let activeTab = categories[0].id;
  let activeItemId = '';

  tabs.innerHTML = categories.map((category, index) => `<button type="button" id="menu-tab-${category.id}" data-tab="${category.id}" role="tab" aria-controls="drink-grid" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${category.title}</button>`).join('');
  grid.setAttribute('role', 'tabpanel');

  const itemMarkup = (item) => {
    const variant = item.variants[0];
    const tags = item.tags?.length ? `<span class="menu-item-tags">${item.tags.map((tag) => `<span>${tag === 'hot' ? 'горячий' : 'холодный'}</span>`).join('')}</span>` : '';
    const variants = item.variants.length > 1
      ? `<select class="menu-variant" aria-label="Порция: ${item.name}">${item.variants.map((option, index) => `<option value="${index}">${option.size}</option>`).join('')}</select>`
      : `<span class="menu-size">${variant.size}</span>`;
    return `<tr class="menu-item" data-item="${item.id}" tabindex="0">
      <th scope="row"><span class="menu-item__name">${item.name}</span>${item.subcategory ? `<span class="menu-item__subcategory">${item.subcategory}</span>` : ''}${tags}</th>
      <td>${variants}</td>
      <td class="menu-item__price">${number.format(variant.price)} ₽</td>
    </tr>`;
  };

  const inspectorMarkup = (item, variant) => {
    const nutrition = variant.kcal === undefined ? '' : `<div class="menu-nutrition" aria-label="КБЖУ на порцию">
      <div><strong>${number.format(variant.kcal)}</strong><span>ккал</span></div>
      <div><strong>${number.format(variant.protein)} г</strong><span>белки</span></div>
      <div><strong>${number.format(variant.fat)} г</strong><span>жиры</span></div>
      <div><strong>${number.format(variant.carbs)} г</strong><span>углеводы</span></div>
    </div>`;
    return `<p class="panel-kicker">Состав и КБЖУ</p><h3>${item.name}</h3><p class="menu-inspector__size">${variant.size} · ${number.format(variant.price)} ₽</p><p class="menu-inspector__ingredients">${item.ingredients}</p>${nutrition}`;
  };

  const selectItem = (row) => {
    const category = categories.find((item) => item.id === activeTab);
    const item = category.items.find((entry) => entry.id === row.dataset.item);
    const variant = item.variants[Number(row.querySelector('.menu-variant')?.value || 0)];
    activeItemId = item.id;
    grid.querySelectorAll('.menu-item').forEach((entry) => entry.classList.toggle('is-active', entry === row));
    row.querySelector('.menu-item__price').textContent = `${number.format(variant.price)} ₽`;
    const inspector = grid.querySelector('.menu-inspector__content');
    inspector.innerHTML = inspectorMarkup(item, variant);
    if (window.gsap && !reducedMotion.matches) {
      window.gsap.fromTo(inspector, { opacity: .35, y: 5 }, { opacity: 1, y: 0, duration: .24, ease: 'power2.out', overwrite: true });
    }
  };

  const render = (tabId, animate = true) => {
    activeTab = tabId;
    activeItemId = '';
    const category = categories.find((item) => item.id === tabId);
    tabs.querySelectorAll('button').forEach((button) => {
      const selected = button.dataset.tab === tabId;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    description.textContent = tabId === 'corkage'
      ? tavernMenu.corkage_fee.note
      : `${category.items.length} позиций · Наведи на строку или выбери её касанием, чтобы увидеть состав и КБЖУ.`;
    grid.setAttribute('aria-labelledby', `menu-tab-${tabId}`);
    grid.innerHTML = `<aside class="menu-inspector" aria-live="polite" aria-atomic="true"><div class="menu-inspector__content"></div></aside>
      <div class="menu-table-wrap"><table class="menu-table"><caption>${category.title}</caption><thead><tr><th scope="col">Позиция</th><th scope="col">Порция</th><th scope="col">Цена</th></tr></thead><tbody>${category.items.map(itemMarkup).join('')}</tbody></table></div>`;
    selectItem(grid.querySelector('.menu-item'));
    if (animate && window.gsap && !reducedMotion.matches) {
      window.gsap.fromTo(grid.querySelector('.menu-table-wrap'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35, ease: 'power2.out' });
    }
  };

  tabs.addEventListener('click', (event) => {
    const button = event.target.closest('[data-tab]');
    if (button && button.dataset.tab !== activeTab) render(button.dataset.tab);
  });
  tabs.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const current = categories.findIndex((category) => category.id === activeTab);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? categories.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + categories.length) % categories.length;
    render(categories[next].id);
    tabs.querySelector(`[data-tab="${categories[next].id}"]`).focus();
  });

  grid.addEventListener('pointerover', (event) => {
    const row = event.target.closest('.menu-item');
    if (row && row.dataset.item !== activeItemId) selectItem(row);
  });
  grid.addEventListener('focusin', (event) => {
    const row = event.target.closest('.menu-item');
    if (row) selectItem(row);
  });
  grid.addEventListener('click', (event) => {
    const row = event.target.closest('.menu-item');
    if (row) selectItem(row);
  });
  grid.addEventListener('change', (event) => {
    if (event.target.matches('.menu-variant')) selectItem(event.target.closest('.menu-item'));
  });

  document.querySelector('#takeaway-button').addEventListener('click', () => {
    render('coffee');
    grid.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
    setTimeout(() => grid.querySelector('.menu-item')?.focus(), reducedMotion.matches ? 0 : 450);
  });

  render(activeTab, false);
}
