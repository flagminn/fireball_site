const tavernMenu = {
  "promo": "Возьми на прогулку напиток с собой со скидкой 20%",
  "corkage_fee": {
    "note": "Напитки не крепче 17 градусов",
    "items": [
      {
        "name": "Вино",
        "volume": "750 мл",
        "price": 300
      },
      {
        "name": "Пиво",
        "volume": "500 мл",
        "price": 150
      }
    ]
  },
  "categories": [
    {
      "id": "food",
      "title": "Перекусить",
      "items": [
        {
          "id": "sandwich-ham-bacon",
          "subcategory": "Сэндвичи",
          "name": "Сэндвич Ветчина и бекон",
          "ingredients": "Тостовый хлеб, ветчина, жареный бекон, соус, листья салата, свежие овощи",
          "variants": [
            {
              "size": "1 порция",
              "price": 220,
              "kcal": 515,
              "protein": 24,
              "fat": 29,
              "carbs": 40
            }
          ]
        },
        {
          "id": "sandwich-ham-cheese",
          "subcategory": "Сэндвичи",
          "name": "Сэндвич Ветчина и сыр",
          "ingredients": "Тостовый хлеб, ветчина, полутвёрдый сыр, сливочный соус",
          "variants": [
            {
              "size": "1 порция",
              "price": 220,
              "kcal": 460,
              "protein": 23.5,
              "fat": 22.5,
              "carbs": 40
            }
          ]
        },
        {
          "id": "sandwich-caesar",
          "subcategory": "Сэндвичи",
          "name": "Сэндвич Куриный Цезарь",
          "ingredients": "Тостовый хлеб, куриное филе, соус Цезарь, пармезан, салат айсберг, томаты",
          "variants": [
            {
              "size": "1 порция",
              "price": 220,
              "kcal": 445,
              "protein": 26.5,
              "fat": 20,
              "carbs": 40
            }
          ]
        },
        {
          "id": "sandwich-pork-remoulade",
          "subcategory": "Сэндвичи",
          "name": "Сэндвич Буженина и ремулад",
          "ingredients": "Тостовый хлеб, запечённая буженина, соус ремулад, салат, овощи",
          "variants": [
            {
              "size": "1 порция",
              "price": 250,
              "kcal": 525,
              "protein": 25.5,
              "fat": 30,
              "carbs": 40
            }
          ]
        },
        {
          "id": "cheesecake-ny",
          "subcategory": "Чизкейки",
          "name": "Чизкейк Нью-Йорк",
          "ingredients": "Песочная основа, сливочный сыр, сливки, сахар, яйца, ваниль",
          "variants": [
            {
              "size": "1 кусок",
              "price": 250,
              "kcal": 425,
              "protein": 8,
              "fat": 28,
              "carbs": 34
            }
          ]
        },
        {
          "id": "cheesecake-cherry-choc",
          "subcategory": "Чизкейки",
          "name": "Чизкейк Вишня в шоколаде",
          "ingredients": "Шоколадная песочная основа, шоколадно-сырный крем, вишнёвый конфитюр",
          "variants": [
            {
              "size": "1 кусок",
              "price": 270,
              "kcal": 450,
              "protein": 8,
              "fat": 28.5,
              "carbs": 39
            }
          ]
        },
        {
          "id": "muffin-vanilla",
          "subcategory": "Маффины",
          "name": "Маффин ванильный с шоколадной крошкой",
          "ingredients": "Пшеничная мука, сахар, яйца, масло, молоко, ванилин, шоколадные капли",
          "variants": [
            {
              "size": "1 шт.",
              "price": 120,
              "kcal": 395,
              "protein": 5.5,
              "fat": 20,
              "carbs": 49
            }
          ]
        },
        {
          "id": "muffin-chocolate",
          "subcategory": "Маффины",
          "name": "Маффин шоколадный с шоколадной крошкой",
          "ingredients": "Пшеничная мука, какао, сахар, яйца, масло, молоко, шоколадные капли",
          "variants": [
            {
              "size": "1 шт.",
              "price": 130,
              "kcal": 410,
              "protein": 6.5,
              "fat": 21.5,
              "carbs": 50
            }
          ]
        },
        {
          "id": "syrniki",
          "subcategory": "Сырники",
          "name": "Сырник с вишнёвым топпингом",
          "ingredients": "Творог, яйцо, сахар, мука, ванилин, вишнёвый топпинг",
          "variants": [
            {
              "size": "1 шт.",
              "price": 80,
              "kcal": 205,
              "protein": 11,
              "fat": 8,
              "carbs": 22
            },
            {
              "size": "3 шт.",
              "price": 200,
              "kcal": 595,
              "protein": 33,
              "fat": 24,
              "carbs": 64
            }
          ]
        }
      ]
    },
    {
      "id": "coffee",
      "title": "Кофе",
      "items": [
        {
          "id": "espresso",
          "name": "Эспрессо",
          "tags": [
            "hot"
          ],
          "ingredients": "Молотый зерновой кофе, вода",
          "variants": [
            {
              "size": "50 мл",
              "price": 200,
              "kcal": 3,
              "protein": 0.2,
              "fat": 0.1,
              "carbs": 0.5
            }
          ]
        },
        {
          "id": "americano",
          "name": "Американо",
          "tags": [
            "hot"
          ],
          "ingredients": "Эспрессо, горячая вода",
          "variants": [
            {
              "size": "200 мл",
              "price": 200,
              "kcal": 7,
              "protein": 0.3,
              "fat": 0.1,
              "carbs": 1
            }
          ]
        },
        {
          "id": "cappuccino",
          "name": "Капучино",
          "tags": [
            "hot"
          ],
          "ingredients": "Эспрессо, вспененное молоко",
          "variants": [
            {
              "size": "200 мл",
              "price": 250,
              "kcal": 102,
              "protein": 5,
              "fat": 5,
              "carbs": 7.5
            },
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 200,
              "protein": 10,
              "fat": 10,
              "carbs": 15
            }
          ]
        },
        {
          "id": "latte",
          "name": "Латте",
          "tags": [
            "hot",
            "cold"
          ],
          "ingredients": "Эспрессо, молоко (в холодном варианте — со льдом)",
          "variants": [
            {
              "size": "200 мл",
              "price": 250,
              "kcal": 108,
              "protein": 5.5,
              "fat": 5.5,
              "carbs": 8
            },
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 210,
              "protein": 11,
              "fat": 11,
              "carbs": 16
            }
          ]
        },
        {
          "id": "flat-white",
          "name": "Флэт уайт",
          "tags": [
            "hot"
          ],
          "ingredients": "Двойной эспрессо, молоко",
          "variants": [
            {
              "size": "200 мл",
              "price": 270,
              "kcal": 98,
              "protein": 4.5,
              "fat": 4.5,
              "carbs": 7
            }
          ]
        },
        {
          "id": "bumble",
          "name": "Бамбл (вишня / апельсин)",
          "tags": [
            "hot",
            "cold"
          ],
          "ingredients": "Эспрессо, апельсиновый или вишнёвый сок, карамельный сироп",
          "variants": [
            {
              "size": "400 мл",
              "price": 350,
              "kcal": 210,
              "protein": 1,
              "fat": 0.5,
              "carbs": 50
            }
          ]
        },
        {
          "id": "mocha",
          "name": "Мокко",
          "tags": [
            "hot"
          ],
          "ingredients": "Эспрессо, молоко, шоколадный топпинг/какао",
          "variants": [
            {
              "size": "200 мл",
              "price": 260,
              "kcal": 175,
              "protein": 5.5,
              "fat": 6.5,
              "carbs": 22
            },
            {
              "size": "400 мл",
              "price": 310,
              "kcal": 335,
              "protein": 11,
              "fat": 13,
              "carbs": 41.5
            }
          ]
        },
        {
          "id": "raf-classic",
          "name": "Раф классический",
          "tags": [
            "hot"
          ],
          "ingredients": "Эспрессо, сливки, ванильный сахар/сироп",
          "variants": [
            {
              "size": "400 мл",
              "price": 330,
              "kcal": 390,
              "protein": 7.5,
              "fat": 27.5,
              "carbs": 29
            }
          ]
        },
        {
          "id": "raf-banana",
          "name": "Раф банановый",
          "tags": [
            "hot"
          ],
          "ingredients": "Эспрессо, сливки, банановый сироп",
          "variants": [
            {
              "size": "400 мл",
              "price": 330,
              "kcal": 410,
              "protein": 7.5,
              "fat": 27.5,
              "carbs": 33
            }
          ]
        },
        {
          "id": "raf-hazelnut",
          "name": "Раф лесной орех",
          "tags": [
            "hot"
          ],
          "ingredients": "Эспрессо, сливки, сироп лесной орех",
          "variants": [
            {
              "size": "400 мл",
              "price": 330,
              "kcal": 410,
              "protein": 7.5,
              "fat": 27.5,
              "carbs": 33
            }
          ]
        },
        {
          "id": "raf-salted-caramel",
          "name": "Раф солёная карамель",
          "tags": [
            "hot"
          ],
          "ingredients": "Эспрессо, сливки, сироп солёная карамель",
          "variants": [
            {
              "size": "400 мл",
              "price": 330,
              "kcal": 410,
              "protein": 7.5,
              "fat": 27.5,
              "carbs": 33
            }
          ]
        },
        {
          "id": "raf-peach",
          "name": "Раф персик",
          "tags": [
            "hot"
          ],
          "ingredients": "Эспрессо, сливки, персиковый сироп",
          "variants": [
            {
              "size": "400 мл",
              "price": 330,
              "kcal": 410,
              "protein": 7.5,
              "fat": 27.5,
              "carbs": 33
            }
          ]
        }
      ]
    },
    {
      "id": "non-coffee",
      "title": "Не кофе",
      "items": [
        {
          "id": "matcha-tonic",
          "name": "Матча-тоник",
          "tags": [
            "cold"
          ],
          "ingredients": "Чай матча, вода, тоник, лёд",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 102,
              "protein": 1,
              "fat": 0,
              "carbs": 25
            }
          ]
        },
        {
          "id": "matcha-latte",
          "name": "Матча латте",
          "tags": [
            "hot",
            "cold"
          ],
          "ingredients": "Чай матча, вода, молоко",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 215,
              "protein": 11,
              "fat": 11,
              "carbs": 18.5
            }
          ]
        },
        {
          "id": "cocoa",
          "name": "Какао",
          "tags": [
            "hot"
          ],
          "ingredients": "Какао-порошок, молоко, сахар",
          "variants": [
            {
              "size": "200 мл",
              "price": 250,
              "kcal": 195,
              "protein": 6.5,
              "fat": 6.5,
              "carbs": 26
            },
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 375,
              "protein": 13,
              "fat": 13,
              "carbs": 50
            }
          ]
        },
        {
          "id": "belgian-chocolate",
          "name": "Бельгийский шоколад",
          "tags": [
            "hot"
          ],
          "ingredients": "Бельгийский шоколад, молоко/сливки",
          "variants": [
            {
              "size": "200 мл",
              "price": 330,
              "kcal": 310,
              "protein": 7.5,
              "fat": 18,
              "carbs": 31
            },
            {
              "size": "400 мл",
              "price": 370,
              "kcal": 595,
              "protein": 15,
              "fat": 36,
              "carbs": 59.5
            }
          ]
        },
        {
          "id": "mulled-wine",
          "name": "Глинтвейн (б/а)",
          "tags": [
            "hot"
          ],
          "ingredients": "Виноградный/вишнёвый сок, корица, гвоздика, бадьян, апельсин, яблоко",
          "variants": [
            {
              "size": "400 мл",
              "price": 315,
              "kcal": 230,
              "protein": 0.5,
              "fat": 0,
              "carbs": 55
            }
          ]
        },
        {
          "id": "chicory",
          "name": "Цикорий",
          "tags": [
            "hot"
          ],
          "ingredients": "Цикорий, вода, молоко (опционально)",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 85,
              "protein": 3.5,
              "fat": 3,
              "carbs": 10.5
            }
          ]
        }
      ]
    },
    {
      "id": "milkshakes",
      "title": "Милкшейки",
      "items": [
        {
          "id": "shake-plombir",
          "name": "Милкшейк Пломбир",
          "tags": [
            "cold"
          ],
          "ingredients": "Мороженое пломбир, молоко",
          "variants": [
            {
              "size": "400 мл",
              "price": 330,
              "kcal": 460,
              "protein": 12,
              "fat": 24,
              "carbs": 49
            }
          ]
        },
        {
          "id": "shake-strawberry",
          "name": "Милкшейк Клубника",
          "tags": [
            "cold"
          ],
          "ingredients": "Мороженое пломбир, молоко, клубничный сироп/пюре",
          "variants": [
            {
              "size": "400 мл",
              "price": 330,
              "kcal": 500,
              "protein": 12,
              "fat": 24,
              "carbs": 59
            }
          ]
        },
        {
          "id": "shake-banana",
          "name": "Милкшейк Банан",
          "tags": [
            "cold"
          ],
          "ingredients": "Мороженое пломбир, молоко, банан/банановый сироп",
          "variants": [
            {
              "size": "400 мл",
              "price": 330,
              "kcal": 510,
              "protein": 13,
              "fat": 24,
              "carbs": 61.5
            }
          ]
        },
        {
          "id": "shake-nutella",
          "name": "Милкшейк Нутелла",
          "tags": [
            "cold"
          ],
          "ingredients": "Мороженое пломбир, молоко, орехово-шоколадная паста",
          "variants": [
            {
              "size": "400 мл",
              "price": 330,
              "kcal": 600,
              "protein": 14,
              "fat": 32.5,
              "carbs": 64
            }
          ]
        },
        {
          "id": "shake-mascarpone",
          "name": "Милкшейк Маскарпоне",
          "tags": [
            "cold"
          ],
          "ingredients": "Мороженое пломбир, молоко, сыр маскарпоне",
          "variants": [
            {
              "size": "400 мл",
              "price": 330,
              "kcal": 590,
              "protein": 13,
              "fat": 37,
              "carbs": 51
            }
          ]
        }
      ]
    },
    {
      "id": "tea",
      "title": "Чай",
      "items": [
        {
          "id": "tea-taiga",
          "name": "Чай Таёжный сбор",
          "tags": [
            "hot"
          ],
          "ingredients": "Чёрный чай, рябина, черника, ежевика, календула, листья ежевики, василёк",
          "variants": [
            {
              "size": "400 мл",
              "price": 250,
              "kcal": 10,
              "protein": 0.2,
              "fat": 0,
              "carbs": 2
            },
            {
              "size": "800 мл",
              "price": 350,
              "kcal": 18,
              "protein": 0.4,
              "fat": 0,
              "carbs": 3.5
            },
            {
              "size": "1600 мл",
              "price": 500,
              "kcal": 25,
              "protein": 0.5,
              "fat": 0,
              "carbs": 5
            }
          ]
        },
        {
          "id": "tea-sea-buckthorn",
          "name": "Чай Облепиховый",
          "tags": [
            "hot"
          ],
          "ingredients": "Чай ёлки-палки, облепиховый морс",
          "variants": [
            {
              "size": "400 мл",
              "price": 250,
              "kcal": 140,
              "protein": 0.5,
              "fat": 1,
              "carbs": 32
            },
            {
              "size": "800 мл",
              "price": 350,
              "kcal": 280,
              "protein": 1,
              "fat": 2,
              "carbs": 64
            },
            {
              "size": "1600 мл",
              "price": 500,
              "kcal": 560,
              "protein": 2,
              "fat": 4,
              "carbs": 128
            }
          ]
        },
        {
          "id": "tea-tieguanyin",
          "name": "Чай Те Гуань Инь",
          "tags": [
            "hot"
          ],
          "ingredients": "Зелёный китайский улун",
          "variants": [
            {
              "size": "400 мл",
              "price": 250,
              "kcal": 2,
              "protein": 0,
              "fat": 0,
              "carbs": 0.5
            },
            {
              "size": "800 мл",
              "price": 350,
              "kcal": 3,
              "protein": 0,
              "fat": 0,
              "carbs": 0.8
            },
            {
              "size": "1600 мл",
              "price": 500,
              "kcal": 5,
              "protein": 0,
              "fat": 0,
              "carbs": 1
            }
          ]
        },
        {
          "id": "tea-impudent-fruit",
          "name": "Чай Нахальный фрукт",
          "tags": [
            "hot"
          ],
          "ingredients": "Листья каркаде с кусочками фруктов",
          "variants": [
            {
              "size": "400 мл",
              "price": 250,
              "kcal": 15,
              "protein": 0.2,
              "fat": 0,
              "carbs": 3
            },
            {
              "size": "800 мл",
              "price": 350,
              "kcal": 25,
              "protein": 0.4,
              "fat": 0,
              "carbs": 5.5
            },
            {
              "size": "1600 мл",
              "price": 500,
              "kcal": 35,
              "protein": 0.5,
              "fat": 0,
              "carbs": 8
            }
          ]
        },
        {
          "id": "tea-bashkir",
          "name": "Чай Башкирский",
          "tags": [
            "hot"
          ],
          "ingredients": "Душица, зверобой, цветки липы, чабрец, чага, листья смородины и бадана",
          "variants": [
            {
              "size": "400 мл",
              "price": 250,
              "kcal": 5,
              "protein": 0,
              "fat": 0,
              "carbs": 1
            },
            {
              "size": "800 мл",
              "price": 350,
              "kcal": 10,
              "protein": 0,
              "fat": 0,
              "carbs": 2
            },
            {
              "size": "1600 мл",
              "price": 500,
              "kcal": 15,
              "protein": 0,
              "fat": 0,
              "carbs": 3
            }
          ]
        },
        {
          "id": "tea-yolki-palka",
          "name": "Чай Ёлки-палка",
          "tags": [
            "hot"
          ],
          "ingredients": "Зелёный чай, ягоды смородины и аронии, сосновые почки, мята, душица, ольха, листики брусники и ежевики",
          "variants": [
            {
              "size": "400 мл",
              "price": 250,
              "kcal": 10,
              "protein": 0.2,
              "fat": 0,
              "carbs": 2
            },
            {
              "size": "800 мл",
              "price": 350,
              "kcal": 18,
              "protein": 0.4,
              "fat": 0,
              "carbs": 3.5
            },
            {
              "size": "1600 мл",
              "price": 500,
              "kcal": 25,
              "protein": 0.5,
              "fat": 0,
              "carbs": 5
            }
          ]
        }
      ]
    },
    {
      "id": "lemonades",
      "title": "Лимонады",
      "items": [
        {
          "id": "lem-mojito",
          "name": "Мохито (классика / клубника)",
          "tags": [
            "cold"
          ],
          "ingredients": "Газированная вода, лайм, мята, сироп (в клубничном — клубничное пюре), лёд",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 140,
              "protein": 0,
              "fat": 0,
              "carbs": 35
            }
          ]
        },
        {
          "id": "lem-mango-passion",
          "name": "Манго-маракуйя-апельсин",
          "tags": [
            "cold"
          ],
          "ingredients": "Газированная вода, основа манго и маракуйи, апельсин, лёд",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 170,
              "protein": 0.5,
              "fat": 0,
              "carbs": 41
            }
          ]
        },
        {
          "id": "lem-pear-cherry",
          "name": "Груша-вишня",
          "tags": [
            "cold"
          ],
          "ingredients": "Газированная вода, грушевая основа, вишнёвая основа, лёд",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 160,
              "protein": 0,
              "fat": 0,
              "carbs": 40
            }
          ]
        },
        {
          "id": "lem-kiwi-basil",
          "name": "Киви-базилик",
          "tags": [
            "cold"
          ],
          "ingredients": "Газированная вода, основа киви, свежий базилик, сироп, лёд",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 150,
              "protein": 0.5,
              "fat": 0,
              "carbs": 37
            }
          ]
        },
        {
          "id": "lem-orange-strawberry",
          "name": "Апельсин-клубника",
          "tags": [
            "cold"
          ],
          "ingredients": "Газированная вода, апельсин, клубничная основа, лёд",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 160,
              "protein": 0.5,
              "fat": 0,
              "carbs": 40
            }
          ]
        },
        {
          "id": "lem-blueberry-violet",
          "name": "Черника-мята-фиалка",
          "tags": [
            "cold"
          ],
          "ingredients": "Газированная вода, черничная основа, сироп фиалки, свежая мята, лёд",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 155,
              "protein": 0,
              "fat": 0,
              "carbs": 39
            }
          ]
        }
      ]
    },
    {
      "id": "citadel-specials",
      "title": "Рецепты Цитадели",
      "items": [
        {
          "id": "dragon-tear",
          "subcategory": "Кофе",
          "name": "Слеза дракона",
          "tags": [
            "cold"
          ],
          "ingredients": "Эспрессо, тоник, морс из клюквы",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 155,
              "protein": 0.5,
              "fat": 0,
              "carbs": 38
            }
          ]
        },
        {
          "id": "hobbit-treasure",
          "subcategory": "Кофе",
          "name": "Сокровище хоббита",
          "tags": [
            "hot"
          ],
          "ingredients": "Эспрессо, сливки, основа (сливочный сыр, пряная тыква, морковный сироп), соль/корица по вкусу",
          "variants": [
            {
              "size": "400 мл",
              "price": 350,
              "kcal": 465,
              "protein": 9,
              "fat": 33,
              "carbs": 35
            }
          ]
        },
        {
          "id": "cheese-spell",
          "subcategory": "Кофе",
          "name": "Сырное заклятье",
          "tags": [
            "cold"
          ],
          "ingredients": "Милкшейк маскарпоне и эспрессо",
          "variants": [
            {
              "size": "400 мл",
              "price": 350,
              "kcal": 555,
              "protein": 12,
              "fat": 35,
              "carbs": 47.5
            }
          ]
        },
        {
          "id": "el-amigo",
          "subcategory": "Кофе",
          "name": "Эль амиго",
          "tags": [
            "hot"
          ],
          "ingredients": "Раф с сиропом табак",
          "variants": [
            {
              "size": "400 мл",
              "price": 330,
              "kcal": 410,
              "protein": 7.5,
              "fat": 27.5,
              "carbs": 33
            }
          ]
        },
        {
          "id": "cherry-baron",
          "subcategory": "Не кофе",
          "name": "Вишнёвый барон",
          "tags": [
            "hot"
          ],
          "ingredients": "Лемонграсс, вишнёвый сок, основа малина-имбирь",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 160,
              "protein": 0.5,
              "fat": 0,
              "carbs": 38
            },
            {
              "size": "800 мл",
              "price": 400,
              "kcal": 320,
              "protein": 1,
              "fat": 0,
              "carbs": 76
            },
            {
              "size": "1600 мл",
              "price": 550,
              "kcal": 640,
              "protein": 2,
              "fat": 0,
              "carbs": 152
            }
          ]
        },
        {
          "id": "mockingjay",
          "subcategory": "Не кофе",
          "name": "Пересмешник",
          "tags": [
            "hot"
          ],
          "ingredients": "Цикорий, молоко, сироп попкорн",
          "variants": [
            {
              "size": "400 мл",
              "price": 320,
              "kcal": 240,
              "protein": 10,
              "fat": 10,
              "carbs": 29
            }
          ]
        },
        {
          "id": "witch-elixir",
          "subcategory": "Не кофе",
          "name": "Эликсир колдуньи",
          "tags": [
            "cold"
          ],
          "ingredients": "Сироп блю кюрасао, основа огурец-апельсин, газировка",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 145,
              "protein": 0,
              "fat": 0,
              "carbs": 36
            }
          ]
        },
        {
          "id": "white-wolf-soul",
          "subcategory": "Не кофе",
          "name": "Душа белого волка",
          "tags": [
            "cold"
          ],
          "ingredients": "Основа малина-виноград, основа ежевика-фиалка, газировка",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 158,
              "protein": 0,
              "fat": 0,
              "carbs": 39
            }
          ]
        },
        {
          "id": "royal-decree",
          "subcategory": "Не кофе",
          "name": "Королевский указ",
          "tags": [
            "cold"
          ],
          "ingredients": "Сироп попкорн, основа юдзу, газировка",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 162,
              "protein": 0,
              "fat": 0,
              "carbs": 40.5
            }
          ]
        },
        {
          "id": "druid-secret",
          "subcategory": "Не кофе",
          "name": "Секрет друида",
          "tags": [
            "cold"
          ],
          "ingredients": "Основа щавель-лимон, газировка",
          "variants": [
            {
              "size": "400 мл",
              "price": 300,
              "kcal": 135,
              "protein": 0,
              "fat": 0,
              "carbs": 33.5
            }
          ]
        }
      ]
    },
    {
      "id": "addons",
      "title": "Добавки",
      "items": [
        {
          "id": "syrup",
          "name": "Сироп на выбор",
          "ingredients": "Карамель, Солёная карамель, Миндаль, Ваниль, Чёрная смородина, Банан, Лесной орех, Вишня, Персик, Попкорн, Табак",
          "variants": [
            {
              "size": "25 мл",
              "price": 40,
              "kcal": 72,
              "protein": 0,
              "fat": 0,
              "carbs": 18
            }
          ]
        },
        {
          "id": "sugar",
          "name": "Сахар",
          "ingredients": "Сахар-песок",
          "variants": [
            {
              "size": "5 г",
              "price": 0,
              "kcal": 20,
              "protein": 0,
              "fat": 0,
              "carbs": 5
            }
          ]
        },
        {
          "id": "cinnamon",
          "name": "Корица",
          "ingredients": "Молотая корица",
          "variants": [
            {
              "size": "1 г",
              "price": 0,
              "kcal": 4,
              "protein": 0.1,
              "fat": 0,
              "carbs": 1
            }
          ]
        },
        {
          "id": "milk",
          "name": "Молоко",
          "ingredients": "Коровье молоко 3,2%",
          "variants": [
            {
              "size": "50 мл",
              "price": 20,
              "kcal": 30,
              "protein": 1.5,
              "fat": 1.6,
              "carbs": 2.4
            }
          ]
        },
        {
          "id": "cream",
          "name": "Сливки",
          "ingredients": "Питьевые сливки",
          "variants": [
            {
              "size": "30 мл",
              "price": 30,
              "kcal": 48,
              "protein": 0.8,
              "fat": 4.5,
              "carbs": 1.2
            }
          ]
        },
        {
          "id": "marshmallow",
          "name": "Маршмеллоу",
          "ingredients": "Воздушный зефир",
          "variants": [
            {
              "size": "20 г",
              "price": 30,
              "kcal": 58,
              "protein": 0.5,
              "fat": 0,
              "carbs": 14
            }
          ]
        }
      ]
    }
  ]
};
