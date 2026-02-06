// js/theme.js

function applyTheme(theme) {
    // We defer getting the button until we are sure it exists (it might be loaded via AJAX)
    const themeToggleBtn = document.getElementById('theme-toggle');

    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeToggleBtn) themeToggleBtn.textContent = '☀️';
    } else if (theme === 'light') {
        document.body.classList.remove('dark-mode');
        if (themeToggleBtn) themeToggleBtn.textContent = '🌙';
    }
    localStorage.setItem('theme', theme);
}

function detectSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme');

    // Check if user has a saved preference, otherwise use system
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        applyTheme(detectSystemTheme());
    }

    // Listen for system changes if no override is set
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem('theme')) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });

    // We need to attach the listener to the button. 
    // Since the button is inside a component loaded via fetch (navbar.html), 
    // we might need to wait or use event delegation.
    // However, main.js loads components. Let's try to attach it if it exists.
    // Or simpler: delegate to document body.

    document.body.addEventListener('click', (e) => {
        if (e.target && e.target.id === 'theme-toggle') {
            const currentTheme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
        }
    });
}

// Call init once the DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme);
} else {
    initTheme();
}
