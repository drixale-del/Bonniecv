// js/scroll-spy.js

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a');

    // Smooth scroll for nav links is already handled by CSS (html { scroll-behavior: smooth; })
    // But we need to handle active state updating on scroll

    function updateActiveLink() {
        const scrollPosition = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.body.offsetHeight;

        // Collect all targets
        let matched = null;

        // Iterate through links to find the best match
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (!href || !href.startsWith('#') || href === '#') return;

            const targetId = href.substring(1);
            const target = document.getElementById(targetId);

            if (target) {
                const rect = target.getBoundingClientRect();
                const absoluteTop = window.scrollY + rect.top;

                // Adjustment for navbar height (approx 80px) + some buffer
                const offset = 150;

                if (scrollPosition >= (absoluteTop - offset)) {
                    matched = link;
                }
            }
        });

        // Special case: If we are at the bottom of the page, highlight the last link (Contact)
        // This is important because sometimes the last section is short and doesn't hit the top
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
            // Find the contact link
            const contactLink = document.querySelector('.nav-links a[href="#contact"]');
            if (contactLink) matched = contactLink;
        }

        // Apply active class
        navLinks.forEach(link => {
            if (link === matched) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Run on scroll
    window.addEventListener('scroll', updateActiveLink);

    // Run on init
    updateActiveLink();
});
