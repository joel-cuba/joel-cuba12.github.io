// CART ARRAY
let cart = [];

// GET ALL BUY BUTTONS
const buttons = document.querySelectorAll(".box1 button");

// ADD EVENT TO EACH BUTTON
buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
        
        const productBox = this.parentElement;

        const name = productBox.querySelector("h4").innerText;
        const price = parseInt(productBox.querySelector("h5").innerText.replace("ksh", ""));

        addToCart(name, price);
    });
});

// ADD TO CART FUNCTION
function addToCart(name, price) {

    // CHECK IF PRODUCT ALREADY EXISTS
    let existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    console.log("Cart:", cart);
    alert(name + " added to cart!");
}

// CALCULATE TOTAL
function getTotal() {
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    return total;
}

// CHECKOUT FUNCTION
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let summary = "YOUR ORDER:\n\n";

    cart.forEach(item => {
        summary += `${item.name} x${item.quantity} = Ksh ${item.price * item.quantity}\n`;
    });

    summary += `\nTOTAL: Ksh ${getTotal()}`;

    alert(summary);

    // CLEAR CART AFTER PAYMENT
    cart = [];
}