const content = document.getElementById("content");
// Load Pages Dynamically
async function loadPage(page) {
    const response = await fetch(`pages/${page}.html`);
    const data = await response.text();
    content.innerHTML = data;
    // Initialize register page functions
    if(page === "register") {
        registerFunctions();
    }
}
// Client-side Routing
window.addEventListener("hashchange", () => {
    const page =
        location.hash.replace("#", "") || "home";
    loadPage(page);
});
// Default Page
loadPage("home");
// Register Page Functions
function registerFunctions() {
    const password =document.getElementById("password");
    const strengthMessage =document.getElementById("strengthMessage");
    const bio =document.getElementById("bio");
    const charCount =document.getElementById("charCount");
    const form =document.getElementById("registerForm");
    const welcomeMessage =document.getElementById("welcomeMessage");
    // Password Strength Checker
    password.addEventListener("input", () => {
        let value = password.value;
        if(value.length < 6) {
            strengthMessage.innerHTML =
                "Weak Password";
            strengthMessage.style.color = "yellow";
        }
        else if(
            value.match(/[A-Z]/) &&
            value.match(/[0-9]/) &&
            value.length >= 8
        ) {
            strengthMessage.innerHTML =
                "Strong Password";
            strengthMessage.style.color = "lightgreen";
        }
        else {
            strengthMessage.innerHTML =
                "Medium Password";
            strengthMessage.style.color = "orange";
        }
    });
    // Character Counter
    bio.addEventListener("input", () => {
        charCount.innerHTML =
            `Characters: ${bio.value.length}`;
    });
    // Form Submit
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const username =
            document.getElementById("username").value;
        welcomeMessage.innerHTML =
            `<div class="alert alert-success">
                Welcome ${username}!
                Registration Successful
            </div>`;
    });
}