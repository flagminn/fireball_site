const club = {
  name: 'Огненный Шар',
  city: 'Уфа',
  phoneDisplay: '+7 (937) 351-80-07',
  phoneHref: 'tel:+79373518007',
  address: 'Уфа, ул. Менделеева, 160/5, 4 этаж — в замке',
  schedule: {
    timezone: 'Asia/Yekaterinburg',
    utcOffsetMinutes: 300,
    regularDays: [0, 1, 2, 3, 4],
    lateDays: [5, 6],
    openHour: 11,
    regularCloseHour: 23,
    lateCloseHour: 24,
  },
};

const links = {
  vk: 'https://vk.ru/fireballufa',
  telegram: 'https://t.me/fireballufa',
  review2gis: 'https://2gis.ru/ufa/firm/70000001006911150/tab/reviews',
  reviewYandex: 'https://yandex.ru/maps/org/ognenny_shar/20532542248/reviews/',
  route: 'https://2gis.ru/ufa/directions/points/%7C56.030396%2C54.737605%3B70000001006911150',
};

const bookingMessage = 'Здравствуйте! Хочу забронировать стол в «Огненном Шаре». Подскажите, пожалуйста, свободные места и условия бронирования.';
const bookingLinks = {
  telegram: `https://t.me/FIRE_BALL_UFA?text=${encodeURIComponent(bookingMessage)}`,
  vk: `https://vk.ru/write-69671166?text=${encodeURIComponent(bookingMessage)}`,
};
const friendInvitation = 'Привет! Давай сходим в «Огненный Шар» — настольный клуб в настоящем замке. Нас ждут 500+ игр, таверна и мастера, которые объяснят правила. Уфа, ул. Менделеева, 160/5, 4 этаж. Пойдём вместе? https://fireballgames.ru/';

const pricing = {
  generalMinute: 3,
  stopCheck: 550,
  vipMinute: 3.5,
  minimumMinutes: 60,
  breakEvenMinutes: 184,
};

const services = [
  {
    title: 'Партия НРИ для компании',
    price: 'от 900 ₽/чел. за партию',
    description: 'D&D или «Зов Ктулху» с мастером в атмосфере замка. Создадите героев, примете решения и проживёте историю, которой больше ни у кого не будет.',
    note: 'Итоговая стоимость зависит от мастера.',
  },
  {
    title: 'Ведущий настольных игр в клубе',
    price: '800 ₽/час · до 13 чел.',
    description: 'Подберёт игры, объяснит правила и поведёт вашу компанию через партию.',
    note: 'Заказ от 2 часов.',
  },
  {
    title: 'Выездной мастер по Уфе',
    price: '2500 ₽/час',
    description: 'Приедет в черте города с настольными играми и всё организует на вашей площадке.',
    note: 'Заказ от 2 часов.',
  },
];

const team = [
  { id: 'daniil', name: 'Данил', title: 'Энергия «Шара»', roles: ['Руководитель заведения', 'Ведущий'], quote: 'Не бывает сложных правил. Бывает игра, которую мы ещё не объяснили за три минуты' },
  { id: 'lada', name: 'Лада', title: 'Мастер Стиля', roles: ['Сотрудник', 'Дизайнер', 'Ведущий'], quote: 'Хорошая игра начинается с настроения — и поста, который хочется сохранить' },
  { id: 'arvid', name: 'Арвид', title: 'Добрый Великан', roles: ['Сотрудник', 'Ведущий'], quote: 'За моим столом новичок перестаёт быть новичком уже после первого хода' },
  { id: 'kamil', name: 'Камиль', title: 'Мастер Хардкора', roles: ['Сотрудник'], quote: 'Дайте мне самую страшную книгу правил — верну её вам готовым приключением' },
  { id: 'milena', name: 'Милена', title: 'Мастер Крафта', roles: ['Сотрудник', 'Ведущий'], quote: 'Нарисую лягушонка на кофе и найду игру, в которую вы влюбитесь' },
];

const promotions = {
  takeawayDiscount: 20,
  coworking: { days: 'ПН–ПТ', formula: '1 гость = 1 напиток = время бесплатно.', holidaysExcluded: true },
  birthday: { range: '±3 дня', discount: 15, freeGeneralVisits: 1 },
  review: { days: 'Каждый вторник и четверг', discount: 20, promoCode: 'ОЧАГ20' },
};
