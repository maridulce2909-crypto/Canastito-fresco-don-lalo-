// cart.js

// Carrito de compras
let cart = [];

/**
 * Agrega un producto al carrito
 * @param {string} name - Nombre del producto
 * @param {number} price - Precio del producto
 */
function addToCart(name, price) {
  cart.push({ name, price });
  renderCart();
}

/**
 * Renderiza el carrito en el DOM
 */
function renderCart() {
  const cartDiv = document.getElementById('cart');
  const cartList = document.getElementById('cart-items');
  const totalDiv = document.getElementById('cart-total');

  // Limpiar lista
  cartList.innerHTML = '';

  // Calcular total y añadir elementos
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} — $${item.price.toFixed(2)}`;
    cartList.appendChild(li);
    total += item.price;
  });

  totalDiv.textContent = `Total: $${total.toFixed(2)}`;

  // Mostrar carrito si tiene productos
  cartDiv.style.display = cart.length > 0 ? 'block' : 'none';
}

/**
 * Alterna la visibilidad del carrito
 */
function toggleCart() {
  const cartDiv = document.getElementById('cart');
  cartDiv.style.display = (cartDiv.style.display === 'block') ? 'none' : 'block';
}

/**
 * Cierra el carrito
 */
function closeCart() {
  document.getElementById('cart').style.display = 'none';
}
