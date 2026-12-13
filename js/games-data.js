const games = [
  {
    "id": "1",
    "name": "7 на 9",
    "vibe": "Динамичная математическая игра на быстрое сложение и вычитание в уме.",
    "moods": [
      "fast"
    ],
    "players": "2–4",
    "time": "10–15",
    "age": "6+"
  },
  {
    "id": "2",
    "name": "Атака Кракена",
    "vibe": "Команда пиратов дружно отбивается от щупалец огромного Кракена, атакующего корабль.",
    "moods": [
      "party"
    ],
    "players": "1–4",
    "time": "25",
    "age": "6+"
  },
  {
    "id": "3",
    "name": "Большая бродилка",
    "vibe": "Азартная игра-бродилка с ловушками, монетами и смешными подставами.",
    "moods": [],
    "players": "2–5",
    "time": "30–45",
    "age": "6+"
  },
  {
    "id": "4",
    "name": "Бродилка в стране знаний",
    "vibe": "Познавательная игра-путешествие с вопросами для младших школьников.",
    "moods": [],
    "players": "2–4",
    "time": "25–35",
    "age": "6+"
  },
  {
    "id": "5",
    "name": "В поисках артефактов",
    "vibe": "Приключенческая игра на поиск сокровищ и решение несложных задачек.",
    "moods": [],
    "players": "2–4",
    "time": "25–35",
    "age": "6+"
  },
  {
    "id": "6",
    "name": "Гравити фолз",
    "vibe": "Настольная игра по культовому мультсериалу с тайнами и монстрами.",
    "moods": [],
    "players": "2–5",
    "time": "30–45",
    "age": "6+"
  },
  {
    "id": "7",
    "name": "Дифферанс",
    "vibe": "Соревнование на скорость: первым найдите два отличия на своей карточке.",
    "moods": [
      "fast",
      "party"
    ],
    "players": "2–6",
    "time": "15–20",
    "age": "6+"
  },
  {
    "id": "8",
    "name": "Драфтозавры",
    "vibe": "Заселяете свой парк динозавров милыми деревянными фигурками за 15 минут.",
    "moods": [
      "fast"
    ],
    "players": "2–5",
    "time": "15–20",
    "age": "6+"
  },
  {
    "id": "9",
    "name": "Игра на вымирание",
    "vibe": "Веселая игра про динозавров, которым нужно уцелеть при падении метеорита.",
    "moods": [],
    "players": "2–4",
    "time": "20–30",
    "age": "6+"
  },
  {
    "id": "10",
    "name": "Илито. Школьное",
    "vibe": "Игра из коллекции «Огненного Шара»",
    "moods": [],
    "players": "",
    "time": "",
    "age": "6+"
  },
  {
    "id": "11",
    "name": "Искатели",
    "vibe": "Игра из коллекции «Огненного Шара»",
    "moods": [],
    "players": "",
    "time": "",
    "age": "6+"
  },
  {
    "id": "12",
    "name": "Нималия",
    "vibe": "Создаете заповедник для животных, накладывая карты биомов друг на друга.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "20–30",
    "age": "6+"
  },
  {
    "id": "13",
    "name": "Океания",
    "vibe": "Игра из коллекции «Огненного Шара»",
    "moods": [],
    "players": "",
    "time": "",
    "age": "6+"
  },
  {
    "id": "14",
    "name": "Пришелец",
    "vibe": "Игра из коллекции «Огненного Шара»",
    "moods": [],
    "players": "",
    "time": "",
    "age": "6+"
  },
  {
    "id": "15",
    "name": "Руммикуб Супер танк",
    "vibe": "Игра из коллекции «Огненного Шара»",
    "moods": [],
    "players": "",
    "time": "",
    "age": "6+"
  },
  {
    "id": "16",
    "name": "Спящие королевы",
    "vibe": "Игра из коллекции «Огненного Шара»",
    "moods": [],
    "players": "",
    "time": "",
    "age": "6+"
  },
  {
    "id": "17",
    "name": "Loony quest: Затерянный город",
    "vibe": "Игра из коллекции «Огненного Шара»",
    "moods": [],
    "players": "",
    "time": "",
    "age": "6+"
  },
  {
    "id": "18",
    "name": "The Lord of the Rings: Duel for Middle-Earth",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "19",
    "name": "7 чудес: Дуэль",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "20",
    "name": "Баталия",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "21",
    "name": "Берсерк. Стартовые наборы разных выпусков",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "22",
    "name": "Бестиарий Сигиллума",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "23",
    "name": "Бестиарий Сигиллума. Юбилейное издание",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "24",
    "name": "Битва за Версаль",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "25",
    "name": "Бэнг! Дуэль",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "26",
    "name": "Война Кольца",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "27",
    "name": "Война Кольца. Карточная игра",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "28",
    "name": "Война Миров",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "29",
    "name": "Время приключений. Карточные войны: Снежный король против Марселин",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "30",
    "name": "Карточные войны: Финн против Джейка",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "31",
    "name": "Гвинт",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "32",
    "name": "Нарды",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "33",
    "name": "Натиск",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "34",
    "name": "Неустрашимые: Нормандия",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "35",
    "name": "Опал",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "36",
    "name": "Париж. Город огней",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "37",
    "name": "Под луной. Земля волков",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "38",
    "name": "Поход на Киото",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "39",
    "name": "Пэчворк",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "40",
    "name": "Раптор",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "41",
    "name": "Трон кубов. Варвар vs Лунная эльфийка",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "42",
    "name": "Трон кубов. Монах vs Палладин",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "43",
    "name": "Трон кубов. Пиромант vs Теневой вор",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "44",
    "name": "Трон кубов. Энт vs Ниндзя",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "45",
    "name": "Ужас Аркхэма. Карточная игра",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "46",
    "name": "Хару Ичибан",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "47",
    "name": "Чу и Хань",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "48",
    "name": "Шахматы",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "49",
    "name": "Это безумное королевство (англ.)",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "50",
    "name": "Forgenesis",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "51",
    "name": "Hive Карбон",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "52",
    "name": "Magic the gathering: Unsanctioned",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "53",
    "name": "Pixel tactics",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "54",
    "name": "Pixel tactics 5",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "55",
    "name": "Radlands: Земля руин (делюкс-версия)",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "56",
    "name": "Riftforce",
    "vibe": "Для двоих",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "57",
    "name": "3 секрета",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "58",
    "name": "3 секрета. Время приключений",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "59",
    "name": "Агентство Время",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "60",
    "name": "Алиби. Роковой круиз",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "61",
    "name": "Алиби. Смертельное блюдо",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "62",
    "name": "Безмолвный свидетель",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "63",
    "name": "Взломай код",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "64",
    "name": "Винни-Пух. Серьёзные дела",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "65",
    "name": "Детективные истории: Последний рейс Гаттардо",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "66",
    "name": "Детективные истории: Тигр и дракон",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "67",
    "name": "Детектим для семьи: Подброшенное яйцо",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "68",
    "name": "Картавентура: Винланд",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "69",
    "name": "Картавентура: Тинтагель",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "70",
    "name": "Квестмастер: Тайна доктора Тайма",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "71",
    "name": "Настоящий детектив. Дело 38",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "72",
    "name": "Нераскрытое дело Шерлока Холмса",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "73",
    "name": "Опасные гости",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "74",
    "name": "Поиски планеты Х",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "75",
    "name": "Скрытое",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "76",
    "name": "Следствие. Ведёт Клэр Харпер (промо-дело)",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "77",
    "name": "Ханаби",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "78",
    "name": "Экипаж. Экспедиция к девятой планете",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "79",
    "name": "Элементарно! Билет в один конец",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "80",
    "name": "Элементарно! Выстрелы на рассвете",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "81",
    "name": "Элементарно! Колье «Фрида»",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "82",
    "name": "Элементарно! Непрошеный гость",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "83",
    "name": "Элементарно! Пожар в лаборатории",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "84",
    "name": "Элементарно! Последний шанс",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "85",
    "name": "Элементарно! Призрак номера 208",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "86",
    "name": "Элементарно! Секреты миллионера",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "87",
    "name": "Элементарно! Смерть археолога",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "88",
    "name": "Элементарно! Смерть дворецкого",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "89",
    "name": "Exit-квест: Гробница фараона",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "90",
    "name": "Exit-квест: Заброшенный дом",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "91",
    "name": "Exit-квест: Затерянный остров",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "92",
    "name": "Exit-квест: Зловещий особняк",
    "vibe": "Логические и детективы",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "93",
    "name": "Бумажные подземелья",
    "vibe": "С рисованием",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "94",
    "name": "Добро пожаловать на Луну",
    "vibe": "С рисованием",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "95",
    "name": "Дорожные сети",
    "vibe": "С рисованием",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "96",
    "name": "Замок монстров",
    "vibe": "С рисованием",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "97",
    "name": "Картографы",
    "vibe": "С рисованием",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "98",
    "name": "Картографы: Герои",
    "vibe": "С рисованием",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "99",
    "name": "Панда Роял",
    "vibe": "С рисованием",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "100",
    "name": "Тропы туканы",
    "vibe": "С рисованием",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "101",
    "name": "Цветы Такеноко",
    "vibe": "С рисованием",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "102",
    "name": "13 привидений",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "103",
    "name": "Брысь!",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "104",
    "name": "Вонючий носок",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "105",
    "name": "Дюжина Короля",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "106",
    "name": "Дюжина Королевы",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "107",
    "name": "Дюжина Совета",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "108",
    "name": "Замурчательное место",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "109",
    "name": "Игра наоборот",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "110",
    "name": "Иллюзия",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "111",
    "name": "Карта звёзд",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "112",
    "name": "Кошмариум",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "113",
    "name": "Ксилотар",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "114",
    "name": "Мельница. Милые тайны",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "115",
    "name": "Моттаинай",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "116",
    "name": "Охота на змей",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "117",
    "name": "Последний намёк",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "118",
    "name": "Предельное погружение",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "119",
    "name": "Придворные",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "120",
    "name": "Семеро смелых",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "121",
    "name": "Сигил",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "122",
    "name": "Сплито",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "123",
    "name": "Судоку",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "124",
    "name": "Тайное наследие. Небесный сад",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "125",
    "name": "Тайное послание. Подарочное издание",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "126",
    "name": "Тайное послание. Ужас Аркхэма",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "127",
    "name": "Тацу",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "128",
    "name": "Тень в бутылке",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "129",
    "name": "Трио",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "130",
    "name": "Фобия",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "131",
    "name": "Фофан",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "132",
    "name": "Red 7",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "133",
    "name": "Scout",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "134",
    "name": "Similo Страшилки",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "135",
    "name": "Similo Зоопарк",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "136",
    "name": "Similo Животные",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "137",
    "name": "Similo История",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "138",
    "name": "Skull King",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "139",
    "name": "The Mind",
    "vibe": "На 15 минут",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "140",
    "name": "Ансамбль",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "141",
    "name": "Букводжем",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "142",
    "name": "В общих чертах",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "143",
    "name": "Да, тёмный властелин!",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "144",
    "name": "За бортом",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "145",
    "name": "Зараза",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "146",
    "name": "Илито",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "147",
    "name": "Окавока",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "148",
    "name": "Опята",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "149",
    "name": "Правда или действие?! Вечеринка",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "150",
    "name": "Спойлер",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "151",
    "name": "Чфырчка",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "152",
    "name": "Хугермугер",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "153",
    "name": "Я бананчик!",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "154",
    "name": "EGO",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "155",
    "name": "Fluxx. В стране чудес",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "156",
    "name": "Fluxx. Ктулху",
    "vibe": "Для большой компании",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "157",
    "name": "Декодер",
    "vibe": "Командные игры",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "158",
    "name": "Длина волны",
    "vibe": "Командные игры",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "159",
    "name": "Знамения",
    "vibe": "Командные игры",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "160",
    "name": "Кодовые имена",
    "vibe": "Командные игры",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "161",
    "name": "Опасные слова",
    "vibe": "Командные игры",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "162",
    "name": "Пингвин Авиа",
    "vibe": "Командные игры",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "163",
    "name": "Послание из космоса",
    "vibe": "Командные игры",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "164",
    "name": "Поэзия неандертальцев",
    "vibe": "Командные игры",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "165",
    "name": "Тезаурус",
    "vibe": "Командные игры",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "166",
    "name": "Экивоки",
    "vibe": "Командные игры",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "167",
    "name": "Экивоки. Пижамная вечеринка",
    "vibe": "Командные игры",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "168",
    "name": "Экивоки. С любовью",
    "vibe": "Командные игры",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "169",
    "name": "Базинга",
    "vibe": "На ассоциации",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "170",
    "name": "Диксит",
    "vibe": "На ассоциации",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "171",
    "name": "Имаджинариум",
    "vibe": "На ассоциации",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "172",
    "name": "Крокодил",
    "vibe": "На ассоциации",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "173",
    "name": "Крокодил Кругосветный",
    "vibe": "На ассоциации",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "174",
    "name": "Мемы",
    "vibe": "На ассоциации",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "175",
    "name": "Мемы: Нейро",
    "vibe": "На ассоциации",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "176",
    "name": "Одним словом",
    "vibe": "На ассоциации",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "177",
    "name": "Тип-топ",
    "vibe": "На ассоциации",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "178",
    "name": "Что за мем?",
    "vibe": "На ассоциации",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "179",
    "name": "Эмпатика",
    "vibe": "На ассоциации",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "180",
    "name": "EQ - эмоциональный интеллект",
    "vibe": "На ассоциации",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "181",
    "name": "Абра казам!",
    "vibe": "На скорость и внимание",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "182",
    "name": "Гоббит",
    "vibe": "На скорость и внимание",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "183",
    "name": "Кортекс",
    "vibe": "На скорость и внимание",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "184",
    "name": "Привереды",
    "vibe": "На скорость и внимание",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "185",
    "name": "Свинтус. Премиум-издание",
    "vibe": "На скорость и внимание",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "186",
    "name": "Сет",
    "vibe": "На скорость и внимание",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "187",
    "name": "Тако, кот, коза, сыр, пицца",
    "vibe": "На скорость и внимание",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "188",
    "name": "Uno Show 'Em No Mercy",
    "vibe": "На скорость и внимание",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "189",
    "name": "Uno",
    "vibe": "На скорость и внимание",
    "moods": [
      "fast"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "190",
    "name": "Nanty Narking. Битва за Лондон",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "191",
    "name": "Авалон. Расширенное издание",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "192",
    "name": "Бэнг",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "193",
    "name": "Бэнг! Звёздные войны",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "194",
    "name": "Гарри Поттер. Поиск пожирателей смерти",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "195",
    "name": "Гномы-вредители",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "196",
    "name": "Кто накормит Кракена?",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "197",
    "name": "Лига детективов",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "198",
    "name": "Мафия",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "199",
    "name": "МИГ на связь",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "200",
    "name": "Находка для шпиона",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "201",
    "name": "Находка для шпиона DC",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "202",
    "name": "Нечто",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "203",
    "name": "Нуар",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "204",
    "name": "Орифламма",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "205",
    "name": "Письма призрака",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "206",
    "name": "Рик и морти: Всмортить всё",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "207",
    "name": "Секретный рептилоид",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "208",
    "name": "Слово волка",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "209",
    "name": "Сопротивление",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "210",
    "name": "Тайные лидеры",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "211",
    "name": "Цитадели",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "212",
    "name": "Цитадели: Делюкс",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "213",
    "name": "Чужая планета",
    "vibe": "Со скрытыми ролями",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "214",
    "name": "Вампирский манчкин",
    "vibe": "Манчкин",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "215",
    "name": "Манчкин",
    "vibe": "Манчкин",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "216",
    "name": "Манчкин Квест",
    "vibe": "Манчкин",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "217",
    "name": "Манчкин фу",
    "vibe": "Манчкин",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "218",
    "name": "Манчкин Warhammer 40000",
    "vibe": "Манчкин",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "219",
    "name": "Русский манчкин",
    "vibe": "Манчкин",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "220",
    "name": "Суперманчкин",
    "vibe": "Манчкин",
    "moods": [
      "party"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "221",
    "name": "Герои Терринота",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "222",
    "name": "Героям здесь не место",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "223",
    "name": "Дальше и ближе",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "224",
    "name": "Древний Ужас с дополнениями «Забытые тайны», «Под пирамидами» и «Знамения Каркозы»",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "225",
    "name": "Звёздные Войны: Внешнее кольцо",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "226",
    "name": "Конец вечности",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "227",
    "name": "Крошечное эпическое приключение",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "228",
    "name": "Мёртвый сезон. Перекрёстки",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "229",
    "name": "Метро 2033",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "230",
    "name": "Непостижимое",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "231",
    "name": "Одержимость",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "232",
    "name": "Ольтре",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "233",
    "name": "Особняки безумия (2-я редакция) с дополнениями «За порогом» и «Путь змеи»",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "234",
    "name": "Пандемия. Падение Рима",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "235",
    "name": "Подземелье: Драконы беспощадной пустыни",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "236",
    "name": "Подземелье. Царство ледяной ведьмы",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "237",
    "name": "Седьмое поколение (GEN7)",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "238",
    "name": "Следы предков",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "239",
    "name": "Ужас Аркхэма",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "240",
    "name": "Ями",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "241",
    "name": "Betrayal at Baldursgate",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "242",
    "name": "Descent (2-я редакция)",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "243",
    "name": "Runebound (2-я редакция)",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "244",
    "name": "This war of mine",
    "vibe": "Приключения",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "245",
    "name": "Акватика",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "246",
    "name": "Альпака",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "247",
    "name": "Битвы героев",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "248",
    "name": "Громовой камень",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "249",
    "name": "Доминион",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "250",
    "name": "Дюна. Империя",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "251",
    "name": "За Корону!",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "252",
    "name": "Звездные империи",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "253",
    "name": "Звездные империи. Фронтир",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "254",
    "name": "Кланк! Подземное приключение",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "255",
    "name": "Миры Ктулху",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "256",
    "name": "Руины острова Арнак",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "257",
    "name": "Challengers!",
    "vibe": "Колодострой",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "258",
    "name": "7 чудес",
    "vibe": "Драфт",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "259",
    "name": "Вампиры у ворот",
    "vibe": "Драфт",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "260",
    "name": "Голливуд",
    "vibe": "Драфт",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "261",
    "name": "Конкордия",
    "vibe": "Драфт",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "262",
    "name": "Королевские хроники. Полное издание",
    "vibe": "Драфт",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "263",
    "name": "Средневековая академия",
    "vibe": "Драфт",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "264",
    "name": "Этот безумный мир",
    "vibe": "Драфт",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "265",
    "name": "Suchi go!",
    "vibe": "Драфт",
    "moods": [],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "266",
    "name": "7 самураев",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "267",
    "name": "Гунсэн. Битва за Тоши Ранбо",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "268",
    "name": "Зомбигеддон",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "269",
    "name": "Космический контакт с дополнением «Космический альянс»",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "270",
    "name": "Кемет: Кровь и песок",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "271",
    "name": "Кросмастер Бласт",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "272",
    "name": "Легенды сигнума. Битва за Валлор",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "273",
    "name": "Маленькие империи. Самураи",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "274",
    "name": "Повелитель Нью-йорка",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "275",
    "name": "Повелитель Токио",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "276",
    "name": "Спартак",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "277",
    "name": "Bullet",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "278",
    "name": "Small world: Маленький Мир",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "279",
    "name": "Unmatched. Битва легенд",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "280",
    "name": "Unmatched. Туман над мостовой",
    "vibe": "Сражения",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "281",
    "name": "Аргент: Совет магов",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "282",
    "name": "Ахой",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "283",
    "name": "База «Шеклтон». Путешествие на Луну",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "284",
    "name": "Белый замок",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "285",
    "name": "Битва за Рокуган",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "286",
    "name": "Восходящее солнце",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "287",
    "name": "Древнее знание",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "288",
    "name": "Зверь",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "289",
    "name": "Зоократия",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "290",
    "name": "Игра престолов",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "291",
    "name": "Иниш",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "292",
    "name": "Инновация",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "293",
    "name": "Киклады",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "294",
    "name": "Корни (Root)",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "295",
    "name": "Кровь и Ярость",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "296",
    "name": "Космические дальнобойщики",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "297",
    "name": "Мастерская роботов",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "298",
    "name": "Маги леса",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "299",
    "name": "Маятник",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "300",
    "name": "Планета 5р",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "301",
    "name": "Предвидение",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "302",
    "name": "Проект Манхэттен",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "303",
    "name": "Серп",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "304",
    "name": "Стальная арена",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "305",
    "name": "Тиуанако",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "306",
    "name": "Федерация",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "307",
    "name": "Хора. Становление империи",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "308",
    "name": "Цивилизация",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "309",
    "name": "Циркадианцы",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "310",
    "name": "Черный ангел",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "311",
    "name": "Четыре зелья",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "312",
    "name": "Экспансия",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "313",
    "name": "Этнос",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "314",
    "name": "Ярость Дракулы",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "315",
    "name": "Lignum. Раскол",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "316",
    "name": "Merchants & Marauders",
    "vibe": "Стратегии",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "317",
    "name": "Авиалинии Юкона",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "318",
    "name": "Врата в Поднебесную",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "319",
    "name": "Галерист",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "320",
    "name": "Индустрия",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "321",
    "name": "Железные дороги утерянного атласа",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "322",
    "name": "Зельеварение",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "323",
    "name": "Келюс 1303",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "324",
    "name": "Кофе",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "325",
    "name": "Мачи Коро",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "326",
    "name": "Мачи коро 2",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "327",
    "name": "Миссия красная планета",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "328",
    "name": "Монополия",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "329",
    "name": "Путешествие Дарвина",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "330",
    "name": "Покорители космоса",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "331",
    "name": "Сантьяго-де-куба",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "332",
    "name": "Субурбия",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "333",
    "name": "Brass. Бирмингем",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "334",
    "name": "Церера с дополнениями «Контракты Марса» и «Кометы»",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "335",
    "name": "Шрекополия",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "336",
    "name": "Энергосеть",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "337",
    "name": "Mobile Markets",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "338",
    "name": "Oh my goods!",
    "vibe": "Экономические",
    "moods": [
      "strategy"
    ],
    "players": "",
    "time": "",
    "age": ""
  },
  {
    "id": "339",
    "name": "500 злобных карт",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "340",
    "name": "Бункер",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "341",
    "name": "Взрывные котята 18+",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "342",
    "name": "Дэни",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "343",
    "name": "ЗБС",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "344",
    "name": "Похер",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "345",
    "name": "Самые ужасные отмазки",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "346",
    "name": "Страдающее средневековье",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "347",
    "name": "Таверна «Красный дракон»",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "348",
    "name": "Трамвай смерти",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "349",
    "name": "Турнир кренделя",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "350",
    "name": "Фак мой мозг",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "351",
    "name": "Чпок",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "352",
    "name": "Чпок 2",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "353",
    "name": "Чпок. Чмок",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "354",
    "name": "Шот без фильтра",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "355",
    "name": "Эпичные схватки боевых магов: Битва на горе Черепламени",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "356",
    "name": "Эпичные схватки боевых магов: Избиение на Арене хрени",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "357",
    "name": "Эпичные схватки боевых магов: Крутагидон",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "358",
    "name": "Эпичные схватки боевых магов: Лютый дебош в адской школе",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "359",
    "name": "Эпичные схватки боевых магов: Месиво на Грибучем болоте",
    "vibe": "18+",
    "moods": [],
    "players": "",
    "time": "",
    "age": "18+"
  },
  {
    "id": "azul",
    "name": "Азул",
    "vibe": "Собираете красивую португальскую плитку и стараетесь не набрать лишнего.",
    "moods": [
      "strategy"
    ],
    "players": "2–4",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "ganesha",
    "name": "Ганеша",
    "vibe": "Выкладываете самоцветы на мандалу, балансируя между очками и ресурсами.",
    "moods": [
      "strategy"
    ],
    "players": "2–4",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "ballast",
    "name": "Балласт",
    "vibe": "Быстрая карточная игра на блеф и сброс лишнего груза с дирижабля.",
    "moods": [],
    "players": "2–5",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "bonsai",
    "name": "Бонсай",
    "vibe": "Выращиваете собственный миниатюрный бонсай из шестиугольных плиток.",
    "moods": [],
    "players": "1–4",
    "time": "40–45",
    "age": ""
  },
  {
    "id": "dale-of-merchants",
    "name": "Долина торговцев",
    "vibe": "Зверушки-торговцы соревнуются за место в гильдии, собирая прилавки из карт.",
    "moods": [
      "strategy"
    ],
    "players": "2–4",
    "time": "30–40",
    "age": ""
  },
  {
    "id": "smash-up",
    "name": "Замес",
    "vibe": "Смешиваете две безумные фракции вроде пиратов и динозавров и захватываете базы.",
    "moods": [],
    "players": "2–4",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "carcassonne",
    "name": "Каркассон",
    "vibe": "Строите средневековые города, дороги и монастыри из квадратов земли.",
    "moods": [],
    "players": "2–5",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "diviners-catalog",
    "name": "Каталог Провидца",
    "vibe": "Волшебная торговля артефактами и предсказаниями для начинающих стратегов.",
    "moods": [],
    "players": "2–4",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "catan",
    "name": "Колонизаторы",
    "vibe": "Строите поселения на острове, торгуете ресурсами и ссоритесь из-за овец.",
    "moods": [
      "strategy"
    ],
    "players": "3–4",
    "time": "60–90",
    "age": ""
  },
  {
    "id": "catan-cities-knights",
    "name": "Колонизаторы. Города и рыцари",
    "vibe": "Глубокое дополнение к Катану с развитием городов и защитой от варваров.",
    "moods": [
      "strategy"
    ],
    "players": "3–4",
    "time": "90–120",
    "age": ""
  },
  {
    "id": "catan-seafarers",
    "name": "Колонизаторы. Мореходы",
    "vibe": "Расширяете Катан: строите корабли и исследуете новые острова в океане.",
    "moods": [],
    "players": "3–4",
    "time": "60–90",
    "age": ""
  },
  {
    "id": "calico",
    "name": "Котики",
    "vibe": "Шьете уютное лоскутное одеяло, чтобы привлечь на него самых милых котиков.",
    "moods": [
      "strategy"
    ],
    "players": "1–4",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "forest-adventures",
    "name": "Лесные приключения",
    "vibe": "Доброе путешествие по лесным тропинкам с простыми и понятными правилами.",
    "moods": [],
    "players": "2–4",
    "time": "20–40",
    "age": ""
  },
  {
    "id": "kingdomino",
    "name": "Лоскутное королевство",
    "vibe": "Собираете свое королевство по принципу домино за 15 минут.",
    "moods": [],
    "players": "2–4",
    "time": "15–25",
    "age": ""
  },
  {
    "id": "kingdomino-origins",
    "name": "Лоскутное королевство. Истоки",
    "vibe": "Доисторическая версия Лоскутного королевства с огнем, мамонтами и племенами.",
    "moods": [],
    "players": "2–4",
    "time": "25–35",
    "age": ""
  },
  {
    "id": "nova-luna",
    "name": "Новолуние",
    "vibe": "Выбираете цветные плитки с лунного колеса и выполняете цепочки заданий.",
    "moods": [
      "strategy"
    ],
    "players": "1–4",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "isle-of-cats",
    "name": "Остров кошек",
    "vibe": "Спасаете котиков с острова и размещаете их на своем корабле как в тетрисе.",
    "moods": [],
    "players": "1–4",
    "time": "60–90",
    "age": ""
  },
  {
    "id": "seven-yokai",
    "name": "Семь ёкаев",
    "vibe": "Быстрая карточная игра с японскими духами на просчет и удачу.",
    "moods": [],
    "players": "2–4",
    "time": "20–30",
    "age": ""
  },
  {
    "id": "tokaido",
    "name": "Токайдо",
    "vibe": "Медитативное путешествие по старой Японии с пейзажами, сувенирами и горячими источниками.",
    "moods": [],
    "players": "2–5",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "jackal-treasure-island",
    "name": "Шакал. Остров сокровищ",
    "vibe": "Команды пиратов исследуют закрытый остров, ищут монеты и тащат их на корабль.",
    "moods": [],
    "players": "2–4",
    "time": "60–90",
    "age": ""
  },
  {
    "id": "evolution-origin",
    "name": "Эволюция. Естественный отбор",
    "vibe": "Создаете виды животных, наделяете их свойствами и выживаете в дикой природе.",
    "moods": [
      "strategy"
    ],
    "players": "2–4",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "evolution-gift",
    "name": "Эволюция. Подарочное издание",
    "vibe": "Классическая Эволюция с дополнениями для большой компании.",
    "moods": [
      "strategy",
      "party"
    ],
    "players": "2–6",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "seasons",
    "name": "Seasons",
    "vibe": "Турнир магов с красивыми крупными кубиками и комбинациями волшебных карт.",
    "moods": [],
    "players": "2–4",
    "time": "60–90",
    "age": ""
  },
  {
    "id": "ticket-to-ride-europe",
    "name": "Ticket to Ride: Европа",
    "vibe": "Прокладываете железные дороги через всю Европу и строите вокзалы.",
    "moods": [],
    "players": "2–5",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "abstract-academy",
    "name": "Академия Абстракта",
    "vibe": "Семейная головоломка с простыми правилами и пространственным мышлением.",
    "moods": [
      "strategy",
      "party"
    ],
    "players": "2–4",
    "time": "20–30",
    "age": ""
  },
  {
    "id": "bohnanza",
    "name": "Бонанза",
    "vibe": "Веселая игра про посадку бобов, где нельзя менять порядок карт в руке и нужно постоянно торговаться.",
    "moods": [
      "party"
    ],
    "players": "3–5",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "vivarium",
    "name": "Виварий",
    "vibe": "Собираете коллекцию фантастических существ в стимпанк-террариуме.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "30–40",
    "age": ""
  },
  {
    "id": "exploding-kittens",
    "name": "Взрывные котята",
    "vibe": "Карточная русская рулетка с котиками, лазерами и обезвреживанием взрывов.",
    "moods": [
      "party",
      "fast"
    ],
    "players": "2–5",
    "time": "15–20",
    "age": ""
  },
  {
    "id": "around-the-world-80-days",
    "name": "Вокруг света за 80 дней",
    "vibe": "Гонка вокруг земного шара по мотивам романа Жюля Верна.",
    "moods": [
      "party"
    ],
    "players": "2–6",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "game-of-life-full",
    "name": "Вся жизнь-игра",
    "vibe": "Семейная ходилка про карьеру, семью, финансы и жизненные повороты.",
    "moods": [
      "party"
    ],
    "players": "2–6",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "gaia",
    "name": "Гайя",
    "vibe": "Создаете новый мир с лесами, горами и городами на одной планете.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "hamlet",
    "name": "Гамлет",
    "vibe": "Вместе строите средневековую деревушку из плиток нестандартной формы и возводите церковь.",
    "moods": [
      "strategy",
      "party"
    ],
    "players": "1–4",
    "time": "60–90",
    "age": ""
  },
  {
    "id": "happy-city",
    "name": "Город счастья",
    "vibe": "Быстрая градостроительная карточная игра, где важны не только деньги, но и счастье жителей.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "20–30",
    "age": ""
  },
  {
    "id": "iota",
    "name": "Ётта",
    "vibe": "Компактная логическая игра с карточками, похожая на смесь Сет и Скрэббла.",
    "moods": [
      "strategy",
      "party"
    ],
    "players": "2–4",
    "time": "20–30",
    "age": ""
  },
  {
    "id": "fabled-fruit",
    "name": "Земля сказаний",
    "vibe": "Семейная игра с меняющимися от партии к партии правилами в сказочном лесу.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "25–35",
    "age": ""
  },
  {
    "id": "architects",
    "name": "Зодчие",
    "vibe": "Соревнуетесь в строительстве зданий и грамотном распределении рабочих.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "zombies-in-the-house",
    "name": "Зомби в доме",
    "vibe": "Пытаетесь сбежать из загородного дома, кишащего зомби, и добраться до машины.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "the-game-of-life",
    "name": "Игра в жизнь",
    "vibe": "Классическая семейная игра с колесом фортуны и фишками-машинками.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "picture-perfect",
    "name": "Идеальный кадр",
    "vibe": "Расставляете гостей на вечеринке так, чтобы на общем фото выполнились их капризы.",
    "moods": [
      "strategy",
      "party"
    ],
    "players": "2–4",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "wits-and-wagers",
    "name": "Клуб находчивых",
    "vibe": "Викторина, где не обязательно знать точный ответ — достаточно сделать ставку на самого умного.",
    "moods": [
      "party"
    ],
    "players": "3–7",
    "time": "25–35",
    "age": ""
  },
  {
    "id": "colt-express",
    "name": "Кольт-экспресс",
    "vibe": "Грабите трехмерный поезд на Диком Западе, программируя действия вслепую.",
    "moods": [
      "party"
    ],
    "players": "2–6",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "tiny-towns",
    "name": "Крошечные города",
    "vibe": "Строите город в сетке 4х4 из общих ресурсов, которые объявляют игроки.",
    "moods": [
      "party"
    ],
    "players": "1–6",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "wingspan",
    "name": "Крылья",
    "vibe": "Красивая стратегия про привлечение редких птиц в свои заповедники.",
    "moods": [
      "party"
    ],
    "players": "1–5",
    "time": "45–70",
    "age": ""
  },
  {
    "id": "cubitos",
    "name": "Кубитос",
    "vibe": "Безумные гонки с горстями разноцветных кубиков и прокачкой пула бросков.",
    "moods": [
      "fast",
      "party"
    ],
    "players": "2–4",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "chicken-heist",
    "name": "Куры",
    "vibe": "Быстрая и веселая карточная игра на сбор сетов и удачу для всей семьи.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "15–25",
    "age": ""
  },
  {
    "id": "meeple-circus",
    "name": "Маленький цирк",
    "vibe": "Строите акробатические пирамиды из деревянных артистов и зверей под музыку.",
    "moods": [
      "fast",
      "party"
    ],
    "players": "2–5",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "unstable-unicorns",
    "name": "Неудержимые единорожки",
    "vibe": "Собираете армию единорогов и подставляете друзей коварными картами магии.",
    "moods": [
      "party"
    ],
    "players": "2–8",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "new-romans",
    "name": "Новые римляне",
    "vibe": "Развиваете римские провинции и соревнуетесь за влияние в империи.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "viking-island-isle-of-skye",
    "name": "Остров викингов / Остров Скай",
    "vibe": "Кланы викингов торгуют землями, сами назначая цену за свои тайлы.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "paleo",
    "name": "Палео",
    "vibe": "Кооперативное выживание племени в каменном веке: охота, крафт и исследование.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "in-the-crosshairs",
    "name": "Под прицелом",
    "vibe": "Динамичная семейная игра на внимательность, реакцию и азарт.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "20–30",
    "age": ""
  },
  {
    "id": "on-the-shelves",
    "name": "По полочкам",
    "vibe": "Расставляете настольные игры на стеллаже, чтобы набрать максимум очков красоты.",
    "moods": [
      "party"
    ],
    "players": "1–4",
    "time": "30–40",
    "age": ""
  },
  {
    "id": "survive-escape-from-atlantis",
    "name": "Последний день Атлантиды",
    "vibe": "Спасаете человечков с тонущего острова, натравливая на соперников акул и кракенов.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "ra",
    "name": "Ра",
    "vibe": "Классический аукцион в Древнем Египте на сбор памятников, богов и фараонов.",
    "moods": [
      "strategy",
      "party"
    ],
    "players": "2–5",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "celestia",
    "name": "Селестия",
    "vibe": "Летите на дирижабле по облачным городам и решаете: сойти с сокровищами или рискнуть дальше.",
    "moods": [
      "party"
    ],
    "players": "2–6",
    "time": "30",
    "age": ""
  },
  {
    "id": "fairy-tale-quarter",
    "name": "Сказочный квартал",
    "vibe": "Застраиваете волшебный квартал и заселяете его сказочными героями.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "forest-shuffle",
    "name": "Смешанный лес",
    "vibe": "Создаете сбалансированную лесную экосистему из деревьев, зверей, птиц и грибов.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "dark-tales",
    "name": "Страшные сказки",
    "vibe": "Мрачные переосмысления классических сказок с хитрой комбинаторикой карт.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "30",
    "age": ""
  },
  {
    "id": "takenoko",
    "name": "Такеноко",
    "vibe": "Выращиваете бамбук в императорском саду, пока милая панда его постоянно съедает.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "shadow-merchants",
    "name": "Теневые торговцы",
    "vibe": "Тайные сделки, контрабанда и торги на ночном рынке.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "photographer",
    "name": "Фотограф",
    "vibe": "Ловите удачные кадры и собираете лучшие фотосерии на выставку.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "30–40",
    "age": ""
  },
  {
    "id": "king-of-the-hill",
    "name": "Царь Горы",
    "vibe": "Веселое противостояние за вершину горы с простыми правилами.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "20–30",
    "age": ""
  },
  {
    "id": "quacks-of-quedlinburg-herb-witches",
    "name": "Шарлатаны из Кведлинбурга с дополнением «Ведьмы-травницы»",
    "vibe": "Варите зелья, вытягивая ингредиенты из мешочка, и стараетесь не взорвать котел.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "45–60",
    "age": ""
  },
  {
    "id": "sheriff-of-nottingham-2ed",
    "name": "Шериф Ноттингема. 2-я редакция",
    "vibe": "Провозите контрабанду мимо шерифа, блефуйте, торгуйтесь и подкупайте его.",
    "moods": [
      "party"
    ],
    "players": "3–6",
    "time": "60",
    "age": ""
  },
  {
    "id": "exploriana",
    "name": "Эксплориана",
    "vibe": "Отправляетесь в экспедиции за редкими диковинками и собираете коллекции.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "jurassic-parts",
    "name": "Jurassic Parts",
    "vibe": "Раскапываете скелеты динозавров из общих плиток и собираете самые ценные экспонаты.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "30–40",
    "age": ""
  },
  {
    "id": "legendary-inventors",
    "name": "Legendary Inventors",
    "vibe": "Возглавляете команду великих ученых и совершаете научные открытия.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "40–50",
    "age": ""
  },
  {
    "id": "mysterious-library",
    "name": "Mysterious library",
    "vibe": "Исследуете залы старинной библиотеки в поисках редких фолиантов.",
    "moods": [
      "party"
    ],
    "players": "2–4",
    "time": "30–45",
    "age": ""
  },
  {
    "id": "ice-cool",
    "name": "Айс-класс",
    "vibe": "Запускаете щелчками пингвинов по коридорам школы, чтобы собрать рыбок.",
    "moods": [
      "fast"
    ],
    "players": "2–4",
    "time": "20–30",
    "age": ""
  },
  {
    "id": "jenga-54",
    "name": "Башня (54 детали)",
    "vibe": "Вытягиваете деревянные бруски из башни и ставите наверх, пока она не рухнет.",
    "moods": [
      "fast",
      "party"
    ],
    "players": "2–8",
    "time": "15–20",
    "age": ""
  },
  {
    "id": "wolf-is-coming",
    "name": "Волк идёт",
    "vibe": "Детская кооперативная игра: успейте одеть поросят, пока волк не собрался по картинкам.",
    "moods": [
      "party",
      "fast"
    ],
    "players": "1–6",
    "time": "15–20",
    "age": ""
  },
  {
    "id": "gravity-falls-endless-summer",
    "name": "Гравити фолз: Бесконечное лето",
    "vibe": "Приключения Диппера и Мэйбл в загадочном городке Гравити Фолз.",
    "moods": [],
    "players": "2–4",
    "time": "20–30",
    "age": ""
  },
  {
    "id": "gravity-falls-save-waddles",
    "name": "Гравити фолз: Спасти Пухлю",
    "vibe": "Дружно спасаете поросенка Пухлю от птеродактиля по мотивам мультсериала.",
    "moods": [
      "party"
    ],
    "players": "2–5",
    "time": "20–30",
    "age": ""
  },
  {
    "id": "dobble",
    "name": "Доббль",
    "vibe": "Молниеносный поиск одинаковых картинок на круглых карточках.",
    "moods": [
      "fast",
      "party"
    ],
    "players": "2–8",
    "time": "10–15",
    "age": ""
  },
  {
    "id": "zoomagic",
    "name": "Зоомагия",
    "vibe": "Веселая игра со зверятами для тренировки памяти и внимания у малышей.",
    "moods": [
      "fast"
    ],
    "players": "2–4",
    "time": "15–20",
    "age": ""
  },
  {
    "id": "outfoxed",
    "name": "Коварный лис",
    "vibe": "Детский кооперативный детектив: ищете улики и вычисляете лиса, укравшего пирог.",
    "moods": [
      "strategy",
      "fast"
    ],
    "players": "2–4",
    "time": "20",
    "age": ""
  },
  {
    "id": "space-bunnies",
    "name": "Космозайцы",
    "vibe": "Космические приключения забавных зайцев с простыми правилами для детей.",
    "moods": [],
    "players": "2–4",
    "time": "15–25",
    "age": ""
  },
  {
    "id": "little-dragons-flew",
    "name": "Летели дракончики",
    "vibe": "Красочная детская игра про полет маленьких дракончиков.",
    "moods": [
      "fast"
    ],
    "players": "2–4",
    "time": "15–20",
    "age": ""
  },
  {
    "id": "hands-off",
    "name": "Лапки прочь",
    "vibe": "Быстрая реакция и веселая охота за лакомствами для малышей.",
    "moods": [
      "fast"
    ],
    "players": "2–4",
    "time": "15–20",
    "age": ""
  },
  {
    "id": "penguin-trap",
    "name": "Ловушка для пингвина",
    "vibe": "Выбиваете молоточком льдинки так, чтобы пингвин в центре не провалился.",
    "moods": [
      "fast"
    ],
    "players": "2–4",
    "time": "10–15",
    "age": ""
  },
  {
    "id": "memory",
    "name": "Мемори",
    "vibe": "Классическая игра на тренировку зрительной памяти и поиск парных карточек.",
    "moods": [
      "fast",
      "party"
    ],
    "players": "2–6",
    "time": "15–20",
    "age": ""
  },
  {
    "id": "mimi-memo",
    "name": "Мими мемо",
    "vibe": "Детская версия мемори с забавными гримасами и эмоциями.",
    "moods": [
      "fast"
    ],
    "players": "2–5",
    "time": "15–20",
    "age": ""
  },
  {
    "id": "my-first-castle-panic",
    "name": "Моя первая осада замка",
    "vibe": "Вместе защищаете игрушечный замок от смешных монстров с помощью цветов и фигур.",
    "moods": [
      "party",
      "fast"
    ],
    "players": "1–4",
    "time": "20",
    "age": ""
  },
  {
    "id": "find-me-animals",
    "name": "Найди меня! Животные мира",
    "vibe": "Игра на внимательность и скорость: первым найдите нужное животное на поле.",
    "moods": [
      "fast",
      "party"
    ],
    "players": "2–6",
    "time": "15–20",
    "age": ""
  },
  {
    "id": "triplet",
    "name": "Тройняшка",
    "vibe": "Быстрая детская игра на поиск совпадений по трем признакам.",
    "moods": [
      "fast"
    ],
    "players": "2–5",
    "time": "15–20",
    "age": ""
  },
  {
    "id": "fefekty-fiktsii",
    "name": "Фефекты фикции",
    "vibe": "Веселая развивающая игра-бродилка с заданиями на речь, память и движение.",
    "moods": [
      "party"
    ],
    "players": "2–6",
    "time": "20–30",
    "age": ""
  },
  {
    "id": "turtle-races",
    "name": "Черепашьи бега",
    "vibe": "Двигаете разноцветных черепашек к капусте, скрывая от всех, за какой цвет играете.",
    "moods": [
      "party",
      "fast"
    ],
    "players": "2–5",
    "time": "20",
    "age": ""
  },
  {
    "id": "kitty-paw",
    "name": "Kitty Paw",
    "vibe": "На скорость собираете пирамидки из котиков по образцу с карточки.",
    "moods": [
      "fast"
    ],
    "players": "1–4",
    "time": "15–20",
    "age": ""
  },
  {
    "id": "ilit",
    "name": "Илит",
    "vibe": "Динамичная игра для компании школьников с простыми правилами.",
    "moods": [],
    "players": "2–4",
    "time": "20–30",
    "age": ""
  }
];
