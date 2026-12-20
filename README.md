# PROZHORA — Restaurant Website Template

[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

A ready-to-use responsive website template for a restaurant, cafe or food delivery service.
Pure HTML, CSS and JavaScript — no build step, no dependencies.

## Features

- Menu with categories generated from a single JavaScript data object
- 3D tilt effect on dish cards
- Shopping cart with localStorage persistence
- Order form with delivery details
- Telegram notifications for new orders
- Drag-scroll and auto-scroll carousels
- Responsive layout for phones, tablets and desktops

## Project structure

```
index.html    page markup
style.css     styles and animations
script.js     menu rendering, cart, 3D tilt, Telegram order sending
img/          dish and hero images
Fonts/        custom fonts
```

## Quick start

1. Clone the repository or download the archive.
2. Open `index.html` in a browser — the site works locally without a server.
3. Replace image URLs in `script.js` (`menu` object) with your own photos.

## Telegram order notifications

In `script.js` set your bot credentials:

```js
const TELEGRAM_TOKEN = "YOUR_BOT_TOKEN";
const TELEGRAM_CHAT_ID = "YOUR_CHAT_ID";
```

> Security note: this template calls the Telegram Bot API directly from the browser,
> so the bot token is visible to visitors. For production, proxy the request through
> a small backend (serverless function or PHP endpoint) and keep the token on the server.

## Customization

- Menu items, prices and categories: `menu` and `CATEGORY_TITLES` in `script.js`
- Colors and typography: CSS variables at the top of `style.css`
- Images: local files in `img/` or absolute URLs

## License

[MIT](LICENSE) © 2026 Evgeni Salamakha