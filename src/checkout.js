// Checkout payload shaping for the demo shop.
function normalizeEmail(order) {
  const email = order && order.customer && order.customer.email;
  if (!email) throw new Error('customer email is required');
  return email.trim().toLowerCase();
}
function buildCheckout(order) {
  return { email: normalizeEmail(order), items: order.items || [], total: (order.items || []).reduce((s, i) => s + i.price * i.qty, 0) };
}
module.exports = { normalizeEmail, buildCheckout };
