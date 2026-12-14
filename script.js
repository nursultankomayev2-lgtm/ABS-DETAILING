const services = [
  {
    id: "cleaning",
    number: "01",
    name: "Химчистка",
    description: "Глубокая очистка салона автомобиля.",
    groups: [
      {
        title: "Стоимость химчистки",
        prices: [
          ["Легковой автомобиль", "60 000 ₸"],
          ["Кроссовер", "70 000 ₸"],
          ["Внедорожник", "80 000 ₸"],
          ["Минивэн", "90 000 ₸"]
        ]
      }
    ]
  },
  {
    id: "polishing",
    number: "02",
    name: "Полировка кузова",
    description: "Восстановление блеска и внешнего вида кузова.",
    groups: [
      {
        title: "Стоимость полировки",
        prices: [
          ["Легковой автомобиль", "60 000 ₸"],
          ["Кроссовер", "70 000 ₸"],
          ["Джип", "80 000 ₸"]
        ]
      }
    ]
  },
  {
    id: "ceramic",
    number: "03",
    name: "Керамическое покрытие",
    description: "Защита кузова и глубокий блеск.",
    groups: [
      {
        title: "Варианты покрытия",
        prices: [
          ["1 слой", "40 000 ₸"],
          ["2 слоя", "60 000 ₸"]
        ]
      }
    ]
  },
  {
    id: "atelier",
    number: "04",
    name: "Автоателье",
    description: "Индивидуальный пошив автомобильных чехлов.",
    groups: [
      {
        title: "Чехлы из велюра",
        prices: [
          ["5 мест", "70 000 ₸"],
          ["7 мест", "100 000 ₸"],
          ["9 мест", "130 000 ₸"]
        ]
      },
      {
        title: "Чехлы из кожи",
        prices: [
          ["5 мест", "150 000 ₸"],
          ["7 мест", "180 000 ₸"],
          ["9 мест", "220 000 ₸"]
        ]
      }
    ]
  },
  {
    id: "sound",
    number: "05",
    name: "Шумоизоляция",
    description: "Комфорт и тишина в салоне автомобиля.",
    groups: [
      {
        title: "Пакеты шумоизоляции",
        prices: [
          ["STANDARD — материал IMAT", "220 000 ₸"],
          ["LUXURY — материал Тишина", "320 000 ₸"],
          ["PREMIUM — материал Комфорт", "450 000 ₸"]
        ]
      }
    ]
  },
  {
    id: "ppf",
    number: "06",
    name: "Бронеплёнка кузова",
    description: "Защита лакокрасочного покрытия автомобиля.",
    groups: [
      {
        title: "Легковые автомобили",
        prices: [
          ["STANDARD", "250 000 ₸"],
          ["LUXURY", "350 000 ₸"],
          ["PREMIUM", "900 000 ₸"]
        ]
      },
      {
        title: "Внедорожники",
        prices: [
          ["STANDARD", "300 000 ₸"],
          ["LUXURY", "400 000 ₸"],
          ["PREMIUM", "1 100 000 ₸"]
        ]
      }
    ],
    note: "Стоимость пакетов зависит от объёма и сложности выполняемых работ, а не только от стоимости материала."
  },
  {
    id: "interior-film",
    number: "07",
    name: "Плёнка для салона",
    description: "Защита элементов интерьера от царапин и износа.",
    groups: [
      {
        title: "Виды плёнки",
        prices: [
          ["Прозрачная плёнка — 1 деталь", "2 500 ₸"],
          ["Чёрная текстурная — 1 деталь", "3 500 ₸"]
        ]
      }
    ]
  }
];

const grid = document.getElementById("servicesGrid");
const modal = document.getElementById("serviceModal");
const details = document.getElementById("serviceDetails");
const closeButton = document.getElementById("closeModal");

// Создание карточек услуг
services.forEach(service => {
  const card = document.createElement("article");

  card.className = "service-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");

  card.innerHTML = `
    <span class="service-number">${service.number}</span>
    <h3>${service.name}</h3>
    <p>${service.description}</p>
    <span class="service-link">ПОДРОБНЕЕ ↗</span>
  `;

  card.addEventListener("click", () => openService(service.id));

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openService(service.id);
    }
  });

  grid.appendChild(card);
});

// Открытие услуги
function openService(id) {
  const service = services.find(item => item.id === id);

  if (!service) return;

  details.innerHTML = `
    <p class="eyebrow">ABS DETAILING / ${service.number}</p>
    <h2>${service.name}</h2>
    <p class="modal-note">${service.description}</p>

    ${service.groups.map(group => `
      <h3>${group.title}</h3>
      <ul class="price-list">
        ${group.prices.map(price => `
          <li>
            <span>${price[0]}</span>
            <strong>${price[1]}</strong>
          </li>
        `).join("")}
      </ul>
    `).join("")}

    ${service.note ? `
      <p class="modal-note">${service.note}</p>
    ` : ""}
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Закрытие окна
function closeService() {
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

closeButton.addEventListener("click", closeService);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeService();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeService();
  }
});
