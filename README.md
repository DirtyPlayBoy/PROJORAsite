# PROЖОРА — шаблон сайта ресторана

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JS">
  <img src="https://img.shields.io/badge/Telegram-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram">
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" alt="MIT">
</p>

Готовый адаптивный шаблон сайта для ресторана, кафе или доставки еды. Чистые HTML, CSS и JavaScript — без сборки и зависимостей.

## ✨ Возможности

- Меню с категориями, генерируемое из одного JS-объекта
- 3D-наклон карточек блюд
- Корзина с сохранением в localStorage
- Форма заказа с доставкой
- Уведомления о заказах в Telegram
- Drag-scroll и автопрокрутка каруселей
- Адаптив под телефоны, планшеты и десктоп

## 📁 Структура

```
index.html    разметка страницы
style.css     стили и анимации
script.js     меню, корзина, 3D-эффекты, отправка заказов
img/          фото блюд и героя
Fonts/        кастомные шрифты
```

## 🚀 Быстрый старт

1. Склонируйте репозиторий или скачайте архив.
2. Откройте `index.html` в браузере — сайт работает локально без сервера.
3. Замените URL изображений в `script.js` (объект `menu`) на свои фото.

## 🤖 Заказы в Telegram

В `script.js` укажите данные бота:

```js
const TELEGRAM_TOKEN = "ВАШ_ТОКЕН_БОТА";
const TELEGRAM_CHAT_ID = "ВАШ_CHAT_ID";
```

> ⚠️ Шаблон вызывает Telegram Bot API прямо из браузера, поэтому токен бота виден
> посетителям. Для продакшена проксируйте запрос через небольшой бэкенд
> (serverless-функция или PHP-эндпоинт) и храните токен на сервере.

## 🎨 Кастомизация

- Блюда, цены и категории: `menu` и `CATEGORY_TITLES` в `script.js`
- Цвета и типографика: CSS-переменные в начале `style.css`
- Изображения: локальные файлы в `img/` или абсолютные URL

## 📄 Лицензия

[MIT](LICENSE) © 2026 Evgeni Salamakha