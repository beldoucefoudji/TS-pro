import { DataStore } from './models/main.js';

const loginForm = document.getElementById('login-form') as HTMLFormElement;
const messageDiv = document.getElementById('login-message') as HTMLDivElement;

loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    // The first input in your HTML didn't have an ID, we'll use the first text input
    const usernameInput = loginForm.querySelector('input[type="text"]') as HTMLInputElement;
    const passwordInput = document.getElementById('login-password') as HTMLInputElement;

    const user = DataStore.login(usernameInput.value, passwordInput.value);

    if (user) {
        // Save current session
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        
        // Redirect based on role
        if (user.role === 'Admin') {
            window.location.href = 'admin.html'; // Adjust path if needed
        } else {
            window.location.href = 'student.html';
        }
    } else {
        messageDiv.innerText = "Invalid username or password!";
        messageDiv.style.color = "red";
    }
});