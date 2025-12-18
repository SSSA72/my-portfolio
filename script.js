// DOM Elements
const navbar = document.querySelector('.navbar');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active Link Highlighting
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(a => {
        a.classList.remove('active');
        if (a.classList.contains(current)) {
            // This logic requires adding checks for class matching href
            // But since href is #id, we can check attribute
        }
        if (a.getAttribute('href').includes(current)) {
            a.classList.add('active');
        }
    })
});

// Mobile Menu Toggle
menuToggle.addEventListener('click', () => {
    // Simple toggle implementation
    // In a real app, we'd toggle a specific class to show/hide the menu overlay
    // For this simple portfolio, let's just alert or implement a basic slide
    // However, the CSS for mobile menu overlay wasn't fully fleshed out in the provided single CSS file
    // Let's add a basic toggle class to nav-links

    // Since CSS 'nav-links' is display:none on mobile, we need a class to show it
    // I will dynamically add styles for the mobile menu here if they aren't in CSS

    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(15, 23, 42, 0.95)';
        navLinks.style.padding = '2rem';
        navLinks.style.textAlign = 'center';
    }
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .fade-in');
hiddenElements.forEach((el) => observer.observe(el));

// Typing Effect for "Developer"
const highlightText = document.querySelector('.highlight');
const textToType = "Developer";
// We could add a typing effect here if we wanted to complicate it,
// but the CSS gradient text is already static and nice.
