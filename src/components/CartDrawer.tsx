import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { GarmentSize } from '../data/products';
import {
  calculateCartTotals,
  formatPrice,
  FREE_SHIPPING_THRESHOLD_INR,
  generateOrderReference,
  validateCheckoutForm,
  type CartItem,
  type CheckoutFormInput,
  type CurrencyCode,
} from '../utils/storeLogic';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  currency: CurrencyCode;
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: GarmentSize, delta: number) => void;
  onRemoveItem: (productId: string, size: GarmentSize) => void;
  onClearCart: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

interface ConfirmedReceipt {
  orderRef: string;
  customerName: string;
  email: string;
  paymentMethod: CheckoutFormInput['paymentMethod'];
  itemCount: number;
  totalInr: number;
}

const INITIAL_FORM: CheckoutFormInput = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  postalCode: '',
  paymentMethod: 'upi',
};

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cart,
  currency,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [form, setForm] = useState<CheckoutFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormInput, string>>>({});
  const [receipt, setReceipt] = useState<ConfirmedReceipt | null>(null);

  const totals = calculateCartTotals(cart);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && cart.length > 0) {
      setStep('bag');
    }
  }, [isOpen, step, cart.length]);

  if (!isOpen) return null;

  const handleFieldChange = (field: keyof CheckoutFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCheckoutSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateCheckoutForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const orderRef = generateOrderReference(Date.now());
    setReceipt({
      orderRef,
      customerName: form.fullName.trim(),
      email: form.email.trim(),
      paymentMethod: form.paymentMethod,
      itemCount: totals.itemCount,
      totalInr: totals.totalInr,
    });
    onClearCart();
    setForm(INITIAL_FORM);
    setErrors({});
    setStep('confirmed');
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setReceipt(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#3A2723]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={handleClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#69504A]/25 bg-[#F6ECE9] text-[#3A2723] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#69504A]/15 px-6 py-5 bg-[#FAF4F2]">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to shopping bag"
                className="flex h-9 w-9 items-center justify-center border border-[#69504A]/20 text-[#69504A] hover:bg-[#69504A] hover:text-[#FAF4F2] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="text-xl tracking-[0.12em] uppercase font-normal">
              <span className="font-script text-3xl normal-case mr-0.5">
                {step === 'bag' ? 'Y' : step === 'checkout' ? 'C' : 'O'}
              </span>
              <span className="italic">
                {step === 'bag'
                  ? `our Bag (${totals.itemCount})`
                  : step === 'checkout'
                    ? 'heckout Details'
                    : 'rder Confirmed'}
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 items-center justify-center border border-[#69504A]/20 text-[#3A2723] transition-colors hover:bg-[#69504A] hover:text-[#FAF4F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69504A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step 1: Bag Contents */}
        {step === 'bag' && (
          <>
            {cart.length > 0 && (
              <div className="border-b border-[#69504A]/15 bg-[#E8CFCB]/60 px-6 py-3.5">
                <p className="text-sm text-[#3A2723] tabular-lining">
                  {totals.remainingForFreeShippingInr === 0 ? (
                    <span>Complimentary insured shipping unlocked on your order.</span>
                  ) : (
                    <span>
                      Add{' '}
                      <strong className="font-semibold">
                        {formatPrice(totals.remainingForFreeShippingInr, currency)}
                      </strong>{' '}
                      more for complimentary shipping (above{' '}
                      {formatPrice(FREE_SHIPPING_THRESHOLD_INR, currency)}).
                    </span>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full bg-[#F6ECE9] overflow-hidden">
                  <div
                    className="h-full bg-[#69504A] transition-all duration-150"
                    style={{ width: `${totals.freeShippingProgressPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="h-10 w-10 text-[#69504A]/60" strokeWidth={1.25} />
                  <p className="mt-4 text-xl italic text-[#3A2723]">Your Shashaa bag is empty</p>
                  <p className="mt-1.5 text-sm text-[#69504A] max-w-xs">
                    Explore handcrafted cotton-linen silhouettes and muted cocoa pieces from The
                    Desi Dream Edit.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 border border-[#69504A] bg-[#69504A] px-6 py-2.5 text-sm tracking-[0.14em] uppercase text-[#FAF4F2] hover:bg-[#4F3A35] transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#69504A]/15" data-testid="cart-items-list">
                  {cart.map((item) => (
                    <li
                      key={`${item.productId}-${item.size}`}
                      className="flex gap-4 py-4 first:pt-0"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-24 w-20 shrink-0 object-cover object-top border border-[#69504A]/15 bg-[#E8CFCB]"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-base font-medium text-[#3A2723] leading-snug">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 text-xs tracking-[0.12em] uppercase text-[#69504A]">
                              Size {item.size}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.productId, item.size)}
                            aria-label={`Remove ${item.name} size ${item.size}`}
                            className="p-1.5 text-[#7C615A] hover:text-[#3A2723] transition-colors"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#69504A]/25 bg-[#FAF4F2]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.productId, item.size, -1)}
                              aria-label={`Decrease quantity of ${item.name} size ${item.size}`}
                              className="flex h-8 w-8 items-center justify-center text-[#3A2723] hover:bg-[#E8CFCB] transition-colors"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span
                              className="min-w-[2rem] text-center text-sm font-medium tabular-lining"
                              aria-label={`Quantity ${item.quantity}`}
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.productId, item.size, 1)}
                              aria-label={`Increase quantity of ${item.name} size ${item.size}`}
                              className="flex h-8 w-8 items-center justify-center text-[#3A2723] hover:bg-[#E8CFCB] transition-colors"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="text-base font-semibold text-[#3A2723] tabular-lining">
                            {formatPrice(item.priceInr * item.quantity, currency)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#69504A]/20 bg-[#FAF4F2] px-6 py-5 space-y-3 tabular-lining">
                <div className="flex items-center justify-between text-sm text-[#69504A]">
                  <span>Subtotal</span>
                  <span>{formatPrice(totals.subtotalInr, currency)}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-[#69504A]">
                  <span>Shipping</span>
                  <span>
                    {totals.shippingInr === 0
                      ? 'Complimentary'
                      : formatPrice(totals.shippingInr, currency)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#69504A]/15 pt-3 text-lg font-semibold text-[#3A2723]">
                  <span>Estimated Total</span>
                  <span data-testid="cart-total">{formatPrice(totals.totalInr, currency)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="mt-2 w-full bg-[#69504A] px-6 py-3.5 text-sm tracking-[0.16em] uppercase text-[#FAF4F2] transition-colors hover:bg-[#4F3A35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69504A]"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout Form */}
        {step === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            noValidate
            className="flex flex-1 flex-col overflow-y-auto"
          >
            <div className="flex-1 space-y-4 px-6 py-6">
              <div className="border border-[#69504A]/15 bg-[#FAF4F2] p-4 text-sm tabular-lining">
                <div className="flex items-center justify-between text-[#3A2723]">
                  <span>Order Summary ({totals.itemCount} items)</span>
                  <span className="font-semibold">{formatPrice(totals.totalInr, currency)}</span>
                </div>
                <p className="mt-1 text-xs italic text-[#69504A]">
                  Hand-packed in reusable muslin cloth pouches by Shashaa · Your Desi Dream.
                </p>
              </div>

              <div>
                <label
                  htmlFor="checkout-fullname"
                  className="block text-xs tracking-[0.14em] uppercase text-[#69504A]"
                >
                  Full Name
                </label>
                <input
                  id="checkout-fullname"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  placeholder="Ananya Sharma"
                  aria-invalid={Boolean(errors.fullName)}
                  className="mt-1.5 w-full border border-[#69504A]/25 bg-[#FAF4F2] px-3.5 py-2.5 text-base text-[#3A2723] placeholder:text-[#7C615A]/60 focus:border-[#69504A] focus:outline-none"
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1 text-xs text-[#8C2D23]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs tracking-[0.14em] uppercase text-[#69504A]"
                  >
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="ananya@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full border border-[#69504A]/25 bg-[#FAF4F2] px-3.5 py-2.5 text-base text-[#3A2723] placeholder:text-[#7C615A]/60 focus:border-[#69504A] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-[#8C2D23]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs tracking-[0.14em] uppercase text-[#69504A]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-1.5 w-full border border-[#69504A]/25 bg-[#FAF4F2] px-3.5 py-2.5 text-base text-[#3A2723] placeholder:text-[#7C615A]/60 focus:border-[#69504A] focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs text-[#8C2D23]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs tracking-[0.14em] uppercase text-[#69504A]"
                >
                  Delivery Address
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  value={form.address}
                  onChange={(e) => handleFieldChange('address', e.target.value)}
                  placeholder="House no., street, locality, city"
                  aria-invalid={Boolean(errors.address)}
                  className="mt-1.5 w-full border border-[#69504A]/25 bg-[#FAF4F2] px-3.5 py-2.5 text-base text-[#3A2723] placeholder:text-[#7C615A]/60 focus:border-[#69504A] focus:outline-none"
                />
                {errors.address && (
                  <p role="alert" className="mt-1 text-xs text-[#8C2D23]">
                    {errors.address}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-postal"
                  className="block text-xs tracking-[0.14em] uppercase text-[#69504A]"
                >
                  PIN / Postal Code
                </label>
                <input
                  id="checkout-postal"
                  type="text"
                  value={form.postalCode}
                  onChange={(e) => handleFieldChange('postalCode', e.target.value)}
                  placeholder="302006"
                  aria-invalid={Boolean(errors.postalCode)}
                  className="mt-1.5 w-full border border-[#69504A]/25 bg-[#FAF4F2] px-3.5 py-2.5 text-base text-[#3A2723] placeholder:text-[#7C615A]/60 focus:border-[#69504A] focus:outline-none"
                />
                {errors.postalCode && (
                  <p role="alert" className="mt-1 text-xs text-[#8C2D23]">
                    {errors.postalCode}
                  </p>
                )}
              </div>

              <fieldset className="pt-2">
                <legend className="text-xs tracking-[0.14em] uppercase text-[#69504A]">
                  Payment Method
                </legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[
                    { id: 'upi', label: 'UPI' },
                    { id: 'card', label: 'Card' },
                    { id: 'cod', label: 'Cash on Delivery' },
                  ].map((option) => {
                    const selected = form.paymentMethod === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() =>
                          handleFieldChange(
                            'paymentMethod',
                            option.id as CheckoutFormInput['paymentMethod']
                          )
                        }
                        aria-pressed={selected}
                        className={`border px-2 py-2.5 text-xs tracking-[0.06em] transition-colors whitespace-nowrap ${
                          selected
                            ? 'border-[#69504A] bg-[#69504A] text-[#FAF4F2]'
                            : 'border-[#69504A]/25 bg-[#FAF4F2] text-[#3A2723] hover:border-[#69504A]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="border-t border-[#69504A]/20 bg-[#FAF4F2] px-6 py-5">
              <button
                type="submit"
                className="w-full bg-[#69504A] px-6 py-3.5 text-sm tracking-[0.16em] uppercase text-[#FAF4F2] transition-colors hover:bg-[#4F3A35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69504A]"
              >
                Place Order · {formatPrice(totals.totalInr, currency)}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirmation Receipt */}
        {step === 'confirmed' && receipt && (
          <div className="flex flex-1 flex-col items-center justify-center px-8 py-10 text-center">
            <CheckCircle2 className="h-12 w-12 text-[#69504A]" strokeWidth={1.35} />
            <p className="mt-5 text-xs tracking-[0.18em] uppercase text-[#69504A]">
              Order Confirmed · Preparing Atelier Parcel
            </p>
            <h3 className="mt-2 text-3xl font-normal text-[#3A2723] tabular-lining">
              Order #{receipt.orderRef}
            </h3>
            <p className="mt-3 text-base italic text-[#69504A] leading-relaxed">
              Thank you, {receipt.customerName}. Your confirmation and tracking details have been
              sent to <span className="not-italic text-[#3A2723]">{receipt.email}</span>.
            </p>

            <dl className="mt-6 w-full border border-[#69504A]/20 bg-[#FAF4F2] p-5 text-left text-sm space-y-2.5 tabular-lining">
              <div className="flex justify-between">
                <dt className="text-[#69504A]">Garments</dt>
                <dd className="font-medium text-[#3A2723]">{receipt.itemCount} pieces</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#69504A]">Payment</dt>
                <dd className="font-medium text-[#3A2723] uppercase">{receipt.paymentMethod}</dd>
              </div>
              <div className="flex justify-between border-t border-[#69504A]/15 pt-2.5 text-base font-semibold">
                <dt className="text-[#3A2723]">Total Paid</dt>
                <dd className="text-[#3A2723]">{formatPrice(receipt.totalInr, currency)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleClose}
              className="mt-8 w-full bg-[#69504A] px-6 py-3 text-sm tracking-[0.16em] uppercase text-[#FAF4F2] hover:bg-[#4F3A35] transition-colors"
            >
              Return to Storefront
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
