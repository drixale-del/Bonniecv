// js/main.js

async function loadComponent(id, file) {
    const element = document.getElementById(id);
    if (!element) return;

    try {
        const response = await fetch(file);
        if (response.ok) {
            const html = await response.text();
            element.innerHTML = html;
        } else {
            console.error(`Failed to load ${file}`);
        }
    } catch (error) {
        console.error(`Error loading ${file}:`, error);
    }
}

// Initialize components
document.addEventListener('DOMContentLoaded', async () => {
    // Load components in parallel
    await Promise.all([
        loadComponent('navbar-placeholder', 'components/navbar.html'),
        loadComponent('footer-placeholder', 'components/footer.html'),
        loadComponent('chatbot-placeholder', 'components/chatbot.html')
    ]);

    // Initialize chatbot after it's loaded
    if (window.initChatbot) {
        window.initChatbot();
    }
});
