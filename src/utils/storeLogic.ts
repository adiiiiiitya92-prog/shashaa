import type { GarmentSize, Product, ProductCategory } from '../data/products';

export type CurrencyCode = 'INR' | 'USD' | 'GBP';
export type SortOption = 'featured' | 'price-asc' | 'price-desc';
export type CategoryFilter = 'All' | ProductCategory;

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  size: GarmentSize;
  priceInr: number;
  quantity: number;
}

export interface CheckoutFormInput {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  postalCode: string;
  paymentMethod: 'upi' | 'card' | 'cod';
}

export interface CheckoutValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof CheckoutFormInput, string>>;
}

export const FREE_SHIPPING_THRESHOLD_INR = 2999;
export const STANDARD_SHIPPING_INR = 180;

const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number; decimals: number }> = {
  INR: { symbol: '₹', rate: 1, decimals: 0 },
  USD: { symbol: '$', rate: 0.012, decimals: 2 },
  GBP: { symbol: '£', rate: 0.0095, decimals: 2 },
};

export function formatPrice(amountInr: number, currency: CurrencyCode): string {
  const { symbol, rate, decimals } = CURRENCY_RATES[currency];
  const converted = amountInr * rate;
  if (decimals === 0) {
    return `${symbol}${Math.round(converted).toLocaleString('en-IN')}`;
  }
  return `${symbol}${converted.toFixed(decimals)}`;
}

export function filterAndSortProducts(
  products: Product[],
  options: {
    category: CategoryFilter;
    searchQuery: string;
    sortBy: SortOption;
    readyToShipOnly?: boolean;
  }
): Product[] {
  const query = options.searchQuery.trim().toLowerCase();

  const filtered = products.filter((item) => {
    if (options.category !== 'All' && item.category !== options.category) {
      return false;
    }
    if (options.readyToShipOnly && !item.readyToShip) {
      return false;
    }
    if (!query) {
      return true;
    }
    const haystack = `${item.name} ${item.subtitle} ${item.category} ${item.fabric} ${item.collection}`.toLowerCase();
    return haystack.includes(query);
  });

  if (options.sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => a.priceInr - b.priceInr);
  }
  if (options.sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => b.priceInr - a.priceInr);
  }
  return filtered;
}

export function addToCart(
  cart: CartItem[],
  product: Product,
  size: GarmentSize,
  quantity = 1
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity));
  const existingIndex = cart.findIndex(
    (entry) => entry.productId === product.id && entry.size === size
  );

  if (existingIndex >= 0) {
    return cart.map((entry, idx) =>
      idx === existingIndex ? { ...entry, quantity: entry.quantity + safeQty } : entry
    );
  }

  return [
    ...cart,
    {
      productId: product.id,
      name: product.name,
      image: product.image,
      size,
      priceInr: product.priceInr,
      quantity: safeQty,
    },
  ];
}

export function updateCartQuantity(
  cart: CartItem[],
  productId: string,
  size: GarmentSize,
  delta: number
): CartItem[] {
  return cart
    .map((entry) => {
      if (entry.productId === productId && entry.size === size) {
        return { ...entry, quantity: entry.quantity + delta };
      }
      return entry;
    })
    .filter((entry) => entry.quantity > 0);
}

export function removeFromCart(
  cart: CartItem[],
  productId: string,
  size: GarmentSize
): CartItem[] {
  return cart.filter((entry) => !(entry.productId === productId && entry.size === size));
}

export function calculateCartTotals(cart: CartItem[]): {
  itemCount: number;
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  remainingForFreeShippingInr: number;
  freeShippingProgressPct: number;
} {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalInr = cart.reduce((sum, item) => sum + item.priceInr * item.quantity, 0);
  const shippingInr =
    subtotalInr === 0 || subtotalInr >= FREE_SHIPPING_THRESHOLD_INR ? 0 : STANDARD_SHIPPING_INR;
  const totalInr = subtotalInr + shippingInr;
  const remainingForFreeShippingInr = Math.max(0, FREE_SHIPPING_THRESHOLD_INR - subtotalInr);
  const freeShippingProgressPct = Math.min(
    100,
    Math.round((subtotalInr / FREE_SHIPPING_THRESHOLD_INR) * 100)
  );

  return {
    itemCount,
    subtotalInr,
    shippingInr,
    totalInr,
    remainingForFreeShippingInr,
    freeShippingProgressPct,
  };
}

export function validateCheckoutForm(input: CheckoutFormInput): CheckoutValidationResult {
  const errors: Partial<Record<keyof CheckoutFormInput, string>> = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = input.phone.replace(/\D/g, '');
  if (digitsOnly.length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  if (input.address.trim().length < 8) {
    errors.address = 'Please provide a complete delivery address.';
  }

  if (input.postalCode.trim().length < 5) {
    errors.postalCode = 'Please enter a valid postal or PIN code.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateOrderReference(seedTimestamp: number): string {
  const suffix = String(seedTimestamp).slice(-5);
  return `SH-${suffix}`;
}
