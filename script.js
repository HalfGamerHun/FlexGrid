// Cart functionality
let cart = [];
let cartCount = 0;
let cartTotal = 0;

document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', addToCart);
    });

    const cartBtn = document.getElementById('cart-btn');
    cartBtn.addEventListener('click', openCart);

    const closes = document.querySelectorAll('.close');
    closes.forEach(close => {
        close.addEventListener('click', closeModal);
    });

    const checkoutBtn = document.getElementById('checkout-btn');
    checkoutBtn.addEventListener('click', openCheckout);

    const checkoutForm = document.getElementById('checkout-form');
    checkoutForm.addEventListener('submit', completePurchase);

    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', smoothScroll);
    });

    const colorInputs = document.querySelectorAll('input[name="color"]');
    colorInputs.forEach(input => {
        input.addEventListener('change', changeProductImage);
    });
});

function addToCart(event) {
    const product = event.target.getAttribute('data-product');
    const price = parseFloat(event.target.getAttribute('data-price'));
    const selectedInput = document.querySelector('input[name="color"]:checked');
    const selectedColor = selectedInput.value;
    const selectedImage = selectedInput.getAttribute('data-image');

    const cartItem = {
        product: `${product} (${selectedColor})`,
        price,
        color: selectedColor,
        image: selectedImage
    };

    cart.push(cartItem);
    cartCount++;
    cartTotal += price;

    updateCartDisplay();
    openCart();

    event.target.style.transform = 'scale(1.05)';
    setTimeout(() => {
        event.target.style.transform = 'scale(1)';
    }, 200);
}

function updateCartDisplay() {
    document.getElementById('cart-count').textContent = cartCount;
}

function openCart() {
    const cartModal = document.getElementById('cart-modal');
    const cartItems = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');

    cartItems.innerHTML = '';
    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.color}" class="cart-item-img">
            <div class="cart-item-content">
                <strong>${item.product}</strong>
                <span>$${item.price.toFixed(2)}</span>
            </div>
        `;
        cartItems.appendChild(itemEl);
    });

    cartTotalEl.textContent = cartTotal.toFixed(2);
    cartModal.style.display = 'block';
}

function openCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty. Add a product before checkout.');
        return;
    }

    const checkoutImage = document.getElementById('checkout-image');
    const summaryProduct = document.querySelector('.summary-product');
    const summaryPrice = document.querySelector('.summary-price');
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutTotal = document.getElementById('checkout-total');

    const firstItem = cart[0];
    checkoutImage.src = firstItem.image;
    summaryProduct.textContent = firstItem.product;
    summaryPrice.textContent = `$${cartTotal.toFixed(2)}`;

    checkoutItems.innerHTML = '';
    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'checkout-item';
        itemEl.innerHTML = `<span>${item.product}</span><strong>$${item.price.toFixed(2)}</strong>`;
        checkoutItems.appendChild(itemEl);
    });

    checkoutTotal.textContent = `$${cartTotal.toFixed(2)}`;
    document.getElementById('checkout-error').textContent = '';
    document.getElementById('checkout-error').classList.remove('visible');
    document.getElementById('cart-modal').style.display = 'none';
    document.getElementById('checkout-modal').style.display = 'block';
}

function completePurchase(event) {
    event.preventDefault();

    const emailInput = document.getElementById('email');
    const cardInput = document.getElementById('card');
    const errorBox = document.getElementById('checkout-error');

    const email = emailInput.value.trim();
    const card = cardInput.value.replace(/\s+/g, '');
    const emailValid = /^\S+@\S+\.\S+$/.test(email);
    const cardValid = /^\d{16}$/.test(card);

    if (!emailValid || !cardValid) {
        let message = 'Please fix the errors below:';
        if (!emailValid) message += ' invalid email format.';
        if (!cardValid) message += ' card number must be 16 digits.';
        errorBox.textContent = message;
        errorBox.classList.add('visible');
        return;
    }

    errorBox.textContent = '';
    document.getElementById('checkout-modal').style.display = 'none';
    document.getElementById('success-modal').style.display = 'block';

    cart = [];
    cartCount = 0;
    cartTotal = 0;
    updateCartDisplay();
}

function closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
}

function changeProductImage() {
    const selectedInput = document.querySelector('input[name="color"]:checked');
    const imageSrc = selectedInput.getAttribute('data-image');
    const productImage = document.getElementById('product-image');
    productImage.src = imageSrc;
    productImage.style.animation = 'fadeIn 0.5s ease-in-out';
}

function smoothScroll(event) {
    event.preventDefault();
    const targetId = event.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    targetSection.scrollIntoView({ behavior: 'smooth' });
}