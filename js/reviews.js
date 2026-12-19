// Get the required HTML elements
const form = document.querySelector("#review-form");
const message = document.querySelector("#review-text");
const count = document.querySelector("#character-count");
const score = document.querySelector("#score");
const list = document.querySelector("#review-list");
const statusMessage = document.querySelector("#review-status");

// Display a review in the review list
function display(review) {
    const item = document.createElement("li");
    item.textContent = review.rating + " / 5 — " + review.text;

    // Display the newest review at the top
    list.prepend(item);

    // Hide the empty message when a review is displayed
    document.querySelector("#empty-message").hidden = true;
}

// Retrieve saved reviews from local storage
function readReviews() {
    return JSON.parse(localStorage.getItem("reviews") || "[]");
}

// Load previously saved reviews when the page opens
try {
    readReviews().forEach(display);
} catch {
    statusMessage.textContent = "Saved reviews could not be loaded.";
}

// Update the displayed rating when the user selects a star
form.addEventListener("change", event => {
    if (event.target.name === "rating") score.textContent = event.target.value + " / 5";
});

// Update the character count as the user types
message.addEventListener("input", () => {
    count.textContent = Array.from(message.value).length + " characters";
    message.setCustomValidity("");
});

// Handle review form submission
form.addEventListener("submit", event => {

    // Prevent the page from reloading
    event.preventDefault();

    // Remove unnecessary spaces at the beginning and end
    const text = message.value.trim();

    // Prevent users from submitting an empty review
    if (!text) {
        message.setCustomValidity("Please write a review.");
        message.reportValidity();
        return;
    }

    // Create an object containing the rating and review text
    const review = { rating: Number(form.elements.rating.value), text };

    // Save the new review in local storage
    try {
        const reviews = readReviews();
        reviews.push(review);
        localStorage.setItem("reviews", JSON.stringify(reviews));
    } catch {
        statusMessage.textContent = "Your browser could not save this review.";
        return;
    }

    // Display the new review and reset the form
    display(review);
    form.reset();
    score.textContent = "Choose a rating";
    count.textContent = "0 characters";
    statusMessage.textContent = "Review saved.";
});
