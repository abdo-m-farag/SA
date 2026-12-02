import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CustomerHeader from '../components/CustomerHeader';
import { formatEGP } from '../utils/validation';

export default function CheckoutPage({ products, cart, cartCount, onConfirmOrder }) {
  const navigate = useNavigate();

  const [step, setStep] = useState('details'); // 'details' | 'summary' | 'confirmed'
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [validationError, setValidationError] = useState('');
  const [confirmedOrderId, setConfirmedOrderId] = useState('');

  const orderItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return {
        productId: product.id,
        name: product.name,
        quantity: item.quantity,
        price: product.price,
      };
    })
    .filter(Boolean);

  const grandTotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleReviewOrder = (e) => {
    e.preventDefault();
    const issues = [];

    if (!name.trim()) {
      issues.push('Name (missing)');
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      issues.push('Phone number (missing)');
    } else if (!/^[0-9+\-\s()]+$/.test(phone.trim()) || digitsOnly.length < 7) {
      issues.push('Phone number (invalid)');
    }

    if (!address.trim()) {
      issues.push('Address (missing)');
    }

    if (issues.length > 0) {
      setValidationError(`Please fix the following fields: ${issues.join(', ')}.`);
      return;
    }

    setValidationError('');
    setStep('summary');
  };

  const handleConfirmOrder = () => {
    const orderNumber = onConfirmOrder({
      customerName: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      items: orderItems,
      total: grandTotal,
    });
    setConfirmedOrderId(orderNumber);
    setStep('confirmed');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <CustomerHeader cartCount={cartCount} />

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h1 className="mb-6 text-2xl font-bold tracking-tight text-slate-900">Checkout</h1>

        {step !== 'confirmed' && orderItems.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
            <p className="text-base font-semibold text-slate-800">Your cart is empty</p>
            <Link
              to="/catalog"
              className="mt-4 inline-block rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Continue shopping
            </Link>
          </div>
        ) : step === 'details' ? (
          <form
            onSubmit={handleReviewOrder}
            className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            noValidate
          >
            <h2 className="text-lg font-semibold text-slate-900">Delivery Details</h2>

            <div>
              <label htmlFor="checkout-name" className="mb-1.5 block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <input
                id="checkout-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <div>
              <label htmlFor="checkout-phone" className="mb-1.5 block text-sm font-medium text-slate-700">
                Phone Number
              </label>
              <input
                id="checkout-phone"
                type="text"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="e.g. 01012345678"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <div>
              <label htmlFor="checkout-address" className="mb-1.5 block text-sm font-medium text-slate-700">
                Delivery Address
              </label>
              <textarea
                id="checkout-address"
                rows={3}
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="Street, area, city"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            {validationError && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
              >
                {validationError}
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Continue
              </button>
              <button
                type="button"
                onClick={() => navigate('/cart')}
                className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : step === 'summary' ? (
          <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-lg font-semibold text-slate-900">Order Summary</h2>

            <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
              <p>
                <span className="font-semibold text-slate-900">Name:</span> {name}
              </p>
              <p className="mt-1">
                <span className="font-semibold text-slate-900">Phone:</span> {phone}
              </p>
              <p className="mt-1">
                <span className="font-semibold text-slate-900">Address:</span> {address}
              </p>
            </div>

            <div className="divide-y divide-slate-100 border-t border-b border-slate-100">
              {orderItems.map((item) => (
                <div key={item.productId} className="flex items-center justify-between py-3 text-sm">
                  <span className="text-slate-700">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-semibold text-slate-900">
                    {formatEGP(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-base font-semibold text-slate-700">Grand Total</span>
              <span className="text-xl font-extrabold text-slate-900">{formatEGP(grandTotal)}</span>
            </div>

            <div className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-800">
              Payment: Cash on delivery
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleConfirmOrder}
                className="rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Confirm Order
              </button>
              <button
                type="button"
                onClick={() => setStep('details')}
                className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Edit Details
              </button>
              <button
                type="button"
                onClick={() => navigate('/cart')}
                className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-xl font-bold text-emerald-700">
              ✓
            </div>
            <h2 className="text-xl font-bold text-slate-900">Order Confirmed</h2>
            <p className="mt-2 text-sm text-slate-600">
              Your order number is{' '}
              <span className="font-bold text-slate-900">{confirmedOrderId}</span>.
            </p>
            <p className="mt-1 text-sm text-slate-500">Payment: Cash on delivery</p>
            <Link
              to="/catalog"
              className="mt-6 inline-block rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Continue shopping
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
