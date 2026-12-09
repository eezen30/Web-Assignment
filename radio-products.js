const products = [
    {
        id: "retro-portable-radio",
        name: "Retro Portable Radio",
        price: "RM 250",
        image: "images/radio1.jpg",
        alt: "Orange portable radio with a carry handle",
        description: "A portable radio with a carry handle, an extendable antenna, and a classic tuning dial.",
    },
    {
        id: "sony-walkman",
        name: "Sony Walkman",
        price: "RM 500",
        image: "images/radio2.jpg",
        alt: "Sony Walkman cassette player and headphones",
        description: "A compact Sony cassette player for listening to your favorite tapes on the go.",
    },
    {
        id: "national-panasonic-rx",
        name: "National Panasonic RX",
        price: "RM 1050",
        image: "images/radio3.jpg",
        alt: "National Panasonic boombox with two speakers",
        description: "A vintage boombox with a radio tuner, a cassette deck, and two front-facing speakers.",
    },
    {
        id: "crosley-c6",
        name: "Crosley C6 Turntable -- Walnut",
        price: "RM 960",
        image: "images/radio4.jpg",
        alt: "Walnut-finish turntable with a clear dust cover",
        description: "A walnut-finish turntable with a clear dust cover for your record setup.",
    },
    {
        id: "marshall-stanmore",
        name: "Marshall Stanmore Bluetooth Speaker",
        price: "RM 710",
        image: "images/radio5.jpg",
        alt: "Marshall speaker with a woven grille",
        description: "A Bluetooth speaker styled after a classic Marshall amplifier.",
    },
    {
        id: "turntable-with-cabinet",
        name: "Turntable with Wooden Vinyl Storage Cabinet",
        price: "RM 3320",
        image: "images/radio6.jpg",
        alt: "Turntable on a wooden cabinet filled with records",
        description: "A turntable paired with a wooden cabinet that keeps your records within reach.",
    },
    {
        id: "wooden-tabletop-radio",
        name: "Vintage Wooden Tabletop Radio",
        price: "RM 930",
        image: "images/radio7.jpg",
        alt: "Vintage radio in a wooden cabinet",
        description: "A vintage tabletop radio in a wooden cabinet for a shelf or side table.",
    },
];

function renderProductGrid(grid) {
    const template = grid.querySelector("#radio-card-template");

    for (const product of products) {
        const card = template.content.cloneNode(true);
        const image = card.querySelector(".record-card__photo");
        const link = card.querySelector(".record-card__link");

        image.src = product.image;
        image.alt = product.alt;
        link.href = `product.html?id=${encodeURIComponent(product.id)}`;
        card.querySelector(".record-card__title").textContent = product.name;
        card.querySelector(".record-card__price").textContent = product.price;
        grid.append(card);
    }
}

function initProductPage(page) {
    const productId = new URLSearchParams(window.location.search).get("id");
    const product = products.find(({ id }) => id === productId);

    if (!product) {
        document.title = "Product not found | Rewind Vault";
        page.querySelector(".product-not-found").hidden = false;
        return;
    }

    const layout = page.querySelector(".vinyl-product__layout");
    const image = layout.querySelector(".vinyl-product__cover img");
    const price = layout.querySelector(".vinyl-product__price data");
    document.title = `${product.name} | Rewind Vault`;
    image.src = product.image;
    image.alt = product.alt;
    layout.querySelector("#product-title").textContent = product.name;
    price.textContent = product.price;
    price.value = product.price.replace(/^RM\s*/, "");
    layout.querySelector("#product-description").textContent = product.description;
    initPurchaseControls(layout, product.id);
    layout.hidden = false;
}

function initPurchaseControls(layout, productId) {
    const decreaseQuantity = layout.querySelector(".quantity-minus");
    const increaseQuantity = layout.querySelector(".quantity-plus");
    const quantityValue = layout.querySelector(".quantity-value");
    const addToCart = layout.querySelector(".vinyl-product__add");
    const cartStatus = layout.querySelector(".vinyl-product__status");
    const cartKey = "rewind-vault-cart";
    let selectedQuantity = 1;
    let cart = {};
    let usePersistentCart = true;

    function setQuantity(quantity) {
        selectedQuantity = Math.max(1, quantity);
        quantityValue.value = String(selectedQuantity);
        decreaseQuantity.disabled = selectedQuantity === 1;
    }

    decreaseQuantity.addEventListener("click", () => setQuantity(selectedQuantity - 1));
    increaseQuantity.addEventListener("click", () => setQuantity(selectedQuantity + 1));

    addToCart.addEventListener("click", () => {
        if (usePersistentCart) {
            try {
                cart = JSON.parse(localStorage.getItem(cartKey)) ?? {};
            } catch {
                usePersistentCart = false;
            }
        }

        const quantityInCart = (Number(cart[productId]) || 0) + selectedQuantity;
        cart = { ...cart, [productId]: quantityInCart };

        if (usePersistentCart) {
            try {
                localStorage.setItem(cartKey, JSON.stringify(cart));
            } catch {
                usePersistentCart = false;
            }
        }

        cartStatus.textContent = `Added to cart. Quantity in cart: ${quantityInCart}.`;
    });
}

const grid = document.querySelector("#radio-grid");
if (grid) renderProductGrid(grid);

const productPage = document.querySelector("#product-page");
if (productPage) initProductPage(productPage);
