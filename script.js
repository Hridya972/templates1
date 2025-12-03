/* ==========================
   SHOW/HIDE LOGIN & SIGNUP
========================== */
function showSignup() {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("signupBox").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("signupBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}

/* ==========================
   PASSWORD TOGGLE
========================== */
function togglePassword(el){
    const input = el.previousElementSibling;
    input.type = input.type === "password" ? "text" : "password";
}

/* ==========================
   THEME TOGGLE
========================== */
function toggleTheme() {
    const body = document.body;
    if(body.classList.contains("dark")) {
        body.classList.replace("dark","light");
        localStorage.setItem("theme","light");
    } else {
        body.classList.replace("light","dark");
        localStorage.setItem("theme","dark");
    }
}

/* LOAD SAVED THEME */
window.onload = () => {
    const saved = localStorage.getItem("theme");
    if(saved) document.body.className = saved;
}

/* ==========================
   FORM VALIDATION
========================== */
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

loginForm.addEventListener("submit", function(e){
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    if(!validateEmail(email)){
        showMessage(message,"Invalid email","error"); return;
    }
    if(password.length < 6){
        showMessage(message,"Password must be 6+ characters","error"); return;
    }

    showMessage(message,"Login successful!","success");
});

signupForm.addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("signupConfirm").value;
    const message = document.getElementById("signupMessage");

    if(name.length < 3){
        showMessage(message,"Name too short","error"); return;
    }
    if(!validateEmail(email)){
        showMessage(message,"Invalid email","error"); return;
    }
    if(password.length < 6){
        showMessage(message,"Password must be 6+ characters","error"); return;
    }
    if(password !== confirm){
        showMessage(message,"Passwords do not match","error"); return;
    }

    showMessage(message,"Signup successful!","success");
});

/* HELPER FUNCTIONS */
function validateEmail(email){
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

function showMessage(element,msg,type){
    element.textContent = msg;
    element.className = "message " + type;
    element.style.display = "block";
    setTimeout(()=>{ element.style.display="none"; }, 4000);
}
