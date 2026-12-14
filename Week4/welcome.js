const user = JSON.parse(
    sessionStorage.getItem("user")
);

// If already logged in, go to homepage
if (user) {
    location.replace("index.html");
}
