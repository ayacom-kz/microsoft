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

  // Спикер (один, карточка с логотипом Solvas).
  // topic: тема выступления — пока пусто, блок «Тема» на странице скрыт. Впишите текст, и он появится.
  speakers: [
    {
      firstName: "Андрей",
      lastName: "Левченко",
      role: "Системный архитектор",
      topic: "",
      photo: "./assets/speaker-levchenko.jpg"
    }
  ]
};
