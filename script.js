
// Show and hide password
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function() {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "◎";
    } else {
        password.type = "password";
        togglePassword.textContent = "◉";
    }

});

// Login form
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const passwordValue = password.value;

    if (email === "" || passwordValue === "") {

        message.textContent = "Please fill in all fields.";
        message.style.color = "red";

        return;
    }

    // Demo only: replace with real server authentication.
    message.textContent = "Login demo successful! Redirecting...";
    message.style.color = "green";

    setTimeout(function() {
        window.location.href = "home.html";
    }, 1000);

});
