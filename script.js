
let cart = [];

// UPI ID: Replace with your actual UPI ID
const UPI_ID = "aayaninamdar07@okhdfcbank";
const STORE_NAME = "VegiFresh";

// Get all product cards
const products = document.querySelectorAll(".img-card");
const searchInput = document.querySelector('input[placeholder="Search"]');
const cartIcon = document.querySelector(".fa-cart-shopping");

// Create cart count
let cartCount = document.createElement("span");
cartCount.className = "cart-count";

cartIcon.parentElement.style.position = "relative";
cartIcon.parentElement.style.cursor = "pointer";
cartIcon.parentElement.appendChild(cartCount);

// Create cart popup
let cartBox = document.createElement("div");
cartBox.className = "cart-box";

cartBox.innerHTML = `
    <div class="cart-header">
        <h2>My Shopping Cart</h2>
        <button id="closeCart">&times;</button>
    </div>

    <div id="cartItems"></div>

    <div class="billing">
        <h3>Billing Details</h3>

        <p>Total Items:
            <span id="totalItems">0</span>
        </p>

        <p>Subtotal:
            <span id="subtotal">₹0</span>
        </p>

        <hr>

        <h3>Grand Total:
            <span id="grandTotal">₹0</span>
        </h3>

        <button id="checkoutBtn">Proceed to Payment</button>

        <div id="paymentSection"></div>
    </div>
`;

document.body.appendChild(cartBox);


// Add CSS using JavaScript
let style = document.createElement("style");

style.textContent = `
.cart-count {
    position: absolute;
    top: -12px;
    right: -12px;
    background: #ff5722;
    color: white;
    border-radius: 50%;
    padding: 3px 7px;
    font-size: 12px;
}

.cart-box {
    display: none;
    position: fixed;
    top: 0;
    right: 0;
    width: 380px;
    max-width: 100%;
    height: 100vh;
    background: white;
    color: #222;
    z-index: 9999;
    padding: 20px;
    overflow-y: auto;
    box-shadow: -5px 0 20px #0003;
    box-sizing: border-box;
}

.cart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.cart-header button {
    font-size: 28px;
    border: none;
    background: none;
    cursor: pointer;
}

.cart-item {
    display: flex;
    align-items: center;
    gap: 12px;
    border-bottom: 1px solid #ddd;
    padding: 12px 0;
}

.cart-item img {
    width: 65px;
    height: 65px;
    object-fit: cover;
    border-radius: 8px;
}

.cart-info {
    flex: 1;
}

.cart-info h4 {
    margin: 0 0 5px;
}

.quantity {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 8px;
}

.quantity button {
    width: 27px;
    height: 27px;
    border: none;
    background: #2e8b42;
    color: white;
    border-radius: 4px;
    cursor: pointer;
}

.remove-btn {
    background: #e53935;
    color: white;
    border: none;
    padding: 6px 9px;
    border-radius: 5px;
    cursor: pointer;
}

.billing {
    margin-top: 20px;
    padding-top: 10px;
}

.billing p {
    display: flex;
    justify-content: space-between;
}

#checkoutBtn {
    width: 100%;
    padding: 12px;
    background: #2e8b42;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    margin-top: 15px;
}

#paymentSection {
    text-align: center;
    margin-top: 20px;
}

#paymentSection img {
    width: 200px;
    max-width: 100%;
}

@media(max-width: 400px) {
    .cart-box {
        width: 100%;
    }
}
`;

document.head.appendChild(style);


// Add product to cart
products.forEach((product, index) => {

    let button = product.querySelector(".add-btn");

    button.addEventListener("click", () => {

        let name = product.querySelector("h4").innerText;
        let image = product.querySelector("img").src;

        let priceText = product.querySelector("b").innerText;
        let price = Number(priceText.replace(/[^\d.]/g, ""));

        let existingProduct = cart.find(item => item.id === index);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {

            cart.push({
                id: index,
                name: name,
                image: image,
                price: price,
                quantity: 1
            });

        }

        updateCart();

        button.innerText = "Added ✓";

        setTimeout(() => {
            button.innerText = "Add to Cart";
        }, 800);

    });

});


// Update cart
function updateCart() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;
    let itemCount = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;
        itemCount += item.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-info">

                <h4>${item.name}</h4>

                <p>₹${item.price} / item</p>

                <div class="quantity">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>

            </div>

            <button class="remove-btn"
                onclick="removeItem(${item.id})">
                Remove
            </button>

        </div>

        `;

    });

    cartCount.innerText = itemCount;

    document.getElementById("totalItems").innerText = itemCount;

    document.getElementById("subtotal").innerText = "₹" + total;

    document.getElementById("grandTotal").innerText = "₹" + total;

}


// Increment and decrement
function changeQuantity(id, value) {

    let item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += value;

    if (item.quantity <= 0) {

        cart = cart.filter(product => product.id !== id);

    }

    updateCart();

}


// Remove product
function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}


// Open cart
cartIcon.parentElement.addEventListener("click", () => {

    cartBox.style.display = "block";

});


// Close cart
document.getElementById("closeCart").addEventListener("click", () => {

    cartBox.style.display = "none";

});


// Search functionality
searchInput.addEventListener("input", () => {

    let searchValue = searchInput.value.toLowerCase();

    products.forEach(product => {

        let productName = product.innerText.toLowerCase();

        if (productName.includes(searchValue)) {

            product.style.display = "";

        } else {

            product.style.display = "none";

        }

    });

});


// Checkout and generate UPI QR
document.getElementById("checkoutBtn").addEventListener("click", () => {

    let total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    if (UPI_ID === "yourupi@bank") {

        alert("Please replace UPI_ID with your actual UPI ID first.");

        return;

    }

    let upiLink =
        `upi://pay?pa=${encodeURIComponent(UPI_ID)}` +
        `&pn=${encodeURIComponent(STORE_NAME)}` +
        `&am=${total}` +
        `&cu=INR`;

    let qrURL =
        "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=" +
        encodeURIComponent(upiLink);

    document.getElementById("paymentSection").innerHTML = `

        <h3>Scan & Pay</h3>

        <p>Amount: ₹${total}</p>

        <img src="${qrURL}" alt="UPI Payment QR Code">

        <p>Scan using any UPI app</p>

    `;

});


