export function initTheme() {
    const themeBtn = document.getElementById('theme-toggle') as HTMLButtonElement;
    const body = document.body;

    // 1. IMMEDIATE CHECK (Runs on every page load)
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        if (themeBtn) themeBtn.textContent = '☀️ Light Mode';
    }

    // 2. TOGGLE LOGIC (Only runs if the button exists on the page)
    themeBtn?.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');

        // Save the choice so other pages can see it
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        
        // Update button text
        if (themeBtn) {
            themeBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
        }
    });
}

// Execute the function
initTheme();