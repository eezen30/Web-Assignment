// Select all toggle buttons and apply same function to each button
document.querySelectorAll(".toggle_password").forEach(function(button) {

    // When button is clicked, function is executed
    button.addEventListener("click", function() {

        // Retrieve the id 
        let target = button.getAttribute("data-target");
        let password_input = document.getElementById(target);

        // Check is the password currently hidden or not
        if (password_input.type === "password") {

            // Make password visible
            password_input.type = "text";
            // Change button text to "Hide"
            button.textContent = "Hide";
            button.setAttribute("aria-label", "Hide " + target.replaceAll("_", " "));

        }

        else {
            // Hide password if currently is visible
            password_input.type = "password";
            button.textContent = "Show";
            button.setAttribute("aria-label", "Show " + target.replaceAll("_", " "));

        }

    });

});