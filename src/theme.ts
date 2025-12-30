export function initTheme() {
    const themeBtn = document.getElementById('theme-toggle') as HTMLButtonElement;
    const body = document.body;

    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        if (themeBtn) themeBtn.textContent = '☀️ Light Mode';
    }

    
    themeBtn?.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');

        
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        
        
        if (themeBtn) {
            themeBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
        }
    });
}


initTheme();