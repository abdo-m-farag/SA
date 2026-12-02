import { useRef, useState } from 'react';
import ProductImage, { FALLBACK_PRODUCT_IMAGE } from '../components/ProductImage';
import { CATEGORIES } from '../data/mockData';
import { formatEGP } from '../utils/validation';

const EMPTY_FORM = {
  name: '',
  category: CATEGORIES[0],
  price: '',
  description: '',
  image: FALLBACK_PRODUCT_IMAGE,
  stock: '',
};

function validateProductForm(form) {
  const missing = [];
  if (!form.name.trim()) missing.push('Name');
  if (!form.category.trim()) missing.push('Category');
  if (String(form.price).trim() === '') missing.push('Price');
  if (!form.description.trim()) missing.push('Description');
  if (!form.image.trim()) missing.push('Image');
  if (String(form.stock).trim() === '') missing.push('Quantity');

  if (missing.length > 0) {
    return `Please fill in all required fields: ${missing.join(', ')}.`;
  }

  const price = Number(form.price);
  if (!Number.isFinite(price) || price < 0) {
    return 'Price must be a valid non-negative number.';
  }

  const stock = Number(form.stock);
  if (!Number.isFinite(stock) || !Number.isInteger(stock) || stock < 0) {
    return 'Quantity must be a non-negative whole number.';
  }

  return '';
}

export default function AdminPage({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
}) {
  const searchInputRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState('idle'); // 'idle' | 'edit' | 'add'
  const [selectedId, setSelectedId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const filteredProducts = products.filter((product) => {
    const q = searchQuery.trim().toLowerCase();
    return !q || product.name.toLowerCase().includes(q);
  });

  const openAddForm = () => {
    setMode('add');
    setSelectedId(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setSuccessMessage('');
    setShowDeleteConfirm(false);
  };

  const openEditForm = (product) => {
    setMode('edit');
    setSelectedId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      description: product.description,
      image: product.image,
      stock: String(product.stock),
    });
    setFormError('');
    setSuccessMessage('');
    setShowDeleteConfirm(false);
  };

  const handleCancelForm = () => {
    setMode('idle');
    setSelectedId(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setShowDeleteConfirm(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const error = validateProductForm(form);
    if (error) {
      setFormError(error);
      return;
    }

    const payload = {
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      description: form.description.trim(),
      image: form.image.trim(),
      stock: Number(form.stock),
    };

    if (mode === 'add') {
      onAddProduct(payload);
      setSuccessMessage(`Product "${payload.name}" added successfully.`);
    } else if (mode === 'edit' && selectedId !== null) {
      onUpdateProduct(selectedId, payload);
      setSuccessMessage(`Product "${payload.name}" updated successfully.`);
    }

    setMode('idle');
    setSelectedId(null);
    setForm(EMPTY_FORM);
    setFormError('');
  };

  const handleConfirmDelete = () => {
    const target = products.find((p) => p.id === selectedId);
    onDeleteProduct(selectedId);
    setShowDeleteConfirm(false);
    setMode('idle');
    setSelectedId(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setSuccessMessage(
      target ? `Product "${target.name}" deleted successfully.` : 'Product deleted successfully.'
    );
  };

  const handleSearchAgain = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-sm font-extrabold text-white">
              IP
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              IronPulse Admin
            </span>
          </div>
          <button
            type="button"
            onClick={openAddForm}
            className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Add Product
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {successMessage && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
          >
            {successMessage}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Search & Product List */}
          <section className="space-y-4 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <label htmlFor="admin-search" className="mb-1.5 block text-sm font-medium text-slate-700">
                Search Products
              </label>
              <input
                ref={searchInputRef}
                id="admin-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by product name..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
                <p className="text-base font-semibold text-slate-800">No products found</p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleSearchAgain}
                    className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Search again
                  </button>
                  <button
                    type="button"
                    onClick={openAddForm}
                    className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    Add new product
                  </button>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white shadow-sm">
                {filteredProducts.map((product) => {
                  const isSelected = mode === 'edit' && selectedId === product.id;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => openEditForm(product)}
                      className={`flex w-full items-center justify-between gap-4 p-4 text-left transition hover:bg-slate-50 ${
                        isSelected ? 'bg-orange-50/70' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <ProductImage
                          src={product.image}
                          alt={product.name}
                          size="sm"
                        />
                        <div>
                          <h2 className="text-sm font-semibold text-slate-900">{product.name}</h2>
                          <p className="text-xs text-slate-500">
                            {product.category} · Stock: {product.stock}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-slate-900">
                        {formatEGP(product.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Add / Edit Form Panel */}
          <section className="lg:col-span-5">
            {mode === 'idle' ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
                <p className="text-sm text-slate-500">
                  Select a product from the list to edit or delete it, or click &quot;Add Product&quot;.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSave}
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                noValidate
              >
                <h2 className="text-lg font-bold text-slate-900">
                  {mode === 'add' ? 'Add Product' : 'Edit Product'}
                </h2>

                <div>
                  <label htmlFor="prod-name" className="mb-1 block text-sm font-medium text-slate-700">
                    Name
                  </label>
                  <input
                    id="prod-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (formError) setFormError('');
                    }}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prod-category"
                    className="mb-1 block text-sm font-medium text-slate-700"
                  >
                    Category
                  </label>
                  <select
                    id="prod-category"
                    value={form.category}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, category: e.target.value }));
                      if (formError) setFormError('');
                    }}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                  >
                    {CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="prod-price"
                      className="mb-1 block text-sm font-medium text-slate-700"
                    >
                      Price (EGP)
                    </label>
                    <input
                      id="prod-price"
                      type="text"
                      inputMode="decimal"
                      value={form.price}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, price: e.target.value }));
                        if (formError) setFormError('');
                      }}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="prod-stock"
                      className="mb-1 block text-sm font-medium text-slate-700"
                    >
                      {mode === 'add' ? 'Initial Quantity' : 'Quantity'}
                    </label>
                    <input
                      id="prod-stock"
                      type="text"
                      inputMode="numeric"
                      value={form.stock}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, stock: e.target.value }));
                        if (formError) setFormError('');
                      }}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="prod-image" className="mb-1 block text-sm font-medium text-slate-700">
                    Image Path
                  </label>
                  <input
                    id="prod-image"
                    type="text"
                    value={form.image}
                    placeholder="/images/products/whey-protein-chocolate.jpg"
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, image: e.target.value }));
                      if (formError) setFormError('');
                    }}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prod-description"
                    className="mb-1 block text-sm font-medium text-slate-700"
                  >
                    Description
                  </label>
                  <textarea
                    id="prod-description"
                    rows={3}
                    value={form.description}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, description: e.target.value }));
                      if (formError) setFormError('');
                    }}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    <p className="font-medium">{formError}</p>
                    <button
                      type="button"
                      onClick={handleCancelForm}
                      className="mt-2 rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                  </div>
                )}

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    className="rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    Save
                  </button>

                  {mode === 'edit' ? (
                    <button
                      type="button"
                      onClick={() => setShowDeleteConfirm(true)}
                      className="rounded-xl border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                    >
                      Delete
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleCancelForm}
                      className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            )}
          </section>
        </div>
      </main>

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900">Delete Product</h3>
            <p className="mt-2 text-sm text-slate-600">
              Are you sure you want to delete &quot;{form.name}&quot;?
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
