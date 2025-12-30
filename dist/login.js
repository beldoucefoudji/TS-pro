import { DataStore } from './models/main.js';
const loginForm = document.getElementById('login-form');
const messageDiv = document.getElementById('login-message');
loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const usernameInput = loginForm.querySelector('input[type="text"]');
    const passwordInput = document.getElementById('login-password');
    const user = DataStore.login(usernameInput.value, passwordInput.value);
    if (user) {
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        if (user.role === 'Admin') {
            window.location.href = 'admin.html';
        }
        else {
            window.location.href = 'student.html';
        }
    }
    else {
        messageDiv.innerText = "Invalid username or password!";
        messageDiv.style.color = "red";
    }
});
//# sourceMappingURL=login.js.map