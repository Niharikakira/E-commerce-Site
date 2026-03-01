const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 49.99,
    description: "Comfortable over-ear headphones with clear sound.",
    image: "https://static.vecteezy.com/system/resources/thumbnails/039/100/248/small/white-wireless-bluetooth-headphones-on-black-background-the-highlight-of-wireless-bluetooth-headphones-is-no-connector-there-is-no-connecting-cable-between-the-left-and-right-headphones-photo.jpg",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 79.99,
    description: "Track your steps, heart rate, and notifications.",
    image: "https://static.vecteezy.com/system/resources/thumbnails/032/427/657/small/digital-smart-watch-on-abstract-background-generative-ai-photo.jpg",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 39.99,
    description: "Portable speaker with deep bass and long battery life.",
    image: "https://www.shutterstock.com/image-photo/bluetooth-speaker-isolated-on-white-260nw-396400093.jpg",
  },
  {
    id: 4,
    name: "Laptop Stand",
    price: 24.99,
    description: "Adjustable stand for better posture and cooling.",
    image: "https://img.freepik.com/premium-photo/laptop-computer-metal-stand-white-clear-surface-png-transparent-background_94628-45833.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    id: 5,
    name: "USB-C Hub",
    price: 29.99,
    description: "Expand your ports with HDMI, USB, and more.",
    image: "https://t4.ftcdn.net/jpg/15/56/50/07/360_F_1556500767_ZjA2FIKx5BcICPQsEZwJP6A1GZYhXuXW.jpg",
  },
  {
    id: 6,
    name: "Gaming Mouse",
    price: 34.99,
    description: "Ergonomic mouse with customizable buttons.",
    image: "https://cdn.mos.cms.futurecdn.net/UwSZHW7oH2sRpJ5YbBPLxV.jpg",
  },
];

let cart = {};

function loadCartFromStorage() {
  const storedCart = localStorage.getItem("simpleShopCart");
  if (storedCart) {
    try {
      cart = JSON.parse(storedCart);
    } catch (e) {
      cart = {};
    }
  }
}

function saveCartToStorage() {
  localStorage.setItem("simpleShopCart", JSON.stringify(cart));
}

function renderProducts() {
  const list = document.getElementById("product-list");
  list.innerHTML = "";

  products.forEach((product) => {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-md-4";

    col.innerHTML = `
      <div class="card h-100 product-card shadow-sm">
        <img src="${product.image}" class="card-img-top" alt="${product.name}" />
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text small text-muted">${product.description}</p>
          <div class="mt-auto d-flex justify-content-between align-items-center">
            <span class="product-price">$${product.price.toFixed(2)}</span>
            <button class="btn btn-primary btn-sm" data-id="${product.id}">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;

    list.appendChild(col);
  });

  list.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-id]");
    if (!button) return;
    const id = Number(button.getAttribute("data-id"));
    addToCart(id);
  });
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  if (!cart[productId]) {
    cart[productId] = {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
    };
  } else {
    cart[productId].quantity += 1;
  }

  saveCartToStorage();
  renderCart();
}

function updateQuantity(productId, newQuantity) {
  if (newQuantity <= 0) {
    delete cart[productId];
  } else {
    if (cart[productId]) {
      cart[productId].quantity = newQuantity;
    }
  }
  saveCartToStorage();
  renderCart();
}

function clearCart() {
  cart = {};
  saveCartToStorage();
  renderCart();
}

function renderCart() {
  const cartItemsBody = document.getElementById("cart-items");
  const cartTotalElement = document.getElementById("cart-total");
  const cartCountElement = document.getElementById("cart-count");

  const items = Object.values(cart);

  if (items.length === 0) {
    cartItemsBody.innerHTML = `
      <tr class="cart-empty-row">
        <td colspan="3">Your cart is empty.</td>
      </tr>
    `;
    cartTotalElement.textContent = "$0.00";
    cartCountElement.textContent = "0";
    return;
  }

  let totalPrice = 0;
  let totalCount = 0;

  cartItemsBody.innerHTML = "";

  items.forEach((item) => {
    const row = document.createElement("tr");

    const itemTotal = item.price * item.quantity;
    totalPrice += itemTotal;
    totalCount += item.quantity;

    row.innerHTML = `
      <td>${item.name}</td>
      <td class="text-center">
        <div class="btn-group btn-group-sm" role="group">
          <button class="btn btn-outline-secondary" data-action="decrease" data-id="${item.id}">-</button>
          <span class="px-2">${item.quantity}</span>
          <button class="btn btn-outline-secondary" data-action="increase" data-id="${item.id}">+</button>
        </div>
      </td>
      <td class="text-end">$${itemTotal.toFixed(2)}</td>
    `;

    cartItemsBody.appendChild(row);
  });

  cartTotalElement.textContent = `$${totalPrice.toFixed(2)}`;
  cartCountElement.textContent = String(totalCount);

  cartItemsBody.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const action = button.getAttribute("data-action");
    const id = Number(button.getAttribute("data-id"));

    if (!cart[id]) return;

    if (action === "increase") {
      updateQuantity(id, cart[id].quantity + 1);
    } else if (action === "decrease") {
      updateQuantity(id, cart[id].quantity - 1);
    }
  });
}

function setupClearCartButton() {
  const clearButton = document.getElementById("clear-cart");
  clearButton.addEventListener("click", clearCart);
}

function setCurrentYear() {
  const yearSpan = document.getElementById("year");
  yearSpan.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  loadCartFromStorage();
  renderProducts();
  renderCart();
  setupClearCartButton();
  setCurrentYear();
});

