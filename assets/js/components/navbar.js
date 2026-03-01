// js/components/navbar.js

/**
 * Handle mobile menu toggle and auto-close on link click.
 */
export function initNavbar() {
    const container = document.getElementById('navbar-container') || document.querySelector('.header');
    if (!container) return;

    const menuToggle = container.querySelector('.navbar__toggle');
    const navMenu = container.querySelector('.navbar__menu');
    const navLinks = container.querySelectorAll('.navbar__menu a');

    if (menuToggle && navMenu) {
        // Toggle menu visibility
        menuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const isActive = navMenu.classList.toggle('navbar__menu--active');

            // Change toggle button icon and text
            if (isActive) {
                menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i> Close';
            } else {
                menuToggle.innerHTML = '<i class="fa-solid fa-bars-staggered"></i> Menu';
            }
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('navbar__menu--active');
                menuToggle.innerHTML = '<i class="fa-solid fa-bars-staggered"></i> Menu';
            });
        });

        // Close menu when clicking anywhere else on the document
        document.addEventListener('click', (e) => {
            if (!container.contains(e.target) && navMenu.classList.contains('navbar__menu--active')) {
                navMenu.classList.remove('navbar__menu--active');
                menuToggle.innerHTML = '<i class="fa-solid fa-bars-staggered"></i> Menu';
            }
        });
    }
}
