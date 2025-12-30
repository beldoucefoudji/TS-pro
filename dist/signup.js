import { DataStore } from './models/main.js';
const signupForm = document.getElementById('signup-form');
signupForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('reg-fullname').value;
    const username = document.getElementById('reg-username').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const success = DataStore.signUp(fullName, username, email, password);
    if (success) {
        alert("Account created successfully!");
        window.location.href = 'login.html';
    }
    else {
        alert("Registration failed: Username or Email already exists.");
    }
});
//# sourceMappingURL=signup.js.map