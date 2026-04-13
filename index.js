// Show Password
function togglePassword() {
    const password = document.getElementById("password");
    password.type = password.type === "password" ? "text" : "password";
}

// Login Validation
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let valid = true;

    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";

    if (email === "") {
        document.getElementById("emailError").innerText = "Email required";
        valid = false;
    }

    if (password === "") {
        document.getElementById("passwordError").innerText = "Password required";
        valid = false;
    }

    if (valid) {
        alert("Login Successful ✅");
    }
});

function toggleMenu() {
    const menu = document.getElementById("logoutMenu");
    menu.classList.toggle("show");
}

function logout() {
    alert("Logged out successfully ✅");
    window.location.href = "SignIn.html";
}