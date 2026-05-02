// ─── Sticky Navigation ───────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ─── Mobile Menu Toggle ──────────────────────────────────────────────────────
const ham = document.getElementById('ham');
const mobileMenu = document.getElementById('mobileMenu');

ham.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});

// Close mobile menu when any link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ─── Scroll Fade-Up Animations ───────────────────────────────────────────────
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    },
    {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    }
);

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));