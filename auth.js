// Simpan user di localStorage
function registerUser(username, password) {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    
    // cek duplikat
    if (users.find(u => u.username === username)) {
        alert("Username sudah dipakai!");
        return false;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registrasi berhasil! Silakan login.");
    return true;
}

// Login user
function loginUser(username, password) {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find(u => u.username === username && u.password === password);

    if (user) {
        localStorage.setItem("loggedInUser", username);
        window.location.href = "index.html"; // redirect ke game
    } else {
        alert("Username atau password salah!");
    }
}

// Logout
function logoutUser() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}

// Form handler
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    if (loginForm) {
        loginForm.addEventListener("submit", e => {
            e.preventDefault();
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;
            loginUser(username, password);
        });
    }

    if (registerForm) {
        registerForm.addEventListener("submit", e => {
            e.preventDefault();
            const username = document.getElementById("newUsername").value;
            const password = document.getElementById("newPassword").value;
            registerUser(username, password);
        });
    }
});
