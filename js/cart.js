const vinylCartKey = "rewind-vault-cart";
const vinylCartCount = document.querySelector("#cart-count");
const recordAddButton = document.querySelector("[data-cart-product]");
const recordCartStatus = document.querySelector(".vinyl-product__status");

function readVinylCart() {
  const cart = JSON.parse(localStorage.getItem(vinylCartKey));
  return cart && typeof cart === "object" && !Array.isArray(cart) ? cart : {};
}

function updateVinylCartCount(cart) {
  const count = Object.values(cart).reduce((total, value) => {
    return Number.isSafeInteger(value) && value > 0 ? total + value : total;
  }, 0);
  vinylCartCount.textContent = String(count);
}

window.addEventListener("pageshow", () => {
  try {
    updateVinylCartCount(readVinylCart());
  } catch {
    updateVinylCartCount({});
  }
});

if (recordAddButton) {
  recordAddButton.addEventListener("click", () => {
    try {
      const cart = readVinylCart();
      const id = recordAddButton.dataset.cartProduct;
      const currentQuantity = cart[id];
      const quantity = Number.isSafeInteger(currentQuantity) && currentQuantity > 0 ? currentQuantity + 1 : 1;

      cart[id] = quantity;
      localStorage.setItem(vinylCartKey, JSON.stringify(cart));
      updateVinylCartCount(cart);
      recordCartStatus.textContent = `Added to cart. Quantity in cart: ${quantity}.`;
    } catch {
      recordCartStatus.textContent = "Could not save this record to your cart.";
    }
  });
}
