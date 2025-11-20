// =============== МЕНЮ (пример, дальше можешь расширить сам) ===============
const menu = {
    holod: [
        {
            name: "Клаб-сэндвич с курицей",
            desc: "Тосты, куриное филе, сыр, свежие овощи и соус.",
            weight: "230 г",
            price: 290,
            img: "https://prozhora.ru/wp-content/uploads/2023/10/0r0a1302-1536x1025.jpg"
        },
        {
            name: "Соленья по-домашнему",
            desc: "Огурцы, помидоры, квашеная капуста, зелень.",
            weight: "250 г",
            price: 290,
            img: "https://prozhora.ru/wp-content/uploads/2023/12/155a0265-1536x1025.jpg"
        },

        {
            name: "Соленья по-домашнему",
            desc: "Огурцы, помидоры, квашеная капуста, зелень.",
            weight: "250 г",
            price: 290,
            img: "https://prozhora.ru/wp-content/uploads/2023/12/155a0265-1536x1025.jpg"
        },

        {
            name: "Соленья по-домашнему",
            desc: "Огурцы, помидоры, квашеная капуста, зелень.",
            weight: "250 г",
            price: 290,
            img: "https://prozhora.ru/wp-content/uploads/2023/12/155a0265-1536x1025.jpg"
        },

        {
            name: "Соленья по-домашнему",
            desc: "Огурцы, помидоры, квашеная капуста, зелень.",
            weight: "250 г",
            price: 290,
            img: "https://prozhora.ru/wp-content/uploads/2023/12/155a0265-1536x1025.jpg"
        },

        
        {
            name: "Соленья по-домашнему",
            desc: "Огурцы, помидоры, квашеная капуста, зелень.",
            weight: "250 г",
            price: 290,
            img: "https://prozhora.ru/wp-content/uploads/2023/12/155a0265-1536x1025.jpg"
        },

        
        {
            name: "Соленья по-домашнему",
            desc: "Огурцы, помидоры, квашеная капуста, зелень.",
            weight: "250 г",
            price: 290,
            img: "https://prozhora.ru/wp-content/uploads/2023/12/155a0265-1536x1025.jpg"
        }
    ],
    pizza: [
        {
            name: "Пицца Макси бургер",
            desc: "Моцарелла, дорблю, пармезан, гауда, томатный соус.",
            weight: "30 см",
            price: 810,
            img: "https://prozhora.ru/wp-content/uploads/2024/01/0r0a1476-300x300.jpg"
        },
        {
            name: "Пицца Маргарита",
            desc: "Томатный соус, моцарелла, базилик.",
            weight: "30 см",
            price: 590,
            img: "https://prozhora.ru/wp-content/uploads/2024/01/0r0a1469-300x300.jpg"
        }
    ],
    salads: [
        {
            name: "Салат Баварский с охотничьими колбасками",
            desc: "Курица, салат романо, сухарики, соус Цезарь.",
            weight: "210 г",
            price: 290,
            img: "https://prozhora.ru/wp-content/uploads/2023/10/0r0a1365-1536x1025.jpg"
        },
        {
            name: "Греческий салат",
            desc: "Овощи, маслины, сыр фета, оливковое масло.",
            weight: "220 г",
            price: 330,
            img: "img/salads/greek.jpg"
        }
    ],
    hot: [
        {
            name: "Бургер из мраморной говядины",
            desc: "Мраморная говядина, подача с соусом и гарниром.",
            weight: "300 г",
            price: 1190,
            img: "https://prozhora.ru/wp-content/uploads/2023/12/155a0370-768x512.jpg"
        },
        {
            name: "Колбаски говяжьи с картофелем хашбраун и томатным соусом",
            desc: "Бекон, сливочный соус, пармезан.",
            weight: "260 г",
            price: 420,
            img: "https://prozhora.ru/wp-content/uploads/2023/10/0r0a6333-2048x1537.jpg"
        }
    ],
    desserts: [
        {
            name: "Чизкейк",
            desc: "Нежный сливочный чизкейк на хрустящей основе.",
            weight: "120 г",
            price: 280,
            img: "img/desserts/cheesecake.jpg"
        },
        {
            name: "Тирамису",
            desc: "Классический итальянский десерт с кофе и маскарпоне.",
            weight: "130 г",
            price: 340,
            img: "img/desserts/tiramisu.jpg"
        }
    ],
    drinks: [
        {
            name: "Домашний лимонад",
            desc: "Лимон, мята, газированная вода.",
            weight: "400 мл",
            price: 150,
            img: "img/drinks/lemonade.jpg"
        },
        {
            name: "Кола",
            desc: "Охлаждённый напиток.",
            weight: "330 мл",
            price: 120,
            img: "img/drinks/cola.jpg"
        }
    ],
    sides: [
        {
            name: "Картофель фри",
            desc: "Золотистый картофель с хрустящей корочкой.",
            weight: "150 г",
            price: 160,
            img: "img/sides/fries.jpg"
        },
        {
            name: "Сырные шарики",
            desc: "Жареные шарики из сыра в панировке.",
            weight: "130 г",
            price: 240,
            img: "img/sides/cheeseballs.jpg"
        }
    ],
    sushi: [
        {
            name: "Ролл Филадельфия",
            desc: "Лосось, сливочный сыр, огурец.",
            weight: "8 шт",
            price: 470,
            img: "img/sushi/philadelphia.jpg"
        },
        {
            name: "Ролл Калифорния",
            desc: "Краб, авокадо, огурец, икра масаго.",
            weight: "8 шт",
            price: 420,
            img: "img/sushi/california.jpg"
        }
    ]
};

const CATEGORY_TITLES = {
    holod: "Холодные закуски",
    pizza: "Пицца",
    salads: "Салаты",
    hot: "Горячие блюда",
    desserts: "Десерты",
    drinks: "Напитки",
    sides: "Гарниры",
    sushi: "Роллы"
};

function renderFullMenu() {
    const container = document.getElementById("full-menu-container");
    container.innerHTML = "";

    for (const category in menu) {
        const title = CATEGORY_TITLES[category] || category;

        const itemsHtml = menu[category].map((item) => {
            return `
                <div class="menu-item">
                    <div class="tilt-wrap">
                        <img src="${item.img}" alt="${item.name}">
                        <div class="menu-item-info">
                            <h4>${item.name}</h4>
                            ${item.desc ? `<p class="desc">${item.desc}</p>` : ""}
                            ${item.weight ? `<p class="weight">${item.weight}</p>` : ""}
                            <p class="price">${item.price} ₽</p>
                            <button class="dish-add" onclick="addToCart('${item.name.replace(/'/g, "\\'")}', ${item.price})">
                                В корзину
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join("");

        container.innerHTML += `
            <div class="menu-category">
                <h3>${title}</h3>
                <div class="menu-items">
                    ${itemsHtml}
                </div>
            </div>
        `;
    }

    init3D();
}


// === ПРАВИЛЬНЫЙ 3D НАКЛОН КАРТОЧЕК ===
function init3D() {
    const cards = document.querySelectorAll(".menu-item");

    cards.forEach(card => {
        card.addEventListener("mousemove", e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / 12) * -1;
            const rotateY = (x - centerX) / 12;

            card.style.transform = `
                perspective(900px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale(1.04)
            `;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = `
                perspective(900px)
                rotateX(0deg)
                rotateY(0deg)
                scale(1)
            `;
        });
    });
}


// =============== ФИЛЬТР КАТЕГОРИЙ ===============
function filterMenu(category) {
    if (category === "all") {
        renderFullMenu();
        return;
    }

    const container = document.getElementById("full-menu-container");
    const title = CATEGORY_TITLES[category] || category;

    const itemsHtml = menu[category].map(item => `
        <div class="menu-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="menu-item-info">
                <h4>${item.name}</h4>
                ${item.desc ? `<p class="desc">${item.desc}</p>` : ""}
                ${item.weight ? `<p class="weight">${item.weight}</p>` : ""}
                <p class="price">${item.price} ₽</p>
                <button class="dish-add" onclick="addToCart('${item.name.replace(/'/g, "\\'")}', ${item.price})">
                    В корзину
                </button>
            </div>
        </div>
    `).join("");

    container.innerHTML = `
        <div class="menu-category">
            <h3>${title}</h3>
            <div class="menu-items">
                ${itemsHtml}
            </div>
        </div>
    `;

    document.querySelectorAll(".menu-item").forEach((el, i) => {
        el.style.animationDelay = `${i * 0.06}s`;
    });

    init3D();
    enableDragScroll();
    }
// =============== КОРЗИНА ===============
let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    saveCart();
    updateCartCount();
    showAddedToast();
}

function updateCartCount() {
    const countEl = document.getElementById("cart-count");
    if (countEl) {
        countEl.textContent = cart.length;
    }
}

function openCart() {
    renderCartItems();
    const modal = document.getElementById("cart-modal");
    if (modal) modal.style.display = "flex";
}

function closeCart() {
    const modal = document.getElementById("cart-modal");
    if (modal) modal.style.display = "none";
}

function renderCartItems() {
    const container = document.getElementById("cart-items");
    if (!container) return;

    container.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <span>${item.name} — ${item.price} ₽</span>
            <button class="remove-btn" onclick="removeFromCart(${index})">✖</button>
        </div>
    `).join("");

    updateCartSum();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    renderCartItems();
}

function updateCartSum() {
    const sum = cart.reduce((acc, item) => acc + item.price, 0);
    const sumEl = document.getElementById("cart-sum");
    if (sumEl) sumEl.textContent = sum + " ₽";
}

function saveCart() {
    localStorage.setItem("cart_prozhora", JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem("cart_prozhora");
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
    }
}

// ТОАСТ "ДОБАВЛЕНО"
function showAddedToast() {
    const toast = document.createElement("div");
    toast.className = "toast-add";
    toast.textContent = "Добавлено в корзину";
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 500);
    }, 1200);
}

// КНОПКА "СМОТРЕТЬ МЕНЮ" В HERO
function scrollToMenu() {
    const menuSection = document.getElementById("menu");
    if (menuSection) {
        menuSection.scrollIntoView({ behavior: "smooth" });
    }
}

const TELEGRAM_TOKEN = "8232195681:AAHze0nDocPOQBztk13K6i23V2KLDBHs-1o";
const TELEGRAM_CHAT_ID = "1874767284";
const TELEGRAM_URL = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;

// Открыть форму
function openOrderForm() {
    document.getElementById("order-form").style.display = "block";
}

// Закрыть форму
function closeOrderForm() {
    document.getElementById("order-form").style.display = "none";
}

// Отправка заказа
function sendOrderToTelegram() {
    const name = document.getElementById("order-name").value;
    const phone = document.getElementById("order-phone").value;
    const address = document.getElementById("order-address").value;

    if (!name || !phone || !address) {
        alert("Заполни все поля!");
        return;
    }

    let orderText = "🍔 *НОВЫЙ ЗАКАЗ*\n\n";
    orderText += `👤 Имя: ${name}\n`;
    orderText += `📞 Телефон: ${phone}\n`;
    orderText += `📍 Адрес: ${address}\n\n`;
    orderText += "🛒 *Состав заказа:*\n";

    cart.forEach((item, i) => {
        orderText += `${i+1}. ${item.name} — ${item.price} ₽\n`;
    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    orderText += `\n💰 *ИТОГО:* ${total} ₽`;

    fetch(TELEGRAM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: orderText,
            parse_mode: "Markdown"
        })
    }).then(() => {
        alert("Заказ отправлен! Скоро свяжемся ❤️");
        cart = [];
        saveCart();
        updateCartCount();
        closeOrderForm();
        closeCart();
    });
}

// === DRAG SCROLL ДЛЯ КАРУСЕЛЕЙ ===
function enableDragScroll() {
    document.querySelectorAll(".menu-items").forEach(row => {
        let isDown = false;
        let startX;
        let scrollLeft;

        row.addEventListener("mousedown", e => {
            isDown = true;
            row.classList.add("active");
            startX = e.pageX - row.offsetLeft;
            scrollLeft = row.scrollLeft;
        });

        row.addEventListener("mouseleave", () => {
            isDown = false;
        });

        row.addEventListener("mouseup", () => {
            isDown = false;
        });

        row.addEventListener("mousemove", e => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - row.offsetLeft;
            const walk = (x - startX) * 1.5;
            row.scrollLeft = scrollLeft - walk;
        });
    });
}

// === Авто прокрутка категорий ===
function autoScroll() {
    document.querySelectorAll(".menu-items").forEach(row => {
        let speed = 0.3; // скорость
        function scroll() {
            row.scrollLeft += speed;
            if (row.scrollLeft >= row.scrollWidth - row.clientWidth || row.scrollLeft <= 0) {
                speed = -speed;
            }
            requestAnimationFrame(scroll);
        }
        scroll();
    });
}



// ИНИЦИАЛИЗАЦИЯ
loadCart();
renderFullMenu();
init3D();
enableDragScroll();
autoScroll();