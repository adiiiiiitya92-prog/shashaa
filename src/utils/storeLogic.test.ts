import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import {
  addToCart,
  calculateCartTotals,
  filterAndSortProducts,
  formatPrice,
  generateOrderReference,
  removeFromCart,
  updateCartQuantity,
  validateCheckoutForm,
} from './storeLogic';

test('filterAndSortProducts filters by category and search query', () => {
  const tops = filterAndSortProducts(PRODUCTS, {
    category: 'Tops',
    searchQuery: '',
    sortBy: 'featured',
  });
  assert.equal(tops.length, 3);
  assert.ok(tops.every((item) => item.category === 'Tops'));

  const balloon = filterAndSortProducts(PRODUCTS, {
    category: 'All',
    searchQuery: 'balloon',
    sortBy: 'featured',
  });
  assert.equal(balloon.length, 1);
  assert.equal(balloon[0].id, 'blush-balloon-pant');
});

test('filterAndSortProducts sorts ascending and descending by price', () => {
  const asc = filterAndSortProducts(PRODUCTS, {
    category: 'All',
    searchQuery: '',
    sortBy: 'price-asc',
  });
  assert.ok(asc[0].priceInr <= asc[asc.length - 1].priceInr);

  const desc = filterAndSortProducts(PRODUCTS, {
    category: 'All',
    searchQuery: '',
    sortBy: 'price-desc',
  });
  assert.ok(desc[0].priceInr >= desc[desc.length - 1].priceInr);
});

test('cart operations add, merge by size, increment, decrement, and calculate shipping', () => {
  const pant = PRODUCTS[0]; // ₹2290
  let cart = addToCart([], pant, 'M');
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  // Adding same product + size merges quantity
  cart = addToCart(cart, pant, 'M');
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  // Adding same product with a different size creates a separate line item
  cart = addToCart(cart, pant, 'S');
  assert.equal(cart.length, 2);

  // Totals above free shipping threshold (₹2999) get ₹0 shipping
  const totalsFree = calculateCartTotals(cart);
  assert.equal(totalsFree.itemCount, 3);
  assert.equal(totalsFree.subtotalInr, 2290 * 3);
  assert.equal(totalsFree.shippingInr, 0);
  assert.equal(totalsFree.totalInr, 2290 * 3);

  // Decrement and remove leaves 1 item below threshold -> ₹180 shipping
  cart = removeFromCart(cart, pant.id, 'M');
  const totalsPaid = calculateCartTotals(cart);
  assert.equal(totalsPaid.itemCount, 1);
  assert.equal(totalsPaid.shippingInr, 180);
  assert.equal(totalsPaid.totalInr, 2290 + 180);

  // Decrementing to 0 removes the entry
  cart = updateCartQuantity(cart, pant.id, 'S', -1);
  assert.equal(cart.length, 0);
});

test('formatPrice renders INR, USD, and GBP accurately', () => {
  assert.equal(formatPrice(2290, 'INR'), '₹2,290');
  assert.equal(formatPrice(2000, 'USD'), '$24.00');
  assert.equal(formatPrice(2000, 'GBP'), '£19.00');
});

test('validateCheckoutForm rejects empty inputs and passes valid details', () => {
  const invalid = validateCheckoutForm({
    fullName: '',
    email: 'invalid-email',
    phone: '123',
    address: 'Short',
    postalCode: '12',
    paymentMethod: 'upi',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.address);
  assert.ok(invalid.errors.postalCode);

  const valid = validateCheckoutForm({
    fullName: 'Meera Kapoor',
    email: 'meera@example.com',
    phone: '+91 98765 43210',
    address: '14 Civil Lines, Jaipur, Rajasthan',
    postalCode: '302006',
    paymentMethod: 'cod',
  });
  assert.equal(valid.isValid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});

test('generateOrderReference formats concise order code', () => {
  assert.equal(generateOrderReference(1796024912345), 'SH-12345');
});
