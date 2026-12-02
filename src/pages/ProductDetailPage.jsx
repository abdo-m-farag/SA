import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CustomerHeader from '../components/CustomerHeader';
import ProductPlaceholder from '../components/ProductPlaceholder';
import { formatEGP, validateQuantity } from '../utils/validation';

export default function ProductDetailPage({ products, cart, cartCount, onAddToCart }) {
  const { id } = useParams();
  const product = products.find((item) => String(item.id) === id);
  const quantityInputRef = useRef(null);

  const [quantityInput, setQuantityInput] = useState('1');
  const [errorState, setErrorState] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50">
        <CustomerHeader cartCount={cartCount} />
        <main className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-10 shadow-sm">
            <p className="text-base font-semibold text-slate-800">Product not found</p>
            <Link
              to="/catalog"
              className="mt-4 inline-block text-sm font-semibold text-orange-600 hover:text-orange-700"
            >
              Back to Catalog
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const cartItem = cart.find((item) => item.productId === product.id);
  const alreadyInCart = cartItem ? cartItem.quantity : 0;
  const remainingStock = Math.max(0, product.stock - alreadyInCart);

  const handleAddToCart = (e) => {
    e.preventDefault();
    setSuccessMessage('');

    const validation = validateQuantity(quantityInput, remainingStock);
    if (!validation.valid) {
      const stockMessage =
        validation.reason === 'stock' && alreadyInCart > 0
          ? `Only ${product.stock} available in stock (${alreadyInCart} already in your cart).`
          : validation.message;

      setErrorState({
        reason: validation.reason,
        message: stockMessage,
      });
      return;
    }

    setErrorState(null);
    onAddToCart(product.id, validation.quantity);
    setSuccessMessage(`Added ${validation.quantity} × ${product.name} to cart.`);
  };

  const handleChangeQuantity = () => {
    setErrorState(null);
    setQuantityInput(remainingStock > 0 ? String(remainingStock) : '1');
    quantityInputRef.current?.focus();
  };

  const handleCancelError = () => {
    setErrorState(null);
    setQuantityInput('1');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <CustomerHeader cartCount={cartCount} />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <Link
          to="/catalog"
          className="mb-6 inline-flex items-center text-sm font-semibold text-slate-600 hover:text-orange-600"
        >
          ← Back to Catalog
        </Link>

        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
          <ProductPlaceholder image={product.image} category={product.category} size="lg" />

          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">
                {product.category}
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                {product.name}
              </h1>
              <p className="mt-3 text-2xl font-extrabold text-slate-900">
                {formatEGP(product.price)}
              </p>

              <div className="mt-3">
                {product.stock > 0 ? (
                  <span
                    className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                      product.stock <= 3
                        ? 'border-amber-200 bg-amber-50 text-amber-700'
                        : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    In Stock ({product.stock} available)
                  </span>
                ) : (
                  <span className="inline-block rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                    Out of Stock
                  </span>
                )}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600">{product.description}</p>
            </div>

            <form onSubmit={handleAddToCart} className="mt-6 space-y-4 border-t border-slate-100 pt-6">
              <div>
                <label
                  htmlFor="product-quantity"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Quantity
                </label>
                <div className="flex gap-3">
                  <input
                    ref={quantityInputRef}
                    id="product-quantity"
                    type="text"
                    inputMode="numeric"
                    value={quantityInput}
                    onChange={(e) => {
                      setQuantityInput(e.target.value);
                      if (errorState) setErrorState(null);
                      if (successMessage) setSuccessMessage('');
                    }}
                    className="w-28 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                  />
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              {errorState && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  <p className="font-medium">{errorState.message}</p>
                  {errorState.reason === 'stock' && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {remainingStock > 0 && (
                        <button
                          type="button"
                          onClick={handleChangeQuantity}
                          className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                        >
                          Change quantity
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleCancelError}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              )}

              {successMessage && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
                >
                  {successMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
