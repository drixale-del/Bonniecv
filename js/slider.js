// js/slider.js

document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('#hero-slider .slide');

    if (slides.length === 0) return;

    let currentSlide = 0;

    // Auto cycle through slides
    setInterval(() => {
        // Remove active class from current slide
        slides[currentSlide].classList.remove('active');

        // Move to next slide
        currentSlide = (currentSlide + 1) % slides.length;

        // Add active class to new slide
        slides[currentSlide].classList.add('active');
    }, 5000); // Change slide every 5 seconds
});
