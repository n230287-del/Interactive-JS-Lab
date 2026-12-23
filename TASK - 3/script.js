// GLOBAL VARIABLES
const canteenName = "Campus Canteen";
const gstRate = 5;
let cartItems = 0;

let cart = [];

// VARIABLES AND SCOPE
function exploreScope() {
    var functionScoped = "I am inside a function";
    let localName = "Student";

    {
        let blockScoped = "Block Scope";
        console.log(blockScoped);
    }

    function showLexical() {
        console.log(localName);
    }

    showLexical();

    document.getElementById("scopeOutput").innerHTML =
        "Global: " + canteenName +
        "<br>Function Scope: " + functionScoped +
        "<br>Local Variable: " + localName +
        "<br>Block Scope and Lexical Scope demonstrated.";

    console.log(canteenName, functionScoped, localName);
}

// FUNCTION DECLARATION
function welcome() {
    document.getElementById("homeOutput").innerHTML =
        "Welcome to " + canteenName;
}

function showDeclaration() {
    document.getElementById("functionOutput").innerHTML =
        "Function Declaration executed. Total: " + calculateTotal(80, 2);
}

// FUNCTION WITH PARAMETERS AND RETURN
function calculateTotal(price, quantity) {
    return price * quantity;
}

// FUNCTION EXPRESSION
let calculateGST = function(amount) {
    return amount * gstRate / 100;
};

document.getElementById("expressionBtn").onclick = function() {
    document.getElementById("functionOutput").innerHTML =
        "Function Expression: GST = ₹" + calculateGST(100);
};

// ARROW FUNCTION
const calculateDiscount = amount => amount * 0.10;

document.getElementById("arrowBtn").addEventListener("click", () => {
    document.getElementById("functionOutput").innerHTML =
        "Arrow Function: Discount = ₹" + calculateDiscount(100);
});

// ANONYMOUS FUNCTION
document.getElementById("anonymousBtn").addEventListener("click", function() {
    document.getElementById("functionOutput").innerHTML =
        "Anonymous Function executed successfully.";
});

// FUNCTION WITHOUT PARAMETERS AND WITHOUT RETURN
function showMessage() {
    alert("This is a function without parameters and return value.");
}

// IIFE FUNCTION
function runIIFE() {
    (function() {
        document.getElementById("functionOutput").innerHTML =
            "IIFE executed immediately!";
    })();
}

// MOUSE EVENTS
function testMouse() {
    document.getElementById("eventOutput").innerHTML =
        "Try mouse click, double click, mouseover, mouseout, mousedown, mouseup and mousemove.";

    let area = document.getElementById("mouseArea");

    ["click", "dblclick", "mouseover", "mouseout",
     "mousedown", "mouseup", "mousemove"].forEach(eventName => {
        area.addEventListener(eventName, function() {
            console.log("Mouse Event: " + eventName);
        });
    });
}

// KEYBOARD EVENTS
function testKeyboard() {
    let input = document.getElementById("keyboardInput");

    input.addEventListener("keydown", function() {
        console.log("Key Down Event");
    });

    input.addEventListener("keyup", function() {
        console.log("Key Up Event");
    });

    document.getElementById("eventOutput").innerHTML =
        "Type in the keyboard input box.";
}

// FORM EVENTS
function testFormEvents() {
    let input = document.getElementById("formInput");

    input.addEventListener("focus", () => console.log("Focus Event"));
    input.addEventListener("blur", () => console.log("Blur Event"));
    input.addEventListener("input", () => console.log("Input Event"));
    input.addEventListener("change", () => console.log("Change Event"));

    document.getElementById("eventOutput").innerHTML =
        "Form events are ready. Enter your name and submit.";
}

document.getElementById("testForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("eventOutput").innerHTML =
        "Form submitted successfully!";
});

// WINDOW AND DOCUMENT EVENTS
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
        console.log("DOM Content Loaded");
    });
} else {
    console.log("DOM Content Loaded");
}

window.addEventListener("load", function() {
    console.log("Page Loaded");
});

window.addEventListener("resize", function() {
    console.log("Window Resized");
});

window.addEventListener("scroll", function() {
    console.log("Page Scrolled");
});

// EVENT TRIGGERS
function triggerMessage() {
    document.getElementById("triggerOutput").innerHTML =
        "Event triggered using dispatchEvent()!";
}

document.getElementById("triggerBtn").addEventListener("click", triggerMessage);

function autoAdd() {
    document.querySelector(".food button").click();
    document.getElementById("triggerOutput").innerHTML =
        "Item automatically added using click()!";
}

function removeEvent() {
    document.getElementById("triggerBtn")
        .removeEventListener("click", triggerMessage);

    document.getElementById("triggerOutput").innerHTML =
        "Event Listener Removed!";
}

function generateCustomEvent() {
    document.dispatchEvent(new CustomEvent("canteenEvent", {
        detail: "Custom Event Generated!"
    }));
}

document.addEventListener("canteenEvent", function(e) {
    document.getElementById("triggerOutput").innerHTML = e.detail;
});

// POPUP BOXES
function showAlert() {
    alert("Welcome to Campus Canteen!");
}

function confirmOrder() {
    let result = confirm("Do you want to confirm your order?");
    document.getElementById("customerOutput").innerHTML =
        result ? "Order Confirmed" : "Order Cancelled";
}

function enterName() {
    let name = prompt("Enter your name:");

    if (name) {
        document.getElementById("customerOutput").innerHTML =
            "Welcome, " + name;
    }
}

// ADD ITEMS TO CART
function addToCart(name, price) {
    let item = cart.find(food => food.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({name: name, price: price, quantity: 1});
    }

    cartItems++;

    document.getElementById("cart").dispatchEvent(new Event("itemAdded"));

    displayCart();
}

document.getElementById("cart").addEventListener("itemAdded", function() {
    console.log("Cart Updated!");
});

// DISPLAY CART
function displayCart() {
    let cartHTML = "";
    let subtotal = 0;

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        cartHTML += `
            <p>
                ${item.name} - ₹${item.price}
                Quantity: ${item.quantity}
                Subtotal: ₹${itemTotal}
                <button onclick="changeQuantity(${index},1)">+</button>
                <button onclick="changeQuantity(${index},-1)">-</button>
                <button onclick="removeItem(${index})">Remove</button>
            </p>
        `;
    });

    let gst = calculateGST(subtotal);
    let discount = calculateDiscount(subtotal);
    let total = subtotal + gst - discount;

    document.getElementById("cart").innerHTML = cartHTML;
    document.getElementById("subtotal").innerHTML = subtotal.toFixed(2);
    document.getElementById("gst").innerHTML = gst.toFixed(2);
    document.getElementById("discount").innerHTML = discount.toFixed(2);
    document.getElementById("total").innerHTML = total.toFixed(2);
}

// CHANGE QUANTITY
function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// REMOVE ITEM
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

// SEARCH FOOD
document.getElementById("searchFood").addEventListener("input", function() {
    let search = this.value.toLowerCase();

    document.querySelectorAll(".food").forEach(food => {
        food.style.display =
            food.innerText.toLowerCase().includes(search) ? "block" : "none";
    });
});

// PLACE ORDER
function placeOrder() {
    if (cart.length === 0) {
        alert("Please add food items first!");
        return;
    }

    if (confirm("Do you want to place this order?")) {
        let customerName = prompt("Enter your name:");

        if (!customerName) {
            return;
        }

        let total = document.getElementById("total").innerText;

        document.getElementById("orderOutput").innerHTML =
            "Thank you, " + customerName +
            "! Your order total is ₹" + total;

        document.dispatchEvent(new CustomEvent("orderPlaced", {
            detail: {
                customer: customerName,
                amount: total
            }
        }));

        alert("Order placed successfully!");

        cart = [];
        cartItems = 0;
        displayCart();
    }
}

// CUSTOM EVENT AFTER ORDER
document.addEventListener("orderPlaced", function(e) {
    console.log("Order placed by " + e.detail.customer);
    console.log("Total amount: ₹" + e.detail.amount);
});

// IIFE - INITIALIZE APPLICATION
(function() {
    console.log("Campus Canteen Application Started!");
    displayCart();
})();