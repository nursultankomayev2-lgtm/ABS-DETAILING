const services = [
  {
    name: "ПОЛИРОВКА",
    number: "01",
    subtitle: "Кузовтың мінсіз жылтыры",
    description: "Автокөлік кузовындағы ұсақ сызаттарды, күңгірттікті және бояу бетіндегі ақауларды азайтуға арналған кәсіби полировка.",
    options: [
      "1 кезеңді полировка",
      "2 кезеңді полировка",
      "3 кезеңді полировка"
    ],
    benefits: [
      "Кузовтың жылтыры артады",
      "Ұсақ сызаттар азаяды",
      "Автокөліктің сыртқы көрінісі жақсарады"
    ],
    price: "Бағасы көлік жағдайына байланысты"
  },
  {
    name: "КЕРАМИКА",
    number: "02",
    subtitle: "Ұзақ мерзімді қорғаныс",
    description: "Кузовқа арнайы керамикалық қорғаныс қабатын жағу.",
    options: [
      "Керамикалық қорғаныс",
      "Гидрофобты әсер",
      "Жылтырды күшейту"
    ],
    benefits: [
      "Су тамшылары беттен оңай ағады",
      "Кузовты жуу жеңілдейді",
      "Бояу бетінің жылтыры сақталады"
    ],
    price: "Бағасы таңдалған материалға байланысты"
  },
  {
    name: "БРОНЕПЛЁНКА PPF",
    number: "03",
    subtitle: "Кузовты қорғау",
    description: "Автокөлік кузовына мөлдір қорғаныс пленкасын орнату.",
    options: [
      "Капот",
      "Алдыңғы бампер",
      "Алдыңғы қанаттар",
      "Фаралар",
      "Есіктер",
      "Толық кузов"
    ],
    benefits: [
      "Ұсақ тас іздерінен қорғауға көмектеседі",
      "Бояу қабатын сақтауға көмектеседі",
      "Кузовтың бастапқы көрінісін сақтайды"
    ],
    price: "Бағасы пленка көлеміне байланысты"
  },
  {
    name: "ТОНИРОВКА",
    number: "04",
    subtitle: "Стиль және жайлылық",
    description: "Артқы бүйір әйнектер мен артқы әйнекке тонировка пленкасын мұқият орнату.",
    options: [
      "Артқы бүйір әйнектер",
      "Артқы әйнек",
      "Орнату жұмыстары"
    ],
    benefits: [
      "Салондағы күн сәулесін азайтады",
      "Жеке кеңістікті сақтауға көмектеседі",
      "Автокөліктің сыртқы көрінісін өзгертеді"
    ],
    price: "15 000 ₸ — тек артқы әйнектерге"
  },
  {
    name: "ХИМЧИСТКА",
    number: "05",
    subtitle: "Таза салон — жаңа әсер",
    description: "Автокөлік салонын арнайы құралдармен және кәсіби жабдықтармен терең тазалау.",
    options: [
      "Орындықтарды тазалау",
      "Еден мен кілемдерді тазалау",
      "Салонды толық химчистка жасау"
    ],
    benefits: [
      "Кір мен дақтарды кетіруге көмектеседі",
      "Салонның тазалығын қалпына келтіреді",
      "Жағымсыз иістерді азайтуға көмектеседі"
    ],
    price: "Бағасы салон жағдайына байланысты"
  },
  {
    name: "ШУМОИЗОЛЯЦИЯ",
    number: "06",
    subtitle: "Салондағы тыныштық",
    description: "Автокөліктің белгілі бір бөліктеріне арнайы дыбыс оқшаулағыш материалдар орнату.",
    options: [
      "Есіктер",
      "Еден",
      "Дөңгелек аркалары",
      "Толық салон"
    ],
    benefits: [
      "Жолдағы шуды азайтуға көмектеседі",
      "Салондағы жайлылықты арттырады",
      "Музыка дыбысының сапасын жақсартуға көмектеседі"
    ],
    price: "Бағасы таңдалған аймаққа байланысты"
  }
];

const grid = document.getElementById("servicesGrid");
const modal = document.getElementById("serviceModal");
const details = document.getElementById("serviceDetails");
const closeModal = document.getElementById("closeModal");

function renderServices() {
  grid.innerHTML = services.map((service, index) => `
    <article class="service-card" data-index="${index}">
      <div class="service-card-top">
        <span class="service-number">${service.number}</span>
        <span class="service-arrow">↗</span>
      </div>
      <div>
        <p class="service-small">${service.subtitle}</p>
        <h3>${service.name}</h3>
        <span class="service-more">ПОДРОБНЕЕ ОБ УСЛУГЕ ↗</span>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".service-card").forEach(card => {
    card.addEventListener("click", () => {
      openService(Number(card.dataset.index));
    });
  });
}

function openService(index) {
  const service = services[index];

  details.innerHTML = `
    <p class="eyebrow">ABS DETAILING / ${service.number}</p>
    <h2>${service.name}<span>.</span></h2>
    <p class="modal-subtitle">${service.subtitle}</p>

    <div class="detail-block">
      <h3>ОБ УСЛУГЕ</h3>
      <p>${service.description}</p>
    </div>

    <div class="detail-block">
      <h3>ЧТО ВХОДИТ</h3>
      <ul>${service.options.map(item => `<li>${item}</li>`).join("")}</ul>
    </div>

    <div class="detail-block">
      <h3>ПРЕИМУЩЕСТВА</h3>
      <ul>${service.benefits.map(item => `<li>${item}</li>`).join("")}</ul>
    </div>

    <div class="detail-price">
      <p>СТОИМОСТЬ</p>
      <strong>${service.price}</strong>
    </div>

    <a href="#contacts" class="main-btn modal-book">УЗНАТЬ ПОДРОБНОСТИ ↗</a>
  `;

  modal.classList.add("active");
  document.body.classList.add("modal-open");
}

function hideModal() {
  modal.classList.remove("active");
  document.body.classList.remove("modal-open");
}

closeModal.addEventListener("click", hideModal);

modal.addEventListener("click", event => {
  if (event.target === modal) hideModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") hideModal();
});

details.addEventListener("click", event => {
  if (event.target.closest(".modal-book")) hideModal();
});

renderServices();

const footerText = document.querySelector("footer p");
if (footerText) {
  footerText.textContent =
    `© ${new Date().getFullYear()} ABS DETAILING. Все права защищены.`;
}
