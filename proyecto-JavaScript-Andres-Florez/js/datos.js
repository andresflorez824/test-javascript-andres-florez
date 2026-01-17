const API_URL = "https://fakestoreapi.com/products";

export let cart = JSON.parse(localStorage.getItem("cart")) || [];

export async function fetchProducts() {
  const response = await fetch(API_URL);
  return await response.json();
}

export function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function addToCart(product) {
  cart.push(product);
  saveCart();
}

export function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
}
