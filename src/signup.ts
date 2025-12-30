import { DataStore } from './models/main.js';

const signupForm = document.getElementById('signup-form') as HTMLFormElement;

signupForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get all 4 required fields
    const fullName = (document.getElementById('reg-fullname') as HTMLInputElement).value;
    const username = (document.getElementById('reg-username') as HTMLInputElement).value;
    const email = (document.getElementById('reg-email') as HTMLInputElement).value;
    const password = (document.getElementById('reg-password') as HTMLInputElement).value;

    const success = DataStore.signUp(fullName, username, email, password);

    if (success) {
        alert("Account created successfully!");
        window.location.href = 'login.html';
    } else {
        alert("Registration failed: Username or Email already exists.");
    }
});