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

// Cart functionality - FULL CART SYSTEM
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartIcon = document.getElementById('cartIcon');
const cartIconCount = cartIcon.querySelector('.cart-count');
const cartSidebar = document.querySelector('.cart-sidebar');
const cartOverlay = document.querySelector('.cart-overlay');
const cartShopping = document.querySelector('.shopping');

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartIconCount.textContent = totalItems;
    localStorage.setItem('cart', JSON.stringify(cart));
}

function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    cartShopping.classList.add('.shopping');
    updateCartUI();
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    cartShopping.classList.remove('active');
}

function updateCartUI() {
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total-price');
    const emptyCartMsg = document.querySelector('.empty-cart');

    if (cart.length === 0) {
        emptyCartMsg.style.display = 'block';
        cartTotal.style.display = 'none';
        cartItemsContainer.innerHTML = '';
        return;
    }

    emptyCartMsg.style.display = 'none';
    cartTotal.style.display = 'block';

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>$${item.price}</p>
            </div>
            <div class="cart-item-qty">
                <button onclick="updateQty(${index}, -1)">-</button>
                <span>${item.qty}</span>
                <button onclick="updateQty(${index}, 1)">+</button>
            </div>
            <div class="cart-item-total">$${(item.price * item.qty).toFixed(2)}</div>
            <button class="remove-item" onclick="removeItem(${index})">×</button>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotal.textContent = `$${subtotal.toFixed(2)}`;
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCartCount();
    updateCartUI(); // Update if cart open
}

function updateQty(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    updateCartCount();
    updateCartUI();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCartCount();
    updateCartUI();
}

// Initialize cart count on load
updateCartCount();

// Event listeners for cart toggle
cartIcon.addEventListener('click', openCart);
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('cart-overlay') || e.target.classList.contains('cart-close')) {
        closeCart();
    }
});

// Add to cart buttons (will use data attributes after HTML update)
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-cart')) {
        const productCard = e.target.closest('.product-card');
        const product = {
            id: productCard.dataset.id,
            name: productCard.dataset.name,
            price: parseFloat(productCard.dataset.price),
            img: productCard.dataset.img
        };
        addToCart(product);

        // Visual feedback
        e.target.textContent = 'Added!';
        e.target.style.background = '#790c19';
        setTimeout(() => {
            e.target.textContent = 'Add to Cart';
            e.target.style.background = '';
        }, 1500);
    }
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
