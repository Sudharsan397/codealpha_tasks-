const API = "http://localhost:5000";

// Load all products
if (document.getElementById("products")) {
  fetch(API + "/products")
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("products");
      data.forEach(p => {
        container.innerHTML += `
          <div>
            <h2>${p.name}</h2>
            <p>${p.description}</p>
            <p>$${p.price}</p>
            <a href="product.html?id=${p._id}">View</a>
          </div>`;
      });
    });
}

// Load product details
if (window.location.pathname.endsWith("product.html")) {
  const id = new URLSearchParams(window.location.search).get("id");
  fetch(API + "/products/" + id)
    .then(res => res.json())
    .then(p => {
      document.getElementById("name").textContent = p.name;
      document.getElementById("desc").textContent = p.description;
      document.getElementById("price").textContent = "$" + p.price;
      window.currentProduct = p;
    });
}

function addToCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ productId: window.currentProduct._id, name: window.currentProduct.name, price: window.currentProduct.price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

// Show cart
if (document.getElementById("cart")) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const ul = document.getElementById("cart");
  cart.forEach(item => {
    ul.innerHTML += `<li>${item.name} - $${item.price}</li>`;
  });
}

function checkout() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let userId = localStorage.getItem("userId");
  if (!userId) return alert("Login first!");

  fetch(API + "/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, products: cart })
  })
    .then(res => res.json())
    .then(msg => {
      alert(msg.message);
      localStorage.removeItem("cart");
      window.location.href = "index.html";
    });
}

// Register
function register() {
  fetch(API + "/users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: regUser.value, password: regPass.value })
  })
    .then(res => res.json())
    .then(msg => alert(msg.message));
}

// Login
function login() {
  fetch(API + "/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: logUser.value, password: logPass.value })
  })
    .then(res => res.json())
    .then(data => {
      if (data.userId) {
        localStorage.setItem("userId", data.userId);
        alert("Login successful!");
        window.location.href = "index.html";
      } else {
        alert("Login failed");
      }
    });
}
