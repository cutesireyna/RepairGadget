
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

// Password strength indicator
const bars = document.querySelectorAll(".strength-meter span");
const strengthText = document.getElementById("strengthText");

password.addEventListener("input", function() {

    let score = 0;
    const value = password.value;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    const colors = [
        "#e2e5ef",
        "#e66b55",
        "#e6ae45",
        "#79a96b",
        "#27965e"
    ];

    bars.forEach((bar, index) => {
        bar.style.background =
            index < score ? colors[score] : colors[0];
    });

    const labels = [
        "",
        "Weak password",
        "Fair password",
        "Good password",
        "Strong password"
    ];

    strengthText.textContent =
        value.length ? labels[score] : "";

});

// Sign up form validation
const signupForm = document.getElementById("signupForm");
const message = document.getElementById("message");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullName =
        document.getElementById("fullName").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const passwordValue = password.value;

    if (!fullName || !email || !passwordValue) {

        message.textContent = "Please complete all fields.";
        message.style.color = "red";
        return;

    }

    if (passwordValue.length < 8) {

        message.textContent =
            "Password must be at least 8 characters.";

        message.style.color = "red";
        return;

    }

    message.textContent =
        "Form looks good! Connect a database to register your account.";

    message.style.color = "green";

    setTimeout(function() {
        window.location.href = "home.html";
    }, 1000);

});
