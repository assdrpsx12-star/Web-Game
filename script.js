document.addEventListener("DOMContentLoaded", () => {
    const loginBtn = document.getElementById("loginBtn");
    const signupBtn = document.getElementById("signupBtn");
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const authContainer = document.querySelector(".auth-container");

    // تبديل بين Login و Sign Up
    loginBtn.addEventListener("click", () => {
        loginBtn.classList.add("active");
        signupBtn.classList.remove("active");
        loginForm.classList.add("active");
        signupForm.classList.remove("active");
        authContainer.style.background = "linear-gradient(135deg, #4facfe, #00f2fe)";
    });

    signupBtn.addEventListener("click", () => {
        signupBtn.classList.add("active");
        loginBtn.classList.remove("active");
        signupForm.classList.add("active");
        loginForm.classList.remove("active");
        authContainer.style.background = "linear-gradient(135deg, #43e97b, #38f9d7)";
    });

    // التحقق من صحة البيانات
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validatePassword(password) {
        return password.length >= 6;
    }

    // تسجيل الدخول
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = loginForm.querySelector('input[type="email"]').value;
        const password = loginForm.querySelector('input[type="password"]').value;
        const message = loginForm.querySelector(".message");

        if (!validateEmail(email)) {
            message.textContent = "Invalid email format!";
            message.style.color = "#ff4b5c";
        } else if (!validatePassword(password)) {
            message.textContent = "Password must be at least 6 characters!";
            message.style.color = "#ff4b5c";
        } else {
            message.textContent = "Logged in successfully!";
            message.style.color = "#000000ff";
        }
    });

    // إنشاء الحساب
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = signupForm.querySelector('input[type="email"]').value;
        const password = signupForm.querySelector('input[type="password"]').value;
        const username = signupForm.querySelector('input[type="text"]').value;
        const termsChecked = signupForm.querySelector('input[type="checkbox"]').checked;
        const message = signupForm.querySelector(".message");

        if (username.trim() === "") {
            message.textContent = "Username cannot be empty!";
            message.style.color = "#ff4b5c";
        } else if (!validateEmail(email)) {
            message.textContent = "Invalid email format!";
            message.style.color = "#ff4b5c";
        } else if (!validatePassword(password)) {
            message.textContent = "Password must be at least 6 characters!";
            message.style.color = "#ff4b5c";
        } else if (!termsChecked) {
            message.textContent = "You must agree to the Terms & Conditions!";
            message.style.color = "#ff4b5c";
        } else {
            message.textContent = "Account created successfully!";
            message.style.color = "#000000ff";
        }
    });
});
