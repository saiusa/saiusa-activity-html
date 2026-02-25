const form = document.querySelector("form");
const nameInput = document.getElementById("fname");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name === "") {
        alert("Please enter your name.");
        nameInput.focus();
        return;
    }

    if (email === "") {
        alert("Please enter your email.");
        emailInput.focus();
        return;
    }

    if (!isValidEmail(email)) {
        alert("Please enter a valid email address.");
        emailInput.focus();
        return;
    }

    if (message === "") {
        alert("Please enter a message.");
        messageInput.focus();
        return;
    }

    alert("Thank you, " + name + "! Your message has been sent.");
    form.reset();
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
