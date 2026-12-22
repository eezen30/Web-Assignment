// A simple shopping cart saved in the browser (localStorage).
// The cart is a list of items: { id, name, price, image, page, qty }

const CART_KEY = "rewind-cart";

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  showCount();
}

function money(amount) {
  return "RM" + amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
}

// ---- Header: "Cart (3)" ----
function showCount() {
  const badge = document.querySelector("#cart-count");
  if (badge) badge.textContent = loadCart().reduce((sum, item) => sum + item.qty, 0);
}

// ---- Product pages: "Add to cart" buttons ----
document.querySelectorAll("[data-cart-product]").forEach((button) => {
  button.addEventListener("click", () => {
    const id = button.dataset.cartProduct;
    const cart = loadCart();
    let item = cart.find((i) => i.id === id);

    if (!item) {
      // Read the product details from the page itself
      item = {
        id: id,
        name: document.querySelector("#vinyl-title").textContent,
        price: Number(document.querySelector(".vinyl-product__price data").value),
        image: document.querySelector(".vinyl-product__cover img").getAttribute("src").replace("../", ""),
        page: location.pathname.split("/").slice(-2).join("/"), // e.g. "vinyl/bad.html" or "radio/sony-walkman.html"
        qty: 0,
      };
      cart.push(item);
    }

    item.qty += 1;
    saveCart(cart);
    document.querySelector(".vinyl-product__status").textContent =
      "Added to cart. Quantity in cart: " + item.qty + ".";
  });
});

// ---- Cart page ----
const itemsBox = document.querySelector("#cart-items");

function renderCart() {
  const cart = loadCart();
  let subtotal = 0;

  if (cart.length === 0) {
    itemsBox.innerHTML = '<p>Your cart is empty. <a href="shop.html">Browse the shop</a>.</p>';
  } else {
    itemsBox.innerHTML = cart.map((item) => {
      subtotal += item.price * item.qty;
      return `
        <div class="checkout__item">
          <a class="checkout__thumb" href="${esc(item.page)}">
            <img src="${esc(item.image)}" alt="">
            <span class="checkout__qty">${item.qty}</span>
          </a>
          <div>
            <a href="${esc(item.page)}">${esc(item.name)}</a>
            <div>
              <button type="button" data-action="minus" data-id="${esc(item.id)}" aria-label="Decrease quantity">&minus;</button>
              <button type="button" data-action="plus" data-id="${esc(item.id)}" aria-label="Increase quantity">+</button>
              <button type="button" data-action="remove" data-id="${esc(item.id)}">Remove</button>
            </div>
          </div>
          <span>${money(item.price * item.qty)}</span>
        </div>`;
    }).join("");
  }

  document.querySelector("#cart-count-text").textContent =
    cart.reduce((sum, item) => sum + item.qty, 0) + " items";
  document.querySelector("#cart-subtotal").textContent = money(subtotal);
  document.querySelector("#cart-total").textContent = money(subtotal);
}

if (itemsBox) {
  // + / - / Remove buttons
  itemsBox.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    let cart = loadCart();
    const item = cart.find((i) => i.id === button.dataset.id);
    if (!item) return;

    if (button.dataset.action === "plus") item.qty += 1;
    if (button.dataset.action === "minus") item.qty -= 1;
    if (button.dataset.action === "remove") item.qty = 0;

    cart = cart.filter((i) => i.qty > 0);
    saveCart(cart);
    renderCart();
  });

  
  // "Pay now" (demo only: no payment is taken)
  document.querySelector("#pay-button").addEventListener("click", () => {

    const status = document.querySelector("#checkout-status");

    // Prevent user from wanting to checkout when the cart is empty
    if (loadCart().length === 0) {
      status.textContent = "Your cart is empty.";
      return;
    }

    // Check if the user is logged in or not before allowing them to purchase
    if (!isLoggedIn()) {
      // display a pop up if user not log in
      document.getElementById("auth-dialog").showModal();
      return;
    }

    // Empty the cart after the simulation purchase
    saveCart([]);
    renderCart();

    status.textContent = "Thank you! Your order has been placed. (Demo: no payment was taken.)";
  });

  renderCart();
}

showCount();
