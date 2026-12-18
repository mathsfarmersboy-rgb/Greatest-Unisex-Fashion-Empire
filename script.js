
// PRODUCTS
const products = [
  {
    id: 1,
    name: "Luxury Orange Men's Two-Piece",
    price: 35000,
    image: "images/yellow-set.webp"
  },
  {
    id: 2,
    name: "Classic Striped Senator Outfit",
    price: 40000,
    image: "images/striped-set.webp"
  },
  {
    id: 3,
    name: "Elegant Green Women's Kaftan",
    price: 45000,
    image: "images/green-kaftan.webp"
  },
  {
    id: 4,
    name: "Royal Blue Men's Two-Piece",
    price: 35000,
    image: "images/blue-set.webp"
  },
  {
    id: 5,
    name: "Elegant Women's Long Dress",
    price: 40000,
    image: "images/women-dresses.webp"
  },
  {
    id: 6,
    name: "Light Green Men's Senator Wear",
    price: 38000,
    image: "images/light-green-set.webp"
  },
  {
    id: 7,
    name: "Brown Ankara Detail Two-Piece",
    price: 45000,
    image: "images/ankara-set.webp"
  },
  {
    id: 8,
    name: "Classic Navy Blue Senator Wear",
    price: 40000,
    image: "images/navy-set.webp"
  }
];


let cart = [];

const productList = document.getElementById("product-list");

function displayProducts() {
    productList.innerHTML = products.map(product => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>₦${product.price.toLocaleString("en-NG")}</p>

            <button onclick="addToCart(${product.id})">
                Add To Cart
            </button>
        </div>
    `).join("");
}

// ADD TO CART
function addToCart(id) {
    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
    alert("Product added to your shopping bag!");
}

// UPDATE CART
function updateCart() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);

    document.getElementById("cart-count").textContent = count;

    document.getElementById("cart-items").innerHTML = cart.map(item => `
        <div class="cart-row">
            <span>${item.name} (x${item.quantity})</span>

            <span>₦${(item.price * item.quantity).toLocaleString("en-NG")}</span>

            <button onclick="removeFromCart(${item.id})">
                Remove
            </button>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    document.getElementById("cart-total").textContent =
        total.toLocaleString("en-NG");
}

// REMOVE PRODUCT
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// OPEN/CLOSE CART
function toggleCart() {
    const modal = document.getElementById("cart-modal");

    modal.style.display =
        modal.style.display === "flex" ? "none" : "flex";
}

// MOBILE MENU
function toggleMenu() {
    document.getElementById("navbar").classList.toggle("show");
}

// WHATSAPP CHECKOUT
function checkout() {
    if (cart.length === 0) {
        alert("Your shopping bag is empty!");
        return;
    }

    let message = "Hello Greatest Unisex Fashion Empire! I want to place an order:\n\n";

    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;

        total += subtotal;

        message += `${item.name} x${item.quantity} = ₦${subtotal.toLocaleString("en-NG")}\n`;
    });

    message += `\nTotal: ₦${total.toLocaleString("en-NG")}`;
    message += "\nPlease confirm availability and delivery details.";

    const whatsappNumber = "2349135986130";

    window.open(
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
        "_blank"
    );
}

// APPRENTICESHIP APPLICATION
document.getElementById("apprentice-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("app-name").value;
    const phone = document.getElementById("app-phone").value;
    const email = document.getElementById("app-email").value;
    const course = document.getElementById("app-course").value;
    const message = document.getElementById("app-message").value;

    const subject = encodeURIComponent("Apprenticeship Application");

    const body = encodeURIComponent(
        `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nCourse: ${course}\nAbout me: ${message}`
    );

    window.location.href =
        `mailto:Greatestunisexfashionempire@gmail.com?subject=${subject}&body=${body}`;
});

// FOOTER YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// DISPLAY PRODUCTS WHEN PAGE LOADS
displayProducts();
