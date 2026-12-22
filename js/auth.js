/* ===== Shared authentication functions ===== */

// Convert the demo password into a hash
async function hashPassword(password) {

    const encoded = new TextEncoder().encode(password);

    const hashBuffer = await crypto.subtle.digest(
        "SHA-256", encoded
    );

    const hashArray = Array.from(
        new Uint8Array(hashBuffer)
    );

    return hashArray.map(function (byte) {
        return byte.toString(16).padStart(2, "0");
    }).join("");
}

// Check whether the customer is logged in
function isLoggedIn() {
    return localStorage.getItem(
        "successfully_logged_in"
    ) === "true";
}

// Determine where to redirect after authentication
function getAuthRedirect() {

    const parameters = new URLSearchParams(
        window.location.search
    );

    if (parameters.get("redirect") === "cart.html") {
        return "cart.html";
    }

    return "index.html";
}

/* ===== Personalised greeting and logout ===== */

function updateAuthHeader() {

    const authLink = document.querySelector(
        '.site-header__actions a[href$="login.html"]'
    );

    if (!authLink) {
        return;
    }

    if (isLoggedIn()) {

        const username = localStorage.getItem(
            "registered_username"
        ) || "Customer";

        // Create personalised greeting
        const greeting = document.createElement("span");
        greeting.className = "auth-greeting";
        greeting.textContent = "Hi, " + username + "!";

        // Create logout button
        const logoutButton = document.createElement("button");
        logoutButton.type = "button";
        logoutButton.className = "auth-logout";
        logoutButton.textContent = "Logout";

        // Logout when the button is clicked
        logoutButton.addEventListener("click", function () {

            localStorage.setItem(
                "successfully_logged_in", "false"
            );

            window.location.reload();
        });

        // Replace the original Sign in link
        // Create an account container
        const accountContainer = document.createElement("div");
        accountContainer.className = "auth-account";

        // Create a user icon
        const userIcon = document.createElement("span");
        userIcon.className = "auth-user-icon";
        userIcon.setAttribute("aria-hidden", "true");

        // Group the account elements together
        accountContainer.appendChild(userIcon);
        accountContainer.appendChild(greeting);
        accountContainer.appendChild(logoutButton);

        // Replace the original Sign in link
        authLink.replaceWith(accountContainer);
    }
}

document.addEventListener("DOMContentLoaded", updateAuthHeader);