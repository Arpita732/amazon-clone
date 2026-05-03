let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartUI() {
  document.getElementById("cart-count").innerText = cart.length;
}

function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
  alert(product + " added to cart!");
}

updateCartUI();

const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
