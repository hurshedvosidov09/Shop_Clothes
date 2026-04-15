const productContainer = document.getElementById("product-container");
const saleContainer = document.getElementById("sale-container");
const cartItems = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total-price");
const cartCount = document.getElementById("cart-count");

const cart = {};

const products = [
    { name: "Nike Windrunner Jacket", price: 950, img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop", cat: "Мужская" },
    { name: "Oversize Black Hoodie", price: 350, img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop", cat: "Мужская" },
    { name: "Summer Silk Dress", price: 1200, img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1000&auto=format&fit=crop", cat: "Женская" },
    { name: "Nike Air Max 270", price: 1150, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop", cat: "Обувь" },
    { name: "Leather Luxury Bag", price: 1800, img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop", cat: "Аксессуары" },
    { name: "Classic White Sneakers", price: 450, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop", cat: "Обувь" },
    { name: "Denim Jacket Urban", price: 550, img: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?q=80&w=1000&auto=format&fit=crop", cat: "Мужская" },
    { name: "Red Evening Gown", price: 2500, img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop", cat: "Женская" }
];

function getIcon(cat) {
    const icons = { "Мужская": "👕", "Женская": "👗", "Обувь": "👟", "Аксессуары": "👜" };
    return icons[cat] || "🏷️";
}

function render(filterCat = "Все") {
    productContainer.innerHTML = "";
    saleContainer.innerHTML = "";

    const filtered = products.filter(p => filterCat === "Все" || p.cat === filterCat);

    filtered.forEach((p, index) => {
        const card = document.createElement("div");
        card.className = "card fade-in";
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <div class="category-tag">${getIcon(p.cat)} ${p.cat}</div>
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <div class="price-tag">${p.price} TJS</div>
            <button class="add-btn" onclick="addToCart('${p.name}')">В корзину</button>
        `;

        productContainer.appendChild(card);
        if (p.price > 1000) {
            saleContainer.appendChild(card.cloneNode(true)).querySelector('.add-btn').onclick = () => addToCart(p.name);
        }
    });
}

window.addToCart = (name) => {
    const p = products.find(x => x.name === name);
    if (!cart[name]) cart[name] = { price: p.price, qty: 0 };
    cart[name].qty++;
    updateCart();
};

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;
    for (const id in cart) {
        const li = document.createElement("li");
        li.innerHTML = `${id} x${cart[id].qty} — ${cart[id].price * cart[id].qty} TJS`;
        cartItems.appendChild(li);
        total += cart[id].price * cart[id].qty;
        count += cart[id].qty;
    }
    totalPriceEl.textContent = total;
    cartCount.textContent = count;
}

// Модалки
const modalControls = { "order-btn": "order-modal", "register-btn": "register-modal", "cart-icon": "cart-modal" };
Object.keys(modalControls).forEach(id => {
    document.getElementById(id).onclick = () => document.getElementById(modalControls[id]).style.display = "block";
});

document.querySelectorAll('.close').forEach(c => c.onclick = () => c.closest('.modal').style.display = "none");

// Окна
document.querySelectorAll('[data-win]').forEach(b => {
    b.onclick = () => {
        document.querySelectorAll('.window').forEach(w => w.classList.remove('active'));
        document.getElementById(b.dataset.win).classList.add('active');
    };
});

render();