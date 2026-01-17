import { cart, addToCart, removeFromCart } from "./datos.js";

const productsContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

// Mostrar productos
export function renderProducts(products) {
  productsContainer.innerHTML = "";

  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <img src="${product.image}">
      <h4>${product.title}</h4>
      <p>$${product.price}</p>
      <button>Agregar al carrito</button>
    `;

    div.querySelector("button").addEventListener("click", () => {
      addToCart(product);
      renderCart();
    });

    productsContainer.appendChild(div);
  });
}

// Mostrar carrito
export function renderCart() {
  cartContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <span>${item.title}</span>
      <button>X</button>
    `;

    div.querySelector("button").addEventListener("click", () => {
      removeFromCart(index);
      renderCart();
    });

    cartContainer.appendChild(div);
  });

  totalEl.textContent = `Total: $${total.toFixed(2)}`;
}
