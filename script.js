// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = document.body.classList.contains('dark') ?
            'rgba(15, 23, 42, 0.98)' :
            'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = document.body.classList.contains('dark') ?
            'rgba(15, 23, 42, 0.95)' :
            'rgba(255, 255, 255, 0.95)';
    }
});

// Theme toggle
const themeToggle = document.getElementById('themeToggle');

function toggleTheme() {
    document.body.classList.toggle('dark');
    const icon = themeToggle.querySelector('i');

    if (document.body.classList.contains('dark')) {
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    } else {
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    }

    // Update navbar immediately
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = document.body.classList.contains('dark') ?
            'rgba(15, 23, 42, 0.98)' :
            'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = document.body.classList.contains('dark') ?
            'rgba(15, 23, 42, 0.95)' :
            'rgba(255, 255, 255, 0.95)';
    }
}

themeToggle.addEventListener('click', toggleTheme);

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    themeToggle.querySelector('i').className = 'fas fa-sun';
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for scroll animations
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.6s ease';
    observer.observe(section);
});