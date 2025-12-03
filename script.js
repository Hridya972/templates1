function showSignup() {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("signupBox").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("signupBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}

/* ----------------------------
   THEME TOGGLE
----------------------------- */
function toggleTheme() {
    const body = document.body;

    if (body.classList.contains("dark")) {
        body.classList.replace("dark", "light");
        localStorage.setItem("theme", "light");
    } else {
        body.classList.replace("light", "dark");
        localStorage.setItem("theme", "dark");
    }
}

/* Load saved theme */
window.onload = () => {
    const saved = localStorage.getItem("theme");
    if (saved) document.body.className = saved;
};
