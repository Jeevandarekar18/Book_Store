function updateCart() {
  // subtotal starts from 0

  let subtotal = 0;

  // SELECT CURRENT CART ITEMS AGAIN

  const currentCards = document.querySelectorAll(".cart-card");

  // LOOP THROUGH ALL EXISTING PRODUCTS

  currentCards.forEach((card) => {
    // GET PRICE

    const priceText = card.querySelector(".price").innerText;

    const price = parseInt(priceText.replace("₹", ""));

    // GET QUANTITY

    const quantity = parseInt(card.querySelector(".quantity").innerText);

    // ADD TOTAL

    subtotal += price * quantity;
  });

  // SHIPPING & DISCOUNT

  const shipping = 50;

  const discount = 100;

  // FINAL TOTAL

  const total = subtotal + shipping - discount;

  // UPDATE HTML

  document.getElementById("subtotal").innerText = "₹" + subtotal;

  document.getElementById("total").innerText = "₹" + total;
}

/* =====================================
   BUTTON EVENTS
===================================== */

const cartCards = document.querySelectorAll(".cart-card");

cartCards.forEach((card) => {
  const plusBtn = card.querySelector(".plus");

  const minusBtn = card.querySelector(".minus");

  const quantityElement = card.querySelector(".quantity");

  const removeBtn = card.querySelector(".remove-btn");

  /* PLUS */

  plusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityElement.innerText);

    quantity++;

    quantityElement.innerText = quantity;

    updateCart();
  });

  /* MINUS */

  minusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityElement.innerText);

    if (quantity > 1) {
      quantity--;

      quantityElement.innerText = quantity;

      updateCart();
    }
  });

  /* REMOVE */

  removeBtn.addEventListener("click", () => {
    // REMOVE PRODUCT

    card.remove();

    // UPDATE TOTAL AGAIN

    updateCart();
  });
});

/* INITIAL LOAD */

updateCart();

const cartContainer = document.querySelector(".cart-items");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* =====================================
   DISPLAY PRODUCTS
===================================== */

function displayCart() {
  cartContainer.innerHTML = "";

  let subtotal = 0;

  cart.forEach((product, index) => {
    subtotal += product.price * product.quantity;

    cartContainer.innerHTML += `

        <div class="cart-card">

            <img src="${product.image}">

            <div class="cart-info">

                <h3>${product.title}</h3>

                <p class="author">
                    ${product.author}
                </p>

                <div class="price">
                    ₹${product.price}
                </div>

                <div class="quantity-box">

                    <button onclick="decreaseQuantity(${index})">
                        -
                    </button>

                    <div class="quantity">
                        ${product.quantity}
                    </div>

                    <button onclick="increaseQuantity(${index})">
                        +
                    </button>

                </div>

                <button class="remove-btn"
                onclick="removeItem(${index})">

                    Remove

                </button>

            </div>

        </div>

        `;
  });

  // UPDATE TOTALS

  const shipping = 50;
  const discount = 100;

  const total = subtotal + shipping - discount;

  document.getElementById("subtotal").innerText = "₹" + subtotal;

  document.getElementById("total").innerText = "₹" + total;
}

/* =====================================
   INCREASE
===================================== */

function increaseQuantity(index) {
  cart[index].quantity++;

  saveCart();
}

/* =====================================
   DECREASE
===================================== */

function decreaseQuantity(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;

    saveCart();
  }
}

/* =====================================
   REMOVE
===================================== */

function removeItem(index) {
  cart.splice(index, 1);

  saveCart();
}

/* =====================================
   SAVE & REFRESH
===================================== */

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));

  displayCart();
}

/* =====================================
   INITIAL LOAD
===================================== */

displayCart();

function goToCheckout() {
  window.location.href = "checkout.html";
}


function continueShopping(){

    window.location.href =
    "bookspage.html";

}

