// ABS DETAILING — Main JavaScript

document.addEventListener("DOMContentLoaded", () => {

  // Плавное появление элементов при прокрутке
  const elements = document.querySelectorAll(
    ".service-card, .about, .booking"
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });

  // Кнопки записи
  document.querySelectorAll('a[href="#booking"]').forEach(button => {
    button.addEventListener("click", () => {
      console.log("ABS DETAILING: клиент перешёл к записи");
    });
  });

  // Текущий год в подвале
  const year = document.querySelector("footer p");
  if (year) {
    year.textContent =
      `© ${new Date().getFullYear()} ABS DETAILING. Все права защищены.`;
  }

});

