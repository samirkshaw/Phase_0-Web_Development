const form = document.querySelector("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const errorMsg = document.getElementById("error-msg");

errorMsg.style.color = "red";

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (nameInput.value.trim() === "") {
        errorMsg.textContent = "Name is required.";
        return;
    }

    if (emailInput.value.trim() === "") {
        errorMsg.textContent = "Email is required.";
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value.trim())) {
        errorMsg.textContent = "Please enter a valid email.";
        return;
    }

    if (messageInput.value.trim() === "") {
        errorMsg.textContent = "Message is required.";
        return;
    }

    errorMsg.textContent = "";
    console.log("Form submitted");
});