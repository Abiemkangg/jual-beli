export function getOrders() {
  return JSON.parse(localStorage.getItem('frozenFreshOrders') || '[]')
}

export function saveOrder(orderData) {
  const orders = getOrders()
  const newOrder = {
    id: `FF${Date.now()}`,
    date: new Date().toISOString(),
    status: 'pending', // pending, processing, completed, cancelled
    delivered: false, // delivery status
    rating: 0, // customer rating (0-5)
    ...orderData,
  }
  orders.unshift(newOrder)
  localStorage.setItem('frozenFreshOrders', JSON.stringify(orders))
  return newOrder
}

export function getOrderById(orderId) {
  const orders = getOrders()
  return orders.find((order) => order.id === orderId)
}

export function updateOrderStatus(orderId, status) {
  const orders = getOrders()
  const order = orders.find((o) => o.id === orderId)
  if (order) {
    order.status = status
    localStorage.setItem('frozenFreshOrders', JSON.stringify(orders))
  }
  return order
}
