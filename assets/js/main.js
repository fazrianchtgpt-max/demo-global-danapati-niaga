import { initNavbar } from './components/navbar.js';
import { initSlider } from './components/slider.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inisialisasi event Navbar
    initNavbar();

    // 2. Inisialisasi Slider Promo (Misal di halaman Home)
    initSlider('promo-slider');

    // 2. Inisialisasi Animasi (Fade in on Scroll)
    initScrollAnimations();
});

/**
 * Handle animasi fade-in element saat muncul di layar (Intersection Observer).
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null, // Viewport
        rootMargin: '0px',
        threshold: 0.15 // Render jika 15% element terlihat
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Animasi diputar sekali saja
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
}
