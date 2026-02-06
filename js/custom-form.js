document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('premium-contact-form');
    const inputs = form.querySelectorAll('input, textarea');

    // Add animation delay to inputs programmatically if needed, or rely on CSS

    // Form Submission Handling
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('.submit-btn');
        const originalText = btn.innerHTML;

        // Loading State
        btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending...';
        btn.disabled = true;
        btn.style.opacity = '0.8';

        // Simulate API call
        setTimeout(() => {
            // Success State on Button
            btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
            btn.style.background = 'linear-gradient(135deg, #28a745, #20c997)';

            // Show the success state inline
            showSuccessAnimation();

            // Note: We don't reset the form back to initial state immediately 
            // since the user wants it replaced by success form/card.

        }, 1500);
    });

    // Input Focus Effects
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.parentElement.classList.remove('focused');
            }
        });
    });
});

function showSuccessAnimation() {
    const form = document.getElementById('premium-contact-form');
    const successState = document.getElementById('contact-success-state');

    if (form && successState) {
        // Fade out form
        form.style.transition = 'opacity 0.4s ease';
        form.style.opacity = '0';

        setTimeout(() => {
            form.classList.add('hidden');
            successState.classList.remove('hidden');
            // Success animation is handled by CSS (successFadeIn)
        }, 400);
    }
}
