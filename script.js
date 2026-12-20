
let cart = [];

// SEARCH AND FILTER
const search = document.getElementById("search");
const category = document.getElementById("category");
const priceFilter = document.getElementById("price-filter");

function filterProducts() {
    const cards = document.querySelectorAll(".product-card");

    let searchValue = search.value.toLowerCase();
    let categoryValue = category.value;
    let priceValue = priceFilter.value;

    let visible = 0;

    cards.forEach(card => {
        let name = card.querySelector("h3").textContent.toLowerCase();
        let productCategory = card.dataset.category;
        let price = Number(card.dataset.price);

        let matchesSearch = name.includes(searchValue);

        let matchesCategory =
            categoryValue === "all" ||
            productCategory === categoryValue;

        let matchesPrice =
            priceValue === "all" ||
            (priceValue === "low" && price < 2000) ||
            (priceValue === "medium" && price >= 2000 && price <= 4000) ||
            (priceValue === "high" && price > 4000);

        if (matchesSearch && matchesCategory && matchesPrice) {
            card.style.display = "block";
            visible++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("no-results").hidden = visible !== 0;
}

search.addEventListener("input", filterProducts);
category.addEventListener("change", filterProducts);
priceFilter.addEventListener("change", filterProducts);


// ADD TO CART
document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", function() {

        let name = this.dataset.name;
        let price = Number(this.dataset.price);

        let existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();
        alert("Product added to cart!");
    });
});


// UPDATE CART
function updateCart() {

    let container = document.getElementById("cart-items");
    let total = 0;
    let count = 0;

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {

        let subtotal = item.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        container.innerHTML += `
            <div class="cart-row">
                <div>
                    <strong>${item.name}</strong><br>
                    ${item.price} DA
                </div>

                <div>
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>

                <strong>${subtotal} DA</strong>

                <button onclick="removeItem(${index})">Delete</button>
            </div>
        `;
    });

    document.getElementById("total").textContent = total;
    document.getElementById("cart-count").textContent = count;
}


// CHANGE QUANTITY
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}


// REMOVE PRODUCT
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}


// CUSTOM CAKE REQUEST
document.getElementById("custom-form").addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Your custom cake request has been prepared! Please contact us to confirm your order.");

    this.reset();
});


// =========================
// CUSTOM CAKE ORDER - INSTAGRAM
// =========================

const customForm = document.getElementById("custom-form");
const customDate = document.getElementById("custom-date");

// Prevent selecting a past date
const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

customDate.min = localToday;

// Send custom cake request
customForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = new FormData(customForm);

    const fillings = formData.getAll("filling");
    const photo = document.getElementById("custom-photo").files[0];

    const message =
`♡ NEW CUSTOM CAKE REQUEST - CHAI'S CAKE ♡

Name: ${formData.get("name")}
Size: ${formData.get("size")}
Flavor: ${formData.get("flavor")}

Fillings: ${fillings.join(", ") || "Not specified"}
Other Filling: ${formData.get("otherFilling") || "None"}

Decoration Color: ${formData.get("color") || "Not specified"}
Design Description: ${formData.get("decoration") || "Not specified"}
Writing on Cake: ${formData.get("writing") || "None"}

Occasion: ${formData.get("occasion") || "Not specified"}
Pickup Date: ${formData.get("date")}

Inspiration Photo: ${photo ? photo.name : "No photo selected"}

Please confirm my order and send me the price. ♡`;

    // Open Instagram conversation
    window.open("https://ig.me/m/chais_cake", "_blank");

    // Copy the order message
    const temp = document.createElement("textarea");
    temp.value = message;
    document.body.appendChild(temp);
    temp.select();

    try {
        document.execCommand("copy");
        document.getElementById("custom-message").textContent =
            "♡ Your request is copied! Paste it in Instagram and attach your photo if selected.";
    } catch (error) {
        document.getElementById("custom-message").textContent =
            "Please copy your request and send it on Instagram.";
    }

    document.body.removeChild(temp);
});

// CHECKOUT
document.getElementById("checkout-form").addEventListener("submit", function(e) {

    e.preventDefault();

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    let name = document.getElementById("customer-name").value;
    let phone = document.getElementById("customer-phone").value;
    let address = document.getElementById("customer-address").value;

    let order = "Hello Chai's Cake! I would like to place an order:\n\n";

    order += "Customer: " + name + "\n";
    order += "Phone: " + phone + "\n";
    order += "Address: " + address + "\n\n";

    cart.forEach(item => {
        order += item.name + " x " + item.quantity +
                 " = " + item.price * item.quantity + " DA\n";
    });

    order += "\nTotal: " +
        cart.reduce((sum, item) => sum + item.price * item.quantity, 0) +
        " DA";

    // Replace with your real WhatsApp number
    const whatsappNumber = "213XXXXXXXXX";

    window.open(
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(order),
        "_blank"
    );
});

updateCart();



// ==============================
// LAYER CAKE PRICE CALCULATOR
// ==============================

const layerPrices = {

    2: {
        10: 1200,
        12: 1700,
        15: 2300,
        18: 3000,
        20: 3500
    },

    3: {
        10: 2000,
        12: 2500,
        15: 3000,
        18: 3500,
        20: 4000
    }

};


// ==============================
// OPEN POPUP
// ==============================

function openLayerModal() {

    const modal = document.getElementById("layerModal");

    modal.classList.add("is-open");

    document.body.style.overflow = "hidden";

    calculateLayerPrice();

}


// ==============================
// CLOSE POPUP
// ==============================

function closeLayerModal() {

    const modal = document.getElementById("layerModal");

    modal.classList.remove("is-open");

    document.body.style.overflow = "";

}


// CLOSE WHEN CLICKING OUTSIDE

document.getElementById("layerModal").addEventListener("click", function(e) {

    if (e.target === this) {
        closeLayerModal();
    }

});


// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function(e) {

    if (e.key === "Escape") {
        closeLayerModal();
    }

});


// ==============================
// CALCULATE PRICE
// ==============================

function calculateLayerPrice() {

    const size = document.getElementById("layerSize").value;

    const count = document.getElementById("layerCount").value;

    const price = layerPrices[count][size];

    document.getElementById("layerPrice").textContent =
        price + " DA";

    return price;

}


// AUTOMATIC PRICE UPDATE

document.getElementById("layerSize").addEventListener("change", calculateLayerPrice);

document.getElementById("layerCount").addEventListener("change", calculateLayerPrice);


// ==============================
// ADD LAYER CAKE TO CART
// ==============================

function addLayerCakeToCart() {

    const size = document.getElementById("layerSize").value;

    const count = document.getElementById("layerCount").value;

    const price = calculateLayerPrice();

    const name = `Layer Cake ${size} cm - ${count} Filling Layers`;

    cart.push({

        name: name,

        price: price,

        quantity: 1

    });

    updateCart();

    document.getElementById("layerMessage").textContent =
        "♡ Your Layer Cake has been added to cart!";

    setTimeout(() => {

        closeLayerModal();

        document.getElementById("layerMessage").textContent = "";

    }, 1200);

}


// ==============================
// CRUNCHY CAKE PRICE CALCULATOR
// ==============================

const crunchyPrices = {

    large: {
        "Chocolate": 600,
        "Morgan": 700,
        "Pistachio": 800,
        "Mix (3 Flavors)": 850
    },

    small: {
        "Chocolate": 400,
        "Morgan": 400,
        "Pistachio": 400,
        "Mix (3 Flavors)": 400
    }

};


// ==============================
// OPEN POPUP
// ==============================

function openCrunchyModal() {

    document.getElementById("crunchyModal")
        .classList.add("is-open");

    document.body.style.overflow = "hidden";

    calculateCrunchyPrice();

}


// ==============================
// CLOSE POPUP
// ==============================

function closeCrunchyModal() {

    document.getElementById("crunchyModal")
        .classList.remove("is-open");

    document.body.style.overflow = "";

}


// CLOSE OUTSIDE POPUP

document.getElementById("crunchyModal")
.addEventListener("click", function(e) {

    if (e.target === this) {
        closeCrunchyModal();
    }

});


// ==============================
// CALCULATE PRICE
// ==============================

function calculateCrunchyPrice() {

    const size = document.getElementById("crunchySize").value;

    const flavor = document.getElementById("crunchyFlavor").value;

    const price = crunchyPrices[size][flavor];

    document.getElementById("crunchyPrice").textContent =
        price + " DA";

    return price;

}


// AUTOMATIC PRICE UPDATE

document.getElementById("crunchySize")
.addEventListener("change", calculateCrunchyPrice);

document.getElementById("crunchyFlavor")
.addEventListener("change", calculateCrunchyPrice);


// ==============================
// ADD TO CART
// ==============================

function addCrunchyToCart() {

    const size = document.getElementById("crunchySize").value;

    const flavor = document.getElementById("crunchyFlavor").value;

    const price = calculateCrunchyPrice();

    const sizeName = size === "large"
        ? "Large"
        : "2 Small Cakes";

    const name = `Crunchy Cake - ${sizeName} - ${flavor}`;

    cart.push({

        name: name,

        price: price,

        quantity: 1

    });

    updateCart();

    document.getElementById("crunchyMessage").textContent =
        "♡ Crunchy Cake added to cart!";

    setTimeout(() => {

        closeCrunchyModal();

        document.getElementById("crunchyMessage").textContent = "";

    }, 1200);

}
// MINI CAKE PRICE CALCULATOR

const miniPrices = {
    10: 600,
    12: 1000,
    15: 1700,
    18: 2500,
    20: 3000
};

function openMiniModal() {
    document.getElementById("miniModal").classList.add("is-open");
    document.body.style.overflow = "hidden";
    calculateMiniPrice();
}

function closeMiniModal() {
    document.getElementById("miniModal").classList.remove("is-open");
    document.body.style.overflow = "";
}

document.getElementById("miniModal").addEventListener("click", function(e) {
    if (e.target === this) {
        closeMiniModal();
    }
});

function calculateMiniPrice() {
    const size = document.getElementById("miniSize").value;
    const price = miniPrices[size];

    document.getElementById("miniPrice").textContent = price + " DA";

    return price;
}

document.getElementById("miniSize").addEventListener(
    "change",
    calculateMiniPrice
);

function addMiniToCart() {
    const size = document.getElementById("miniSize").value;
    const price = calculateMiniPrice();

    cart.push({
        name: `Mini Cake - ${size} cm`,
        price: price,
        quantity: 1
    });

    updateCart();

    document.getElementById("miniMessage").textContent =
        "♡ Mini Cake added to cart!";

    setTimeout(() => {
        closeMiniModal();
        document.getElementById("miniMessage").textContent = "";
    }, 1200);
}