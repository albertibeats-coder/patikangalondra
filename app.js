// Shopping Cart System
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const cartIcon = document.getElementById('cartIcon');
const cartCount = document.querySelector('.cart-count');
const cartSidebar = document.querySelector('.cart-sidebar');
const cartOverlay = document.querySelector('.cart-overlay');
const closeCart = document.querySelector('.close-cart');
const cartItems = document.querySelector('.cart-items');
const totalAmount = document.querySelector('.total-amount');
const checkoutBtn = document.querySelector('.checkout-btn');
const checkoutModal = document.querySelector('.checkout-modal');
const closeModal = document.querySelector('.close-modal');
const orderForm = document.getElementById('orderForm');
const confirmationModal = document.querySelector('.confirmation-modal');
const continueShopping = document.querySelector('.continue-shopping');
const summaryItems = document.getElementById('summaryItems');
const summaryTotal = document.getElementById('summaryTotal');

// Product Data
const products = [
    { id: 1, name: "Minimal Runner", price: 129, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400" },
    { id: 2, name: "Urban Classic", price: 149, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400" },
    { id: 3, name: "Sport Minimal", price: 119, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400" },
    { id: 4, name: "Luxe Loafer", price: 169, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400" },
    { id: 5, name: "Canvas Basic", price: 89, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400" },
    { id: 6, name: "Pure White", price: 139, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400" }
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCart();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Cart toggle
    cartIcon.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);
    
    // Checkout
    checkoutBtn.addEventListener('click', openCheckout);
    closeModal.addEventListener('click', closeCheckout);
    
    // Order form
    orderForm.addEventListener('submit', handleOrderSubmit);
    
    // Continue shopping
    continueShopping.addEventListener('click', () => {
        confirmationModal.classList.remove('active');
        cart = [];
        updateCart();
        localStorage.removeItem('cart');
    });
    
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('button').dataset.id);
            addToCart(productId);
        });
    });
    
    // Close modals with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCartSidebar();
            closeCheckout();
            confirmationModal.classList.remove('active');
        }
    });
}

// Cart Functions
function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
    updateCartDisplay();
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`${product.name} added to cart`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    updateCartDisplay();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) {
            removeFromCart(productId);
        } else {
            updateCart();
            updateCartDisplay();
        }
    }
}

function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update total amount
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.textContent = `$${total}`;
}

function updateCartDisplay() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price}</div>
                <div class="cart-item-controls">
                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Add event listeners to cart item controls
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            updateQuantity(productId, -1);
        });
    });
    
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            updateQuantity(productId, 1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            removeFromCart(productId);
        });
    });
}

// Checkout Functions
function openCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty');
        return;
    }
    
    closeCartSidebar();
    
    // Update order summary
    summaryItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'summary-item';
        itemElement.innerHTML = `
            <span>${item.name} × ${item.quantity}</span>
            <span>$${itemTotal}</span>
        `;
        summaryItems.appendChild(itemElement);
    });
    
    summaryTotal.textContent = `$${total}`;
    
    // Show checkout modal
    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckout() {
    checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
}

function handleOrderSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        city: document.getElementById('city').value,
        address: document.getElementById('address').value,
        homeNumber: document.getElementById('homeNumber').value,
        phone: document.getElementById('phone').value,
        orderId: generateOrderId(),
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    // Show confirmation
    showConfirmation(formData);
    
    // Reset form
    orderForm.reset();
    
    // Close checkout modal
    closeCheckout();
}

function generateOrderId() {
    return 'ELEV-' + Date.now().toString().slice(-8) + Math.random().toString(36).substr(2, 3).toUpperCase();
}

function showConfirmation(orderData) {
    // Update confirmation details
    document.getElementById('confirmationId').textContent = orderData.orderId;
    
    const customerInfo = document.getElementById('customerInfo');
    customerInfo.innerHTML = `
        <h4>Delivery Details</h4>
        <p><strong>Name:</strong> ${orderData.firstName} ${orderData.lastName}</p>
        <p><strong>Address:</strong> ${orderData.address}, ${orderData.homeNumber}</p>
        <p><strong>City:</strong> ${orderData.city}</p>
        <p><strong>Phone:</strong> ${orderData.phone}</p>
        <p><strong>Total Amount:</strong> $${orderData.total} (Cash on Delivery)</p>
    `;
    
    // Show confirmation modal
    confirmationModal.classList.add('active');
    
    // Clear cart
    cart = [];
    updateCart();
    localStorage.removeItem('cart');
}

// Notification System
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary);
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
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