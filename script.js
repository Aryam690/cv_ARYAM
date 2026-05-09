// Simple Intersection Observer for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    // Select all elements with the 'fade-in' class
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once it has become visible
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    
    // Fallback: If no intersection observer support, just make them visible immediately
    if (!('IntersectionObserver' in window)) {
        fadeElements.forEach(el => el.classList.add('visible'));
    } else {
        fadeElements.forEach(el => observer.observe(el));
    }
});
