
// Excecute login function when form is submitted 
document.getElementById("login_page").addEventListener("submit", async function (event) {
    // Prevent default form submission 
    event.preventDefault();

    // Retrieve the user's entered email and password 
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    // Elements used to display error messages is retrieved 
    let email_error = document.getElementById("email_error");
    let password_error = document.getElementById("password_error");

    // clear previous entered error messages before perform log in again 
    email_error.textContent = "";
    password_error.textContent = "";

    let valid = true;

    // Check the validation of email 
    if (email === "") {
        email_error.textContent = "Please enter your email.";
        valid = false;
    }

    else if (!document.getElementById("email").checkValidity()) {
        email_error.textContent = "Please enter a valid email address.";
        valid = false;
    }

    // Check the validation of password
    if (password === "") {
        password_error.textContent = "Please enter your password.";
        valid = false;
    }

    else if (password.length < 8) {
        password_error.textContent = "Password must contain at least 8 characters.";
        valid = false;
    }

    // Stop to proceed login procedure if either validation fails 
    if (valid === false) {
        return;
    }

    // Get the previous registered email from localstorge 
    let registered_email = localStorage.getItem("registered_email");

    // check whether an email has been registered or anot from previous registration 
    if (registered_email === null) {
        email_error.textContent = "No account found. Please sign up first.";
        return;
    }

    // compare entered email in login and registration
    if (email.toLowerCase() !== registered_email.toLowerCase()) {
        email_error.textContent = "Email address is not registered.";
        return;
    }

    // Retrieve the registered password hash
    let registered_password_hash = localStorage.getItem("registered_password_hash");

    // Check whether a password has been registered
    if (registered_password_hash === null) {
        password_error.textContent = "Please register your account again.";
        return;
    }

    // Hash the password entered during login
    let entered_password_hash = await hashPassword(password);

    // Compare the entered password with the registered password
    if (entered_password_hash !== registered_password_hash) {
        password_error.textContent = "Incorrect password.";
        return;
    }

    // store this successfully_logged_in in localstorage
    localStorage.setItem("successfully_logged_in", "true");

    alert("Login successful! Welcome back.");

    // Redirect user to homepage or checkout
    window.location.href = getAuthRedirect();

});

// Preserve checkout redirection when switching to registration
if (getAuthRedirect() === "cart.html") {

    const signupLink = document.querySelector('a[href="register.html"]');

    if (signupLink) {
        signupLink.href = "register.html?redirect=cart.html";
    }
}