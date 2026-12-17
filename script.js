// ==================================
// FASHORA - E-COMMERCE WEBSITE
// ==================================


// SHOPPING CART

let cart = [];

const buttons = document.querySelectorAll(".add-btn");

const cartItems = document.getElementById("cart-items");

const cartTotal = document.getElementById("cart-total");

const cartCount = document.getElementById("cart-count");


// ADD PRODUCTS TO CART

buttons.forEach(button => {

    button.addEventListener("click", function () {

        const product = button.closest(".product-card");

        const id = product.dataset.productId;

        const name = product.querySelector("h3").innerText;

        const price = Number(product.dataset.price);

        const existingItem = cart.find(item => item.id === id);


        if (existingItem) {

            existingItem.quantity++;

        }

        else {

            cart.push({

                id: id,

                name: name,

                price: price,

                quantity: 1

            });

        }


        updateCart();


        button.innerText = "ADDED ✓";

        setTimeout(() => {

            button.innerText = "ADD TO BAG";

        }, 1000);

    });

});



// DISPLAY SHOPPING CART

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    let count = 0;


    if (cart.length === 0) {

        cartItems.innerText = "Your shopping bag is empty.";

    }


    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;


        const row = document.createElement("div");

        row.className = "cart-item";


        const details = document.createElement("span");

        details.textContent =
            `${item.name} × ${item.quantity} - ₹${item.price * item.quantity}`;


        const removeButton = document.createElement("button");

        removeButton.className = "remove-btn";

        removeButton.textContent = "REMOVE";


        removeButton.addEventListener("click", function () {

            removeItem(item.id);

        });


        row.appendChild(details);

        row.appendChild(removeButton);

        cartItems.appendChild(row);

    });


    cartTotal.innerText = total.toLocaleString("en-IN");

    cartCount.innerText = count;

}



// REMOVE PRODUCTS FROM CART

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}



// ==================================
// PRODUCT SEARCH AND CATEGORY FILTER
// ==================================


const searchInput = document.getElementById("search-input");

const categoryFilter = document.getElementById("category-filter");

const products = document.querySelectorAll(".product-card");

const noResults = document.getElementById("no-results");



function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    const categoryValue = categoryFilter.value;

    let visibleCount = 0;


    products.forEach(product => {

        const name = product.querySelector("h3").innerText.toLowerCase();

        const category = product.dataset.category;


        const matchesSearch = name.includes(searchValue);

        const matchesCategory =
            categoryValue === "all" || category === categoryValue;


        if (matchesSearch && matchesCategory) {

            product.style.display = "block";

            visibleCount++;

        }

        else {

            product.style.display = "none";

        }

    });


    noResults.style.display = visibleCount === 0 ? "block" : "none";

}



searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);



// ==================================
// CATEGORY NAVIGATION
// ==================================


document.querySelectorAll("[data-filter]").forEach(link => {

    link.addEventListener("click", function () {

        categoryFilter.value = this.dataset.filter;

        filterProducts();

    });

});



// SEARCH NAVIGATION

document.getElementById("search-link").addEventListener("click", function () {

    setTimeout(() => {

        searchInput.focus();

    }, 100);

});



// ==================================
// CHECKOUT FUNCTIONALITY
// ==================================


const checkoutButton = document.getElementById("checkout-btn");

const checkoutSection = document.getElementById("checkout");

const checkoutForm = document.getElementById("checkout-form");

const orderMessage = document.getElementById("order-message");



// OPEN CHECKOUT

checkoutButton.addEventListener("click", function () {

    if (cart.length === 0) {

        alert("Your shopping bag is empty!");

        return;

    }


    checkoutSection.classList.add("show");

    checkoutForm.style.display = "flex";

    orderMessage.classList.remove("show");

    orderMessage.innerHTML = "";


    checkoutSection.scrollIntoView({

        behavior: "smooth"

    });

});



// PLACE ORDER

checkoutForm.addEventListener("submit", function (event) {

    event.preventDefault();


    if (cart.length === 0) {

        alert("Your shopping bag is empty!");

        return;

    }


    // CUSTOMER DETAILS

    const customerName =
        document.getElementById("customer-name").value.trim();

    const customerPhone =
        document.getElementById("customer-phone").value.trim();

    const customerAddress =
        document.getElementById("customer-address").value.trim();

    const paymentMethod =
        document.getElementById("payment-method").value;


    // GENERATE ORDER ID

    const orderID =
        "FSH" + Date.now().toString().slice(-6);


    // CALCULATE TOTAL

    const totalAmount = cart.reduce((sum, item) => {

        return sum + item.price * item.quantity;

    }, 0);


    // DISPLAY ORDER CONFIRMATION

    orderMessage.innerHTML = "";


    const heading = document.createElement("h3");

    heading.textContent = "Order Placed Successfully!";


    const details = [

        "Thank you, " + customerName + "!",

        "Order ID: " + orderID,

        "Mobile: " + customerPhone,

        "Delivery Address: " + customerAddress,

        "Total Amount: ₹" + totalAmount.toLocaleString("en-IN"),

        "Payment Method: " + paymentMethod,

        "Your order has been confirmed for this demo."

    ];


    orderMessage.appendChild(heading);


    details.forEach(detail => {

        const paragraph = document.createElement("p");

        paragraph.textContent = detail;

        orderMessage.appendChild(paragraph);

    });


    orderMessage.classList.add("show");


    // CLEAR SHOPPING CART

    cart = [];

    updateCart();


    // HIDE CHECKOUT FORM

    checkoutForm.reset();

    checkoutForm.style.display = "none";


    // SCROLL TO CONFIRMATION

    orderMessage.scrollIntoView({

        behavior: "smooth"

    });

});