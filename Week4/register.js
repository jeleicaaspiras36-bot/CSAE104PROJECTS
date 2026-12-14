const form = document.querySelector("#register");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);

    const name = data.get("name").trim();
    const email = data.get("email").trim().toLowerCase();
    const password = data.get("password");
    const confirm = data.get("confirm");

    if (!name || !email || !password || !confirm) {
        message.textContent = "Please complete all fields.";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must be at least 8 characters.";
        return;
    }

    if (password !== confirm) {
        message.textContent = "Passwords do not match.";
        return;
    }

    const users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );

    if (users.some((user) => user.email === email)) {
        message.textContent = "Email is already registered.";
        return;
    }

    users.push({
        name,
        email,
        password
    });

    localStorage.setItem("users", JSON.stringify(users));

    message.className = "ok";
    message.textContent = "Registration successful! Redirecting to login...";

    form.reset();

    setTimeout(() => {
        location.href = "login.html?registered";
    }, 1500);
});
