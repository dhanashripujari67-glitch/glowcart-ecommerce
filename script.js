/* =================================
   1. PRODUCT DATA
================================= */

// Products are stored as JavaScript objects.

const products = [
    {
        id: 1,
        name: "Rose Glow Serum",
        price: 499,
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Hydrating Face Cream",
        price: 349,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Luxury Perfume",
        price: 799,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Soft Pink Lipstick",
        price: 299,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Daily Sunscreen",
        price: 399,
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Beauty Essentials Kit",
        price: 599,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 7,
        name: "Blush Compact",
        price: 249,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 8,
        name: "Premium Hair Care",
        price: 449,
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=500&q=80"
    }
];


/* =================================
   2. CART DATA
================================= */

let cart = [];


/* =================================
   3. DISPLAY PRODUCTS
================================= */

const productList = document.getElementById("product-list");

function displayProducts() {

    productList.innerHTML = "";

    products.forEach(function(product) {

        const productCard = document.createElement("div");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p class="price">₹${product.price}</p>

            <button class="add-button"
                onclick="addToCart(${product.id})">
                Add to Cart +
            </button>
        `;

        productList.appendChild(productCard);

    });
}

// Display all products when the page loads.
displayProducts();


/* =================================
   4. ADD PRODUCT TO CART
================================= */

function addToCart(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    const existingItem = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


/* =================================
   5. UPDATE CART COUNT AND TOTAL
================================= */

function updateCart() {

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(function(item) {

        totalItems += item.quantity;

        totalPrice += item.price * item.quantity;

    });

    document.getElementById("cart-count").textContent =
        totalItems;

    document.getElementById("modal-count").textContent =
        totalItems;

    document.getElementById("cart-total").textContent =
        totalPrice;

    displayCartItems();

}


/* =================================
   6. DISPLAY CART ITEMS
================================= */

function displayCartItems() {

    const cartItems = document.getElementById("cart-items");

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';

        return;
    }

    cartItems.innerHTML = "";

    cart.forEach(function(item) {

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <div>
                <button onclick="changeQuantity(${item.id}, -1)">
                    −
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>
            </div>
        `;

        cartItems.appendChild(cartItem);

    });

}


/* =================================
   7. CHANGE PRODUCT QUANTITY
================================= */

function changeQuantity(productId, change) {

    const item = cart.find(function(product) {
        return product.id === productId;
    });

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        cart = cart.filter(function(product) {
            return product.id !== productId;
        });

    }

    updateCart();

}


/* =================================
   8. OPEN AND CLOSE CART
================================= */

function openCart() {

    document.getElementById("cart-modal").style.display =
        "flex";

}

function closeCart() {

    document.getElementById("cart-modal").style.display =
        "none";

}


/* =================================
   9. CHECKOUT PREVIEW
================================= */

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty! Please add products.");

        return;
    }

    closeCart();

    const checkoutSummary =
        document.getElementById("checkout-summary");

    let summaryHTML = "";

    cart.forEach(function(item) {

        summaryHTML += `
            <p>
                ${item.name} × ${item.quantity}
                — ₹${item.price * item.quantity}
            </p>
        `;

    });

    const total = cart.reduce(function(sum, item) {

        return sum + item.price * item.quantity;

    }, 0);

    summaryHTML += `
        <hr>
        <h3>Total Amount: ₹${total}</h3>
    `;

    checkoutSummary.innerHTML = summaryHTML;

    document.getElementById("checkout-modal").style.display =
        "flex";

}


/* =================================
   10. CLOSE CHECKOUT
================================= */

function closeCheckout() {

    document.getElementById("checkout-modal").style.display =
        "none";

}


/* =================================
   11. COMPLETE DEMO ORDER
================================= */

function finishOrder() {

    alert("Thank you! Your demo order is confirmed.");

    cart = [];

    updateCart();

    closeCheckout();

}