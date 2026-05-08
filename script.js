const products = [
  { id: 1, name: "Shirt 👕", price: 200 },
  { id: 2, name: "Pants 👖", price: 500 },
  { id: 3, name: "Shoes 👟", price: 1000 },
  { id: 4, name: "Cap 🧢", price: 150 },
];

let cart = [];

function showProducts() {
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach((p) => {
    container.innerHTML += `
      <div>
        <h3>${p.name}</h3>
        <p>₱${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  const item = cart.find((p) => p.id === id);

  if (item) {
    item.qty++;
  } else {
    const product = products.find((p) => p.id === id);
    cart.push({ ...product, qty: 1 });
  }

  showCart();
}

function showCart() {
  const container = document.getElementById("cart");
  container.innerHTML = "";

  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.qty;

    container.innerHTML += `
      <div>
        ${item.name} - ₱${item.price} x ${item.qty}
        <button onclick="inc(${item.id})">+</button>
        <button onclick="dec(${item.id})">-</button>
        <button onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").textContent = total;
}

function inc(id) {
  cart.find((p) => p.id === id).qty++;
  showCart();
}

function dec(id) {
  const item = cart.find((p) => p.id === id);
  item.qty--;

  if (item.qty <= 0) {
    cart = cart.filter((p) => p.id !== id);
  }

  showCart();
}

function removeItem(id) {
  cart = cart.filter((p) => p.id !== id);
  showCart();
}

function clearCart() {
  cart = [];
  showCart();
}

showProducts();
