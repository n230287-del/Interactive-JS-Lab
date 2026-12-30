
 
// 1. Typed.js
new Typed("#typing", {
    strings: ["Welcome to Canteen!", "Enjoy Fresh Food!"],
    typeSpeed: 100,
    loop: true
});

// 2. Particles.js
particlesJS("particles-js", {
    particles: {
        number: { value: 8 },
        color: { value: "#ffffff" },
        size: { value: 2 },
        move: { enable: true, speed: 1 },
        line_linked: { enable: false }
    }
});
// 3. Vanilla Tilt.js
VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
    max: 2,
    speed: 200
});

// 4. GSAP
gsap.from("#heading", {
    opacity: 0,
    duration: 0.5
});

// 5. AOS Animation
AOS.init({
    duration: 800,
    once: true
});

// 6. Anime.js
anime({
    targets: ".welcome h2",
    opacity: [0, 1],
    duration: 500
});

// Shopping Cart
let cart = [];

function displayCart() {
    let box = document.getElementById("cart-items");
    box.innerHTML = "";
    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];
        subtotal += item.price * item.quantity;

        box.innerHTML += `
            <p>${item.name} x ${item.quantity}
            <button onclick="changeQty(${i},1)">+</button>
            <button onclick="changeQty(${i},-1)">-</button>
            <button onclick="removeItem(${i})">Remove</button>
            </p>`;
    }

    if (cart.length == 0) {
        box.innerHTML = "Cart is empty";
    }

    let gst = subtotal * 0.05;
    let discount = subtotal * 0.10;

    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("gst").innerText = gst.toFixed(2);
    document.getElementById("discount").innerText = discount.toFixed(2);
    document.getElementById("total").innerText =
        (subtotal + gst - discount).toFixed(2);
}

// Add food
document.querySelectorAll(".add").forEach(function(btn) {
    btn.onclick = function() {
        let name = btn.dataset.name;
        let price = Number(btn.dataset.price);
        let found = false;

        for (let item of cart) {
            if (item.name == name) {
                item.quantity++;
                found = true;
            }
        }

        if (!found) {
            cart.push({name: name, price: price, quantity: 1});
        }

        displayCart();
    };
});

// Change quantity
function changeQty(i, value) {
    cart[i].quantity += value;

    if (cart[i].quantity <= 0) {
        cart.splice(i, 1);
    }

    displayCart();
}

// Remove item
function removeItem(i) {
    cart.splice(i, 1);
    displayCart();
}

// Clear cart
document.getElementById("clear").onclick = function() {
    cart = [];
    displayCart();
};

// Place order
document.getElementById("place").onclick = function() {
    if (cart.length == 0) {
        alert("Cart is empty!");
    } else {
        let name = prompt("Enter your name:");

        if (name && name.trim()) {
            orders++;
            counter.update(orders);
            alert("Thank you, " + name + "! Your order has been placed successfully!");

            cart = [];
            displayCart();
        }
    }
};

displayCart();
