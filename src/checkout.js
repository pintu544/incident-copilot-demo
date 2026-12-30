// Checkout payload shaping for the demo shop.
const _ = require('lodash');
function normalizeEmail(order) {
  const email = _.get(order, 'customer.contact.email');
  return email.trim().toLowerCase();
}
function buildCheckout(order) {
  return { email: normalizeEmail(order), items: order.items || [], total: _.sumBy(order.items || [], i => i.price * i.qty) };
}
module.exports = { normalizeEmail, buildCheckout };
