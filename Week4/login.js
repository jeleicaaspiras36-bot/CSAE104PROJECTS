const form = document.querySelector("#login");
const message = document.querySelector("#message");

// Show a message after successful registration
if (new URLSearchParams(location.search).has("registered")) {
    message.className = "ok";
    message.textContent = "Account created. Please log in.";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = form.elements.email.value.trim().toLowerCase();
    const password = form.elements.password.value;

    const users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );

    const user = users.find((u) => u.email === email);

    // Check the email and password
    if (!user || user.password !== password) {
        message.className = "error";
        message.textContent = "Email or password is incorrect.";
        return;
    }

    // Save the logged-in user
    sessionStorage.setItem("user", JSON.stringify({
        name: user.name,
        email: user.email
    }));

    location.href = "index.html";
});
