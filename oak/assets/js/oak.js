
const services = [
  { id: 'classic', category: 'hair', name: 'Мужская стрижка', price: 1400, time: 45, image: 'cut', position: '62% 48%', description: 'Подберём форму по типу волос и привычной укладке. В стоимость входят мытьё головы, стрижка и укладка.' },
  { id: 'fade', category: 'hair', name: 'Фейд', price: 1700, time: 60, image: 'shop', position: '59% 63%', description: 'Плавный переход длины от висков и затылка к макушке. Уровень перехода согласуем перед стрижкой.' },
  { id: 'beard', category: 'beard', name: 'Моделирование бороды', price: 950, time: 30, image: 'shop', position: '30% 23%', description: 'Оформим контур щёк и шеи, выровняем длину и нанесём масло для бороды.' },
  { id: 'combo', category: 'combo', name: 'Стрижка и борода', price: 2100, time: 75, image: 'cut', position: '44% 34%', description: 'Стрижка, укладка и моделирование бороды за один визит.' },
  { id: 'buzz', category: 'hair', name: 'Стрижка машинкой', price: 850, time: 25, image: 'cut', position: '68% 61%', description: 'Ровная длина под насадку, окантовка и мытьё головы.' },
  { id: 'shave', category: 'beard', name: 'Бритьё с полотенцем', price: 1200, time: 35, image: 'shop', position: '40% 30%', description: 'Подготовим кожу горячим полотенцем, выполним бритьё и нанесём успокаивающий бальзам.' }
];
const categories = [
  { id: 'hair', name: 'Стрижки', image: 'cut', position: '50% 49%' },
  { id: 'beard', name: 'Борода и бритьё', image: 'shop', position: '40% 24%' },
  { id: 'combo', name: 'Комплексы', image: 'shop', position: '60% 70%' }
];
const reviews = [
  { name: 'Илья', image: 'cut', text: 'Объяснил на словах, как хочу подстричься, и мастер сразу понял. Дома укладываю волосы за пару минут.' },
  { name: 'Максим', image: 'shop', text: 'Пришёл на оформление бороды. Мастер сохранил длину и сделал аккуратный контур.' },
  { name: 'Антон', image: 'cut', text: 'Взял стрижку с бородой. Удобно, что всё сделали за один визит.' }
];
const page = document.documentElement.dataset.page;
const search = new URLSearchParams(location.search);
const main = document.querySelector('#main');
const overlay = document.querySelector('#overlay');
const notice = document.querySelector('#notice');
const money = amount => new Intl.NumberFormat('ru-RU').format(amount) + ' ₽';
const find = id => services.find(service => service.id === id);
const photo = (image, alt = '', position = 'center') => `<img src="assets/img/${image}.png" alt="${alt}" style="object-position:${position}">`;
const action = (url, label, style = '') => `<a class="cta ${style}" href="${url}">${label}</a>`;
const intro = (title, description = '') => `<section class="mast"><h1>${title}</h1>${description ? `<p>${description}</p>` : ''}</section>`;
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem('oak.' + key)) ?? fallback; }
  catch { return fallback; }
};
function save(key, value) {
  try {
    localStorage.setItem('oak.' + key, JSON.stringify(value));
    return true;
  } catch {
    flash('Браузер заблокировал сохранение. Проверьте настройки хранилища.');
    return false;
  }
}
function basket() {
  const saved = read('basket', {});
  return Object.fromEntries(services.map(service => [service.id, saved?.[service.id]])
    .filter(([, count]) => Number.isInteger(count) && count > 0 && count <= 9));
}
const entries = () => Object.entries(basket());
const total = () => entries().reduce((sum, [id, count]) => sum + find(id).price * count, 0);
const nav = (id, label) => `<a href="${id}.html"${page === id ? ' aria-current="page"' : ''}>${label}</a>`;
let flashTimeout;
function flash(message) {
  notice.textContent = message;
  clearTimeout(flashTimeout);
  flashTimeout = setTimeout(() => { notice.textContent = ''; }, 3400);
}
function header() {
  document.querySelector('#header').innerHTML = `<div class="wrap top">
    <a class="brand" href="index.html" aria-label="ДУБ — главная"><span class="mark" aria-hidden="true">Д</span>ДУБ</a>
    <nav class="navlinks" aria-label="Главное меню">${nav('index', 'Главная')}${nav('catalog', 'Услуги')}${nav('team', 'Команда')}${nav('contacts', 'Контакты')}</nav>
    <div class="top-actions"><button type="button" class="cta line small install-nav" data-install>Установить</button>
    <a class="cart-link" href="cart.html">Корзина <span id="count" class="count"></span></a></div>
  </div>`;
  updateCount();
  document.querySelector('#footer').innerHTML = `<div class="footer"><div class="wrap">
    <a href="index.html" class="brand"><span class="mark" aria-hidden="true">Д</span>ДУБ</a>
    <nav class="navlinks" aria-label="Дополнительные ссылки">${nav('soon', 'Скоро будет')}${nav('contacts', 'Контакты')}<button class="cta line small" data-install>Установить</button></nav>
    <small>Учебный проект · барбершоп и отзывы вымышлены</small>
  </div></div>`;
}
function updateCount() {
  document.querySelector('#count').textContent = entries().reduce((sum, [, count]) => sum + count, 0);
}
function card(service) {
  const link = `service.html?id=${service.id}`;
  return `<article class="service-card">
    <a href="${link}" aria-label="${service.name}">${photo(service.image, '', service.position)}</a>
    <div class="inner"><span class="kicker">${service.time} мин</span><h3><a href="${link}">${service.name}</a></h3>
    <p>${service.description}</p><div class="price-row"><span class="price">${money(service.price)}</span>
    <button class="cta line small" data-add="${service.id}" aria-label="Добавить: ${service.name}">Добавить <span aria-hidden="true">+</span></button></div></div>
  </article>`;
}
function home() {
  main.innerHTML = `<section class="hero"><div class="hero-copy"><span class="kicker">Барбершоп · Симферополь</span>
      <h1>Стрижка<br><em>по&nbsp;форме.</em></h1>
      <p>Подберём стрижку, оформим бороду и покажем, как повторить укладку дома.</p>
      ${action('catalog.html', 'Выбрать услугу <span aria-hidden="true">↗</span>', 'gold')}</div>
      <div class="hero-media">${photo('cut', 'Барбер расчёсывает волосы перед стрижкой')}</div></section>
    <section class="section"><div class="section-head"><h2 id="category-title">Категории услуг</h2>
      <div class="carousel-actions"><button class="circle" id="prev" aria-label="Предыдущая категория">←</button><button class="circle" id="next" aria-label="Следующая категория">→</button></div></div>
      <div id="categories" class="splide" aria-labelledby="category-title"><div class="splide__track"><ul class="splide__list">
      ${categories.map(category => `<li class="splide__slide"><a class="cat" href="catalog.html?category=${category.id}">${photo(category.image, '', category.position)}<span>${category.name}<b aria-hidden="true">↗</b></span></a></li>`).join('')}
      </ul></div></div></section>
    <section class="section"><div class="section-head"><h2>Отзывы гостей</h2></div><div class="stories">
      ${reviews.map((review, index) => `<button class="story" data-story="${index}" aria-label="Сторис: ${review.name}">${photo(review.image, '', index === 1 ? '30% 20%' : '70% 40%')}${review.name}</button>`).join('')}</div></section>
    <section class="section"><div class="section-head"><h2>Часто выбирают</h2><a class="text-link" href="catalog.html">Все услуги ↗</a></div>
      <div class="grid">${[services[0], services[2], services[3]].map(card).join('')}</div></section>
    <section class="section promo"><div><span class="kicker">Предложение недели</span><h2>Стрижка и борода</h2>
      <p>Две услуги за один визит · ${money(find('combo').price)}</p><p id="promo-status">До конца предложения</p></div><div class="clock" aria-label="Обратный отсчёт" id="clock"></div>
      ${action('service.html?id=combo', 'Смотреть комплекс', 'gold')}</section>
    <section class="section split"><div><span class="kicker">Обратная связь</span><h2>Напишите нам</h2><p>Оставьте вопрос об услугах или поделитесь впечатлениями о визите.</p></div>
      <form class="form-panel" id="feedback"><label class="field">Имя<input name="name" autocomplete="name" maxlength="80" required></label>
      <label class="field">Электронная почта<input type="email" name="email" autocomplete="email" maxlength="120" required></label>
      <label class="field">Сообщение<textarea name="message" maxlength="1200" required></textarea></label>
      <button class="cta">Сохранить сообщение</button><p class="form-note">В учебной версии сообщение хранится на этом устройстве.</p><div class="form-result" role="status"></div></form></section>`;
  const slider = new Splide('#categories', { type: 'loop', perPage: 3, perMove: 1, gap: '14px', pagination: false, arrows: false, breakpoints: { 850: { perPage: 2 }, 480: { perPage: 1, padding: { right: '22%' } } } }).mount();
  document.querySelector('#prev').onclick = () => slider.go('<');
  document.querySelector('#next').onclick = () => slider.go('>');
  const week = new Date();
  week.setHours(0, 0, 0, 0);
  week.setDate(week.getDate() + (7 - (week.getDay() + 6) % 7));
  const deadline = read('offerEnd', 0) || week.getTime();
  if (!read('offerEnd', 0)) save('offerEnd', deadline);
  const tick = () => {
    const seconds = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
    const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
    document.querySelector('#clock').innerHTML = ['дн.', 'ч.', 'мин.', 'сек.'].map((unit, i) => `<span><b>${String(values[i]).padStart(2, '0')}</b>${unit}</span>`).join('');
    if (!seconds) document.querySelector('#promo-status').textContent = 'Предложение завершилось';
  };
  tick();
  setInterval(tick, 1000);
  document.querySelector('#feedback').onsubmit = event => {
    event.preventDefault();
    const form = event.currentTarget;
    const message = Object.fromEntries(new FormData(form));
    if (!message.name.trim() || !message.message.trim()) return flash('Введите имя и сообщение.');
    const saved = read('feedback', []);
    if (save('feedback', [...saved, { ...message, created: new Date().toISOString() }])) {
      form.reset();
      form.querySelector('.form-result').textContent = 'Сообщение сохранено на этом устройстве.';
    }
  };
}
function catalog() {
  const filter = categories.some(category => category.id === search.get('category')) ? search.get('category') : '';
  const filters = [{ id: '', name: 'Все услуги' }, ...categories];
  const visible = filter ? services.filter(service => service.category === filter) : services;
  main.innerHTML = intro('Услуги и цены', 'Выберите услуги для визита. В карточке указаны длительность и стоимость.') +
    `<nav class="filters mb-4" aria-label="Категории услуг">${filters.map(({ id, name }) => `<a class="chip" href="catalog.html${id ? `?category=${id}` : ''}"${id === filter ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</nav><div class="grid">${visible.map(card).join('')}</div>`;
}
function service() {
  const id = search.get('id');
  const item = id ? find(id) : services[0];
  if (!item) {
    main.innerHTML = intro('Услуга не найдена') + action('catalog.html', 'Открыть каталог');
    return;
  }
  document.title = item.name + ' · ДУБ';
  main.innerHTML = `<p class="mt-4"><a class="text-link" href="catalog.html?category=${item.category}">← К услугам</a></p>
    <article class="detail">${photo(item.image, 'Работа барбера', item.position)}<div class="panel">
    <span class="kicker">${categories.find(({ id }) => id === item.category).name} · ${item.time} мин</span>
    <h1>${item.name}</h1><p>${item.description}</p><p class="price">${money(item.price)}</p><div class="actions">
    <button class="cta" data-add="${item.id}">В корзину</button>${action('cart.html', 'К корзине →', 'line')}</div></div></article>`;
}
function cart() {
  main.innerHTML = intro('Корзина') + (entries().length ? `<div class="panel">
    ${entries().map(([id, count]) => `<div class="cart-row"><div><a class="text-link" href="service.html?id=${id}">${find(id).name}</a><br>${money(find(id).price)} за услугу</div>
    <div class="actions"><button class="circle" data-minus="${id}" aria-label="Уменьшить количество: ${find(id).name}">−</button>
    <span aria-label="Количество">${count}</span><button class="circle" data-add="${id}" aria-label="Увеличить количество: ${find(id).name}">+</button>
    <button class="cta line small" data-remove="${id}" aria-label="Удалить: ${find(id).name}">Удалить</button></div><span class="price">${money(find(id).price * count)}</span></div>`).join('')}
    <div class="total"><span>Итого</span><span>${money(total())}</span></div>
    ${action('checkout.html', 'Оформить запись →')}</div>` : `<div class="panel"><p>Добавьте услуги, чтобы оформить запись.</p>${action('catalog.html', 'Выбрать услуги')}</div>`);
}
function localDate(date = new Date()) {
  const part = value => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${part(date.getMonth() + 1)}-${part(date.getDate())}`;
}
function checkout() {
  const items = entries();
  const lastOrder = read('lastOrder', null);
  const placed = lastOrder && search.get('saved') === lastOrder.id;
  main.innerHTML = intro('Оформление записи') + (placed ? `<div class="panel"><h2>Заявка сохранена</h2><p>Номер заявки · ${lastOrder.id}</p><p>Заявка сохранена на этом устройстве. Время визита требует подтверждения администратора.</p>${action('index.html', 'На главную')}</div>` :
    !items.length ? `<div class="panel"><p>Добавьте хотя бы одну услугу.</p>${action('catalog.html', 'К услугам')}</div>` :
    `<div class="split"><form class="form-panel" id="booking">
      <label class="field">Имя<input name="name" autocomplete="name" maxlength="80" required></label>
      <label class="field">Телефон<input name="phone" type="tel" autocomplete="tel" maxlength="25" required></label>
      <div class="split"><label class="field">Дата<input type="date" name="date" min="${localDate()}" required></label>
      <label class="field">Время<input type="time" name="time" min="10:00" max="19:30" step="900" required></label></div>
      <label class="field">Пожелания<textarea name="comment" maxlength="600"></textarea></label>
      <button class="cta">Сохранить заявку</button><p class="form-note">Данные сохранятся на этом устройстве.</p></form>
      <aside class="panel"><h3>Ваш визит</h3>${items.map(([id, count]) => `<div class="cart-row"><span>${find(id).name} × ${count}</span><strong>${money(find(id).price * count)}</strong></div>`).join('')}
      <div class="total"><span>Итого</span><span>${money(total())}</span></div><a class="text-link" href="cart.html">Изменить корзину</a></aside></div>`);
  const form = document.querySelector('#booking');
  if (!form) return;
  form.onsubmit = event => {
    event.preventDefault();
    const details = Object.fromEntries(new FormData(form));
    if (!details.name.trim() || details.phone.replace(/\D/g, '').length < 10) return flash('Введите имя и телефон с кодом города или оператора.');
    if (new Date(`${details.date}T${details.time}`) <= new Date()) return flash('Выберите время в будущем.');
    const orderItems = entries();
    if (!orderItems.length) return checkout();
    const id = Date.now().toString(36).toUpperCase();
    if (!save('lastOrder', { id, details, items: orderItems, total: total() })) return;
    if (!save('basket', {})) return;
    location.replace(`checkout.html?saved=${id}`);
  };
}
function soon() {
  main.innerHTML = intro('Скоро будет') + `<div class="split"><div class="panel">
    <span class="kicker">Готовим новую услугу</span><h2>Камуфляж седины</h2>
    <p class="mt-3">Мягкое тонирование волос и бороды с подбором оттенка. Ориентировочная длительность — 30 минут.</p>
    ${action('contacts.html', 'Уточнить дату запуска', 'line')}</div>${photo('cut', 'Барбер работает с волосами')}</div>`;
}
function contacts() {
  main.innerHTML = intro('Контакты', 'Симферополь') + `<div class="split"><section class="panel">
    <h2>Как нас найти</h2><p class="mt-3">ул. Пушкина, 18<br>Вход со стороны улицы</p>
    <h3>Режим работы</h3><p>Ежедневно, 10:00–20:00</p><h3>Телефон</h3><p>+7 (000) 000-00-00</p>
    <p class="form-note">Адрес и телефон указаны для демонстрации.</p>${action('index.html#feedback', 'Обратная связь', 'line')}</section>
    <div class="feature-photo">${photo('shop', 'Рабочее место в барбершопе')}</div></div>`;
}
function team() {
  const members = [
    { name: 'Артём Волков', role: 'Старший барбер', image: 'shop', position: '27% 28%', text: 'Работает с классическими формами и стрижками ножницами.' },
    { name: 'Денис Климов', role: 'Барбер', image: 'cut', position: '25% 30%', text: 'Делает фейды, короткие стрижки и моделирует бороду.' }
  ];
  main.innerHTML = intro('Наша команда', 'Познакомьтесь с мастерами ДУБА.') + `<div class="split">${members.map(member => `<article class="service-card">${photo(member.image, 'Барбер за работой', member.position)}<div class="inner"><span class="kicker">${member.role}</span><h3>${member.name}</h3><p>${member.text}</p></div></article>`).join('')}</div>`;
}

let storyTimer;
function story(start) {
  let index = start;
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-label', 'Отзывы гостей');
  overlay.append(dialog);
  function show() {
    clearInterval(storyTimer);
    const review = reviews[index];
    dialog.innerHTML = `<button class="circle close" aria-label="Закрыть">×</button><div class="progress-line"><span></span></div>
      <span class="kicker">${index + 1} / ${reviews.length}</span><h2>${review.name}</h2><blockquote>«${review.text}»</blockquote>
      <div class="actions"><button class="cta line small" data-direction="-1">← Назад</button><button class="cta small" data-direction="1">${index === reviews.length - 1 ? 'Завершить' : 'Далее →'}</button></div>`;
    dialog.querySelector('.close').onclick = () => dialog.close();
    for (const button of dialog.querySelectorAll('[data-direction]')) {
      button.onclick = () => advance(Number(button.dataset.direction));
    }
    const started = Date.now();
    const progress = dialog.querySelector('.progress-line span');
    progress.style.width = '0%';
    storyTimer = setInterval(() => {
      const elapsed = Date.now() - started;
      progress.style.width = `${Math.min(100, elapsed / 90)}%`;
      if (elapsed >= 9000) advance(1);
    }, 100);
  }
  function advance(direction) {
    index = Math.max(0, index + direction);
    if (index >= reviews.length) dialog.close();
    else show();
  }
  dialog.onclose = () => { clearInterval(storyTimer); dialog.remove(); };
  show();
  dialog.showModal();
}
let installPrompt;
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
function closeBanner() {
  document.querySelector('.install-banner')?.remove();
  save('installSeen', true);
}
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
});
window.addEventListener('appinstalled', () => {
  installPrompt = null;
  closeBanner();
  flash('Приложение установлено.');
});
async function install() {
  if (installed()) return flash('Приложение уже установлено.');
  if (installPrompt) {
    const prompt = installPrompt;
    installPrompt = null;
    await prompt.prompt();
    const choice = await prompt.userChoice;
    if (choice.outcome === 'accepted') closeBanner();
    return;
  }
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'install-title');
  dialog.innerHTML = `<button class="circle close" aria-label="Закрыть">×</button><h2 id="install-title">Установка ДУБА</h2>
    <p>В Chrome или Edge откройте меню браузера и выберите установку приложения. В Safari на iPhone откройте «Поделиться» и выберите «На экран Домой».</p>
    <p>Команда установки появляется после загрузки приложения в поддерживаемом браузере.</p>`;
  overlay.append(dialog);
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onclose = () => dialog.remove();
  dialog.showModal();
}
header();
({ index: home, catalog, service, cart, checkout, soon, contacts, team })[page]();

if (page === 'index' && !installed() && !read('installSeen', false)) {
  overlay.insertAdjacentHTML('beforeend', `<aside class="install-banner" aria-label="Предложение установить приложение">
    <button class="circle close" data-dismiss aria-label="Закрыть предложение">×</button>
    <strong>Установить ДУБ</strong><p>Услуги и цены будут под рукой даже без сети.</p><button class="cta small" data-install>Установить</button></aside>`);
}
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const { add, minus, remove, story: review } = button.dataset;
  if (button.hasAttribute('data-install')) return install();
  if (button.hasAttribute('data-dismiss')) return closeBanner();
  if (review !== undefined) return story(Number(review));
  const id = add || minus || remove;
  if (!find(id)) return;
  const saved = basket();
  const next = remove ? 0 : (saved[id] || 0) + (add ? 1 : -1);
  if (next > 9) return flash('Можно добавить до девяти одинаковых услуг.');
  if (next > 0) saved[id] = next;
  else delete saved[id];
  if (!save('basket', saved)) return;
  updateCount();
  if (page === 'cart') {
    const selector = add ? 'data-add' : minus ? 'data-minus' : 'data-remove';
    cart();
    (main.querySelector(`[${selector}="${id}"]`) || main.querySelector('.cta'))?.focus();
  } else {
    flash('Добавлено в корзину: ' + find(id).name);
  }
});
window.addEventListener('storage', event => {
  if (event.key !== 'oak.basket') return;
  updateCount();
  if (page === 'cart') cart();
  if (page === 'checkout') checkout();
});
if (location.hash === '#feedback') requestAnimationFrame(() => document.querySelector('#feedback')?.scrollIntoView());
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(error => console.error('Регистрация PWA', error));
}


