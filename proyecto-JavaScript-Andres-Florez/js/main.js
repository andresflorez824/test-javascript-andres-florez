import { fetchProducts } from "./datos.js";
import { renderProducts, renderCart } from "./interfaz.js";

let allProducts = [];
let currentPage = 1;
const productsPerPage = 6;

function renderPaginatedProducts(products, page) {
  const start = (page - 1) * productsPerPage;
  const end = start + productsPerPage;
  const paginatedProducts = products.slice(start, end);
  renderProducts(paginatedProducts);
  renderPaginationControls(products.length, page);
}

function renderPaginationControls(totalProducts, page) {
  const totalPages = Math.ceil(totalProducts / productsPerPage);
  const paginationContainer = document.getElementById("pagination");
  paginationContainer.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    const button = document.createElement("button");
    button.textContent = i;
    button.disabled = i === page;
    button.addEventListener("click", () => {
      currentPage = i;
      renderPaginatedProducts(allProducts, currentPage);
    });
    paginationContainer.appendChild(button);
  }
}

// Inicio
async function init() {
  allProducts = await fetchProducts();
  renderPaginatedProducts(allProducts, currentPage);
  renderCart();
}

init();

// Búsqueda
document.getElementById("search").addEventListener("input", e => {
  const text = e.target.value.toLowerCase();
  const filtered = allProducts.filter(p =>
    p.title.toLowerCase().includes(text)
  );
  currentPage = 1;
  renderPaginatedProducts(filtered, currentPage);
});

document.getElementById("sort").addEventListener("change", e => {
  let sorted = [...allProducts];

  if (e.target.value === "price-asc") {
    sorted.sort((a, b) => a.price - b.price);
  }

  if (e.target.value === "price-desc") {
    sorted.sort((a, b) => b.price - a.price);
  }

  if (e.target.value === "az") {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (e.target.value === "za") {
    sorted.sort((a, b) => b.title.localeCompare(a.title));
  }

  currentPage = 1; 
  renderPaginatedProducts(sorted, currentPage);
});


