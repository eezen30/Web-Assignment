
// Step 1 personal information validation 
document.getElementById("next1").addEventListener("click", function() {

    // Clear previous error messages before validation
    document.getElementById("username_error").textContent = "";
    document.getElementById("full_name_error").textContent = "";
    document.getElementById("phone_number_error").textContent = "";

    // assume all user inputs are valid before checking 
    let valid = true;

    // Username Validation
    if (document.getElementById("username").value.trim() === "") {
        document.getElementById("username_error").textContent = "Username is empty!";
        valid = false;
    }

    // Full Name Validation
    if (document.getElementById("full_name").value.trim() === "") {
        document.getElementById("full_name_error").textContent = "Full name is empty!";
        valid = false;
    }

    // Phone Number Validation
    if (document.getElementById("phone_number").value.trim() === "") {
        document.getElementById("phone_number_error").textContent = "Phone number is empty!";
        valid = false;
    }

    // Ensure phone number has a length of 10-11 digits only
    else if (document.getElementById("phone_number").value.trim().length < 10 ||
             document.getElementById("phone_number").value.trim().length > 11 ||
             !/^[0-9]+$/.test(document.getElementById("phone_number").value.trim())) {

        document.getElementById("phone_number_error").textContent = "Phone number must contain 10-11 digits!";
        valid = false;
    }

    // Stop if any input by user is invalid
    if (valid === false) {
        return;
    }

    // Proceed to step 2, hide step 1 and display step 2
    document.getElementById("step1").style.display = "none";
    document.getElementById("step2").style.display = "block";

    // Update the progress indicator to Step 2
    document.getElementById("progress_1").classList.remove("activate");
    document.getElementById("progress_2").classList.add("activate");

});



// Back to step 1
document.getElementById("back2").addEventListener("click", function() {

    //Back to step 1, hide step 2 and step 1 display
    document.getElementById("step1").style.display = "block";
    document.getElementById("step2").style.display = "none";

    // Update the progress indicator back to Step 1
    document.getElementById("progress_1").classList.add("activate");
    document.getElementById("progress_2").classList.remove("activate");

});



// Step 2 - Account Information Validation
document.getElementById("next2").addEventListener("click", function() {

    document.getElementById("email_error").textContent = "";
    document.getElementById("password_error").textContent = "";
    document.getElementById("confirm_password_error").textContent = "";

    let valid = true;

    // Email Validation
    if (document.getElementById("email").value.trim() === "") {
        document.getElementById("email_error").textContent = "Email is empty!";
        valid = false;
    }

    else if (!document.getElementById("email").checkValidity()) {
        document.getElementById("email_error").textContent = "Email is invalid!";
        valid = false;
    }

    // Password Validation
    if (document.getElementById("password").value === "") {
        document.getElementById("password_error").textContent = "Password is empty!";
        valid = false;
    }

    else if (document.getElementById("password").value.length < 8) {
        document.getElementById("password_error").textContent = "Password must be at least 8 characters long!";
        valid = false;
    }

    // Confirm Password Validation
    if (document.getElementById("confirm_password").value === "") {
        document.getElementById("confirm_password_error").textContent = "Please confirm your password!";
        valid = false;
    }

    else if (document.getElementById("confirm_password").value !== document.getElementById("password").value) {
        document.getElementById("confirm_password_error").textContent = "Passwords do not match!";
        valid = false;
    }

    // Stop if any input is invalid
    if (valid === false) {
        return;
    }

    // Display Confirmation Summary entered in previous registration stages
    document.getElementById("final_username").textContent = document.getElementById("username").value;
    document.getElementById("final_full_name").textContent = document.getElementById("full_name").value;
    document.getElementById("final_phone_number").textContent = document.getElementById("phone_number").value;
    document.getElementById("final_email").textContent = document.getElementById("email").value;

    // Proceed to Step 3, hide step 2, display step 3
    document.getElementById("step2").style.display = "none";
    document.getElementById("step3").style.display = "block";

    // Update the progress indicator to step 3
    document.getElementById("progress_2").classList.remove("activate");
    document.getElementById("progress_3").classList.add("activate");

});



// Back to Step 2
document.getElementById("back3").addEventListener("click", function() {

    // hide step 3, and display step 2
    document.getElementById("step2").style.display = "block";
    document.getElementById("step3").style.display = "none";

    // went back to previous stage of the progress indicator
    document.getElementById("progress_3").classList.remove("activate");
    document.getElementById("progress_2").classList.add("activate");

});



//Final registration submission
document.getElementById("registration_page").addEventListener("submit", async function(event) {

    event.preventDefault();

    // Prevent registration before reaching Step 3
    if (document.getElementById("step3").style.display !== "block") {
        return;
    }

    // Check terms and conditions
    if (document.getElementById("agree").checked === false) {
        alert("Please agree to the terms and conditions.");
        return;
    }

    // Retrieve and hash the registered password
    let password = document.getElementById("password").value;
    let hashed_password = await hashPassword(password);

    // Store registered account information in local storage
    localStorage.setItem("registered_username", document.getElementById("username").value.trim());
    localStorage.setItem("registered_email", document.getElementById("email").value.trim());
    localStorage.setItem("registered_password_hash", hashed_password);
    localStorage.setItem("successfully_logged_in", "true");

    alert("Account is created successfully");

    // Redirect to homepage or checkout
    window.location.href = getAuthRedirect();

});

// Preserve checkout redirection when switching to login
if (getAuthRedirect() === "cart.html") {

    const loginLink = document.querySelector('a[href="login.html"]');

    if (loginLink) {
        loginLink.href = "login.html?redirect=cart.html";
    }
}