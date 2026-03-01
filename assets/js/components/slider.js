// assets/js/components/slider.js

/**
 * Handle simple auto-switch promo slider
 * @param {string} containerId - ID of the slider container
 */
export function initSlider(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const slides = container.querySelectorAll('.slide');
    if (slides.length <= 1) return;

    let currentIndex = 0;

    setInterval(() => {
        // Fade out current slide
        slides[currentIndex].style.opacity = '0';

        setTimeout(() => {
            slides[currentIndex].style.display = 'none'; // hide completely after fade
            slides[currentIndex].classList.remove('slide--active');

            // Move to next slide
            currentIndex = (currentIndex + 1) % slides.length;

            // Fade in next slide
            slides[currentIndex].style.display = 'block';

            // Trigger reflow to ensure transition works
            void slides[currentIndex].offsetWidth;

            slides[currentIndex].style.opacity = '1';
            slides[currentIndex].classList.add('slide--active');
        }, 500); // 500ms should match CSS transition length if we had it, fallback hard set here

    }, 4000); // ganti slide setiap 4 detik
}
