/*
 * Настройки лендинга «AI & 1С».
 * Меняйте значения здесь — вёрстку (Main.dc.html) трогать не нужно.
 * Пустая строка "" = данных пока нет: на странице показывается заглушка.
 */
window.LANDING_CONFIG = {
  // Ссылка на подключение к вебинару (Teams, Zoom и т. п.).
  // Пока пусто — вместо QR-кода в билете показывается заглушка, рабочего QR нет.
  joinUrl: "",

  // Адрес, куда форма регистрации отправляет заявку (POST, поля: name, email, company, page).
  // Для Google Таблицы: URL веб-приложения Apps Script (…/exec) — инструкция в integrations/google-sheets-form.gs.
  // Пока пусто — форма ничего не отправляет и честно сообщает, что регистрация ещё не подключена.
  registerEndpoint: "https://script.google.com/macros/s/AKfycbyCqnPl84tRqZ0qT1Cmxbdki9Olyk-anJUZ4dAs6DwW7kKdv__1k2WBPzhwRf-N64Me/exec",

  // Изображение 3D-подарка (квадратное). Пусто "" — вместо него показывается заглушка.
  giftImage: "./assets/gift-3d.jpg",

  // Спикеры. Фамилии, должности, темы и фото пока не подтверждены — стоят заглушки в [скобках].
  // Порядок карточек: 1-я — с логотипом Microsoft, 2-я — с логотипом Solvas.
  speakers: [
    {
      firstName: "Андрей",
      lastName: "[Фамилия]",
      role: "[Должность]",
      topic: "[Тема выступления]",
      photo: "./assets/3235b0098eb66f7c4a9dbd435f8b7df7.jpg" // демо-фото, заменить
    },
    {
      firstName: "Артём",
      lastName: "[Фамилия]",
      role: "[Должность]",
      topic: "[Тема выступления]",
      photo: "./assets/658faf6d86689e2f42ad233a21b71aba.jpg" // демо-фото, заменить
    }
  ]
};
