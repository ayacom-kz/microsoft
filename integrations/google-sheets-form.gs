/**
 * Приём заявок с лендинга «AI & 1С» в Google Таблицу.
 *
 * Как подключить (один раз, ~5 минут):
 *  1. Создайте Google Таблицу (например, «Регистрации — AI & 1С»).
 *  2. В таблице: Расширения → Apps Script. Удалите всё в Code.gs и вставьте этот файл целиком. Сохраните.
 *  3. Справа вверху: «Начать развертывание» (Deploy) → «Новое развертывание».
 *     Тип: «Веб-приложение». Выполнять от имени: «Я». Доступ: «Все» (Anyone).
 *  4. Разрешите доступ к таблице (Google попросит подтвердить — это ваш собственный скрипт).
 *  5. Скопируйте URL веб-приложения (заканчивается на /exec) и вставьте его в config.js:
 *       registerEndpoint: "https://script.google.com/macros/s/……/exec",
 *  6. Отправьте тестовую заявку с сайта — в таблице появится лист «Регистрации» с новой строкой.
 *
 * Если потом меняете этот код: Deploy → Manage deployments → карандаш → Version: New version → Deploy.
 * URL при этом остаётся прежним.
 */

const SHEET_NAME = 'Регистрации';
const HEADERS = ['Дата и время', 'Имя', 'Email', 'Компания', 'Повтор email', 'Страница',
                 'Согласие на обработку ПДн', 'Согласие на рассылку'];

// Необязательно: адрес, на который приходит письмо о каждой новой заявке. Пусто — без уведомлений.
const NOTIFY_EMAIL = '';

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Ловушка для ботов: скрытое поле website люди не заполняют.
  if (p.website) return json_({ ok: true });

  const name = clean_(p.name, 120);
  const email = clean_(p.email, 160).toLowerCase();
  const company = clean_(p.company, 160);
  const consent = clean_(p.consent, 10);
  const marketing = clean_(p.marketing, 10);
  // Без согласия на обработку персональных данных заявку не сохраняем.
  if (!consent) return json_({ ok: false, error: 'consent' });
  if (!name || !company || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json_({ ok: false, error: 'invalid' });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = sheet_();
    const last = sheet.getLastRow();
    const emails = last > 1 ? sheet.getRange(2, 3, last - 1, 1).getValues().flat() : [];
    const duplicate = emails.indexOf(email) !== -1;
    sheet.appendRow([new Date(), name, email, company, duplicate ? 'да' : '', clean_(p.page, 300),
                     consent ? 'да' : 'нет', marketing ? 'да' : 'нет']);
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, 'Новая регистрация: AI & 1С',
      'Имя: ' + name + '\nEmail: ' + email + '\nКомпания: ' + company);
  }
  return json_({ ok: true });
}

// Открытие URL в браузере — простая проверка, что развертывание работает.
function doGet() {
  return json_({ ok: true, service: 'AI & 1С registrations' });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('dd.mm.yyyy hh:mm');
  }
  // Заголовки ставим/обновляем всегда: так в старой таблице появятся новые колонки.
  const head = sheet.getRange(1, 1, 1, HEADERS.length);
  if (head.getValues()[0].join('|') !== HEADERS.join('|')) head.setValues([HEADERS]).setFontWeight('bold');
  return sheet;
}

// Обрезает лишнее и защищает от формул в ячейках (=, +, -, @ в начале).
function clean_(value, max) {
  let s = String(value || '').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
