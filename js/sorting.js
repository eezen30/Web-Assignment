/* ===== Collection sorting ===== */
const sortSelect = document.getElementById("product-sort");
const productGrid = document.querySelector(".record-grid, .gear-grid");
const productCount = document.getElementById("product-count");

const productCards = Array.from(
  productGrid.querySelectorAll(".record-card")
);

/* Display total number of products */
productCount.textContent =
  productCards.length + " matching products";

/* Get product price */
function getProductPrice(card) {
  const price = card.querySelector(".record-card__price");

  return Number(price.textContent.replace(/[^0-9.]/g, ""));
}

/* Get product name */
function getProductName(card) {
  const title = card.querySelector(".record-card__title");

  return title.textContent.trim().toLowerCase();
}

/* Sort products when an option is selected */
sortSelect.addEventListener("change", function() {
  const sortValue = sortSelect.value;

  productCards.sort(function(a, b) {

    if (sortValue === "high") {
      return getProductPrice(b) - getProductPrice(a);
    }

    if (sortValue === "low") {
      return getProductPrice(a) - getProductPrice(b);
    }

    if (sortValue === "az") {
      return getProductName(a).localeCompare(getProductName(b));
    }

    if (sortValue === "za") {
      return getProductName(b).localeCompare(getProductName(a));
    }

    return 0;
  });

  /* Rearrange products inside the grid */
  productCards.forEach(function(card) {
    productGrid.appendChild(card);
  });
});