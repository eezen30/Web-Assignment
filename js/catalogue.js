/* ===== Global product search ===== */
(function() {

  const header = document.querySelector(".site-header__actions");
  const currentPage = window.location.pathname.split("/").pop();
  const isShopPage = currentPage === "shop.html";

  /* Do not display search on authentication pages */
  if (!header || currentPage === "login.html" ||
      currentPage === "register.html") {
    return;
  }

  /* ===== Automatically create search bar ===== */
  if (!document.querySelector(".catalogue-search")) {

    const searchBar = document.createElement("div");
    searchBar.className = "catalogue-search";

    searchBar.innerHTML = `
      <input class="catalogue-search__input"
        id="product-search" type="search"
        placeholder="What are you looking for?"
        aria-label="Search products"
        aria-controls="search-dropdown">

      <span class="catalogue-search__icon"
        aria-hidden="true"></span>

      <div class="catalogue-search__dropdown"
        id="search-dropdown" hidden>

        <div class="catalogue-search__trending">
          <h2 class="catalogue-search__title">Trending Searches</h2>

          <button class="catalogue-search__button"
            type="button">Taylor Swift</button>

          <button class="catalogue-search__button"
            type="button">Michael Jackson</button>

          <button class="catalogue-search__button"
            type="button">Jay Chou</button>

          <button class="catalogue-search__button"
            type="button">Sony Walkman</button>
        </div>

        <div class="catalogue-search__categories">
          <h2 class="catalogue-search__title">Categories</h2>

          <button class="catalogue-search__button"
            type="button" data-category="western-heading">
            Western Vinyl
          </button>

          <button class="catalogue-search__button"
            type="button" data-category="chinese-heading">
            Chinese Vinyl
          </button>

          <button class="catalogue-search__button"
            type="button" data-category="players-heading">
            Turntables &amp; Players
          </button>

          <button class="catalogue-search__button"
            type="button" data-category="radios-heading">
            Radios &amp; Speakers
          </button>
        </div>
      </div>
    `;

    header.before(searchBar);
  }

  const searchContainer = document.querySelector(".catalogue-search");
  const searchInput = document.getElementById("product-search");
  const searchDropdown = document.getElementById("search-dropdown");
  const searchStatus = document.getElementById("search-status");

  const shelves = document.querySelectorAll(".shelf");

  const trendingButtons = document.querySelectorAll(
    ".catalogue-search__trending button"
  );

  const categoryButtons = document.querySelectorAll(
    ".catalogue-search__categories button"
  );

  /* ===== Search dropdown ===== */
  function openSearchDropdown() {
    searchDropdown.hidden = false;
  }

  function closeSearchDropdown() {
    searchDropdown.hidden = true;
  }

  searchInput.addEventListener("click", openSearchDropdown);
  searchInput.addEventListener("focus", openSearchDropdown);

  document.addEventListener("click", function(event) {
    if (!searchContainer.contains(event.target)) {
      closeSearchDropdown();
    }
  });

  document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
      closeSearchDropdown();
    }
  });

  /* ===== Filter products ===== */
  function filterProducts(keyword = "", category = "") {

    if (!isShopPage || !searchStatus) {
      return;
    }

    keyword = keyword.trim().toLowerCase();

    let totalMatches = 0;

    shelves.forEach(function(shelf) {

      const cards = shelf.querySelectorAll(".record-card");
      const shelfCategory = shelf.getAttribute("aria-labelledby");

      let shelfMatches = 0;

      cards.forEach(function(card) {

        const title = card.querySelector(".record-card__title");
        const productName = title.textContent.toLowerCase();

        const matchesKeyword = productName.includes(keyword);

        const matchesCategory =
          category === "" || shelfCategory === category;

        const isMatch = matchesKeyword && matchesCategory;

        card.hidden = !isMatch;

        if (isMatch) {
          shelfMatches++;
          totalMatches++;
        }
      });

      shelf.hidden = shelfMatches === 0;
    });

    searchStatus.hidden = keyword === "" && category === "";

    if (totalMatches === 0) {
      searchStatus.textContent = "No matching products found.";
    } else {
      searchStatus.textContent =
        totalMatches + " product(s) found.";
    }
  }

  /* ===== Global search navigation ===== */
  function performSearch(keyword = "", category = "") {

    if (isShopPage) {
      filterProducts(keyword, category);
    } else {

      const shopLink = document.querySelector(
        '.site-nav a[href$="shop.html"]'
      );

      if (!shopLink) {
        return;
      }

      const shopURL = new URL(shopLink.href);

      if (keyword.trim() !== "") {
        shopURL.searchParams.set("search", keyword.trim());
      }

      if (category !== "") {
        shopURL.searchParams.set("category", category);
      }

      window.location.href = shopURL.href;
    }

    closeSearchDropdown();
  }

  /* ===== Keyword search ===== */
  searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      performSearch(searchInput.value);
    }
  });

  /* Reset search */
  searchInput.addEventListener("input", function() {
    if (searchInput.value.trim() === "" && isShopPage) {
      filterProducts();
    }
  });

  /* ===== Trending searches ===== */
  trendingButtons.forEach(function(button) {
    button.addEventListener("click", function() {

      searchInput.value = button.textContent.trim();

      performSearch(searchInput.value);
    });
  });

  /* ===== Category filtering ===== */
  categoryButtons.forEach(function(button) {
    button.addEventListener("click", function() {

      searchInput.value = button.textContent.trim();

      performSearch("", button.dataset.category);
    });
  });

  /* ===== Receive searches from other pages ===== */
  if (isShopPage) {

    const parameters = new URLSearchParams(
      window.location.search
    );

    const keyword = parameters.get("search") || "";
    const category = parameters.get("category") || "";

    if (keyword !== "" || category !== "") {

      searchInput.value = keyword;

      if (category !== "") {
        categoryButtons.forEach(function(button) {
          if (button.dataset.category === category) {
            searchInput.value = button.textContent.trim();
          }
        });
      }

      filterProducts(keyword, category);
    }
  }

})();