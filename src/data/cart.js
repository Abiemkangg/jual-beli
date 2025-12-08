export function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]")
}

export function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart))
}

export function addToCart(product) {
  const cart = getCart()

  const existing = cart.find(item => item.id === product.id)

  if (existing) {
    existing.qty += 1
  } else {
    cart.push({ ...product, qty: 1 })
  }

  saveCart(cart)
}

export function removeFromCart(id) {
  let cart = getCart()
  cart = cart.filter(item => item.id !== id)
  saveCart(cart)
}

export function increaseQty(id) {
  const cart = getCart()
  const item = cart.find(i => i.id === id)
  if (item) item.qty++
  saveCart(cart)
}

export function decreaseQty(id) {
  const cart = getCart()
  const item = cart.find(i => i.id === id)
  if (item && item.qty > 1) {
    item.qty--
  }
  saveCart(cart)
}

export function getTotalPrice() {
  const cart = getCart()
  return cart.reduce((sum, item) => sum + (item.qty * item.price), 0)
}

export function getCartCount() {
  const cart = getCart()
  return cart.reduce((sum, item) => sum + item.qty, 0)
}

