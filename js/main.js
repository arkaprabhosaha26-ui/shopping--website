
import { products } from "./products.js";
import { cart } from "./cart.js";
const cartCount = document.getElementById("cart-count");
const productContainer = document.getElementById("product-container");
const cartContainer = document.getElementById("cart-container");

// CART DRAWER ELEMENTS
const cartToggle = document.getElementById("cart-toggle");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const closeCart = document.getElementById("close-cart");

// DISPLAY PRODUCTS
const productHTML = products.map((product) => {
  return `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}">

      <h3>${product.name}</h3>

      <p>₹${product.price}</p>

      <button class="add-to-cart" data-id="${product.id}">
        Add to Cart
      </button>
    </div>
  `;
});

productContainer.innerHTML = productHTML.join("");

// ADD TO CART
const buttons = document.querySelectorAll(".product-card button"); //so here button inside the product-card got accessesed

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const productID = Number(button.dataset.id);

    const selectedProduct = products.find(function (product) {
      return product.id === productID;
    });

    const exists = cart.some(function (item) {
      return item.id === productID;
    });

    if (exists) {
      console.log("Product already in cart!");
    } else {
      cart.push({
        ...selectedProduct,
        quantity: 1,
      });

      console.log("Product added successfully!");

      renderCart();
    }

    console.log(cart);
  });
});

// RENDER CART
function renderCart() {
  const cartHTML = cart.map(function (item) {
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">

        <h3>${item.name}</h3>

        <p>₹${item.price}</p>

        <button class="decrease" data-id="${item.id}">
          -
        </button>

        <span>${item.quantity}</span>

        <button class="increase" data-id="${item.id}">
          +
        </button>
        <button class="remove" data-id="${item.id}">
  Remove
</button>
      </div>
    `;
  });

  cartContainer.innerHTML = cartHTML.join("");
  let totalPrice = 0;

cart.forEach(function (item) {
  totalPrice = totalPrice + item.price * item.quantity;
});
cartContainer.innerHTML += `
  <h3>Total Price: ₹${totalPrice}</h3>
`;



  // INCREASE QUANTITY
  const increaseButtons = document.querySelectorAll(".increase");

  increaseButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const productID = Number(button.dataset.id);

      const selectedItem = cart.find(function (item) {
        return item.id === productID;
      });

      selectedItem.quantity++;

      renderCart();
    });
  });

  // DECREASE QUANTITY
  const decreaseButtons = document.querySelectorAll(".decrease");

  decreaseButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const productID = Number(button.dataset.id);

      const selectedItem = cart.find(function (item) {
        return item.id === productID;
      });

      if (selectedItem.quantity > 1) {
        selectedItem.quantity--;
      }

      renderCart();
    });
  });
  //remove button
  // REMOVE PRODUCT
const removeButtons = document.querySelectorAll(".remove");

removeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const productID = Number(button.dataset.id);

    const index = cart.findIndex(function (item) {
      return item.id === productID;
    });

    cart.splice(index, 1);

    renderCart();
  });
});
let totalItems = 0;

cart.forEach(function (item) {
  totalItems = totalItems + item.quantity;
});

cartCount.textContent = totalItems;
}

//open 
cartToggle.addEventListener("click", function () {
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
});

//close

closeCart.addEventListener("click", function closeCartDrawer() {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");
});

