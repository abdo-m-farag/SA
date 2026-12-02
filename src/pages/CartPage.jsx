import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CustomerHeader from '../components/CustomerHeader';
import ProductPlaceholder from '../components/ProductPlaceholder';
import { formatEGP, validateQuantity } from '../utils/validation';

export default function CartPage({
  products,
  cart,
  cartCount,
  onUpdateQuantity,
  onRemoveItem,
}) {
  const navigate = useNavigate();
  const firstQtyRef = useRef(null);

  const [draftQuantities, setDraftQuantities] = useState({});
  const [itemErrors, setItemErrors] = useState({});

  useEffect(() => {
    const initialDrafts = {};
    cart.forEach((item) => {
      initialDrafts[item.productId] = String(item.quantity);
    });
    setDraftQuantities(initialDrafts);
  }, [cart]);

  const enrichedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return {
        ...item,
        product,
        lineTotal: product.price * item.quantity,
      };
    })
    .filter(Boolean);

  const grandTotal = enrichedItems.reduce((sum, item) => sum + item.lineTotal, 0);

  const handleUpdate = (item) => {
    const rawValue = draftQuantities[item.productId] ?? '';
    const validation = validateQuantity(rawValue, item.product.stock);

    if (!validation.valid) {
      setItemErrors((prev) => ({
        ...prev,
        [item.productId]: {
          reason: validation.reason,
          message: validation.message,
        },
      }));
      return;
    }

    setItemErrors((prev) => {
      const next = { ...prev };
      delete next[item.productId];
      return next;
    });
    onUpdateQuantity(item.productId, validation.quantity);
  };

  const handleChangeQuantity = (item) => {
    setDraftQuantities((prev) => ({
      ...prev,
      [item.productId]: String(item.product.stock),
    }));
    setItemErrors((prev) => {
      const next = { ...prev };
      delete next[item.productId];
      return next;
    });
  };

  const handleCancelError = (item) => {
    setDraftQuantities((prev) => ({
      ...prev,
      [item.productId]: String(item.quantity),
    }));
    setItemErrors((prev) => {
      const next = { ...prev };
      delete next[item.productId];
      return next;
    });
  };

  const handleEditCart = () => {
    firstQtyRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <CustomerHeader cartCount={cartCount} />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Your Cart</h1>
          <Link
            to="/catalog"
            className="text-sm font-semibold text-slate-600 hover:text-orange-600"
          >
            ← Back to Catalog
          </Link>
        </div>

        {enrichedItems.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
            <p className="text-base font-semibold text-slate-800">Your cart is empty</p>
            <Link
              to="/catalog"
              className="mt-4 inline-block rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white shadow-sm">
              {enrichedItems.map((item, index) => {
                const err = itemErrors[item.productId];
                return (
                  <div key={item.productId} className="p-5 sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                        <ProductPlaceholder
                          image={item.product.image}
                          category={item.product.category}
                          size="sm"
                        />
                        <div>
                          <h2 className="text-base font-semibold text-slate-900">
                            {item.product.name}
                          </h2>
                          <p className="mt-0.5 text-sm text-slate-500">
                            Unit price: {formatEGP(item.product.price)} · Qty: {item.quantity}
                          </p>
                          <p className="mt-1 text-sm font-bold text-slate-900">
                            Total: {formatEGP(item.lineTotal)}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          ref={index === 0 ? firstQtyRef : undefined}
                          type="text"
                          inputMode="numeric"
                          aria-label={`Quantity for ${item.product.name}`}
                          value={draftQuantities[item.productId] ?? String(item.quantity)}
                          onChange={(e) => {
                            setDraftQuantities((prev) => ({
                              ...prev,
                              [item.productId]: e.target.value,
                            }));
                            if (err) {
                              setItemErrors((prev) => {
                                const next = { ...prev };
                                delete next[item.productId];
                                return next;
                              });
                            }
                          }}
                          className="w-20 rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                        />
                        <button
                          type="button"
                          onClick={() => handleUpdate(item)}
                          className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                        >
                          Update
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId)}
                          className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    {err && (
                      <div
                        role="alert"
                        className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                      >
                        <p className="font-medium">{err.message}</p>
                        {err.reason === 'stock' && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.product.stock > 0 && (
                              <button
                                type="button"
                                onClick={() => handleChangeQuantity(item)}
                                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                              >
                                Change quantity
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleCancelError(item)}
                              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
              <div>
                <p className="text-sm text-slate-500">Grand Total</p>
                <p className="text-2xl font-extrabold text-slate-900">{formatEGP(grandTotal)}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleEditCart}
                  className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Edit Cart
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
