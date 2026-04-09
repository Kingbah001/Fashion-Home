// Smooth scrolling for navigation links
document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile hamburger menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Hero thumbnail functionality (KEY FEATURE)
const heroBg = document.getElementById('heroBg');
const thumbs = document.querySelectorAll('.thumb');
const heroImage = document.querySelector('.hero-image');

thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
        // Remove active from all thumbs and hero image
        thumbs.forEach(t => t.classList.remove('active'));
        heroImage.classList.remove('active');
        
        // Add active to clicked thumb
        thumb.classList.add('active');
        
        // Fade out current hero image
        heroBg.style.opacity = '0.5';
        
        // Change image src after short delay
        setTimeout(() => {
            heroImage.src = thumb.dataset.img;
            heroImage.alt = thumb.alt;
            heroImage.classList.add('active');
            
            // Fade back in
            heroBg.style.opacity = '1';
        }, 500);
    });
});

// Cart functionality
let cartCount = localStorage.getItem('cartCount') || 0;
const cartIconCount = document.getElementById('cartIcon').querySelector('.cart-count');
cartIconCount.textContent = cartCount;

document.querySelectorAll('.add-cart').forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        localStorage.setItem('cartCount', cartCount);
        cartIconCount.textContent = cartCount;
        
        // Visual feedback
        button.textContent = 'Added!';
        button.style.background = '#27ae60';
        setTimeout(() => {
            button.textContent = 'Add to Cart';
            button.style.background = '';
        }, 1500);
    });
});

// Testimonials slider
const testimonials = document.querySelectorAll('.testimonial');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentTestimonial = 0;
let currentThumbnails = 0;

function showTestimonial(index) {
    testimonials.forEach((t, i) => {
        t.classList.toggle('active', i === index);
    });
}

prevBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
});

nextBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
});

// Auto-slide testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Newsletter form
document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input').value;
    if (email) {
        alert('Thank you for subscribing! 🎉');
        e.target.reset();
    }
});

// Initialize first testimonial
showTestimonial(0);
