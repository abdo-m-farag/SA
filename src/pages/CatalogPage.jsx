import { useState } from 'react';
import { Link } from 'react-router-dom';
import CustomerHeader from '../components/CustomerHeader';
import ProductImage from '../components/ProductImage';
import { CATEGORIES } from '../data/mockData';
import { formatEGP } from '../utils/validation';

function getAvailabilityBadge(stock) {
  if (stock <= 0) {
    return {
      label: 'Out of Stock',
      className: 'bg-red-50 text-red-700 border-red-200',
    };
  }
  if (stock <= 3) {
    return {
      label: `Only ${stock} left`,
      className: 'bg-amber-50 text-amber-700 border-amber-200',
    };
  }
  return {
    label: 'In Stock',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };
}

export default function CatalogPage({ products, cartCount }) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [keyword, setKeyword] = useState('');
  const [appliedCategory, setAppliedCategory] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [showCategoryList, setShowCategoryList] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setAppliedCategory(selectedCategory);
    setAppliedKeyword(keyword.trim());
    setShowCategoryList(false);
  };

  const handleQuickCategorySelect = (category) => {
    setSelectedCategory(category);
    setAppliedCategory(category);
    setAppliedKeyword(keyword.trim());
    setShowCategoryList(false);
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory = !appliedCategory || product.category === appliedCategory;
    const matchesKeyword =
      !appliedKeyword ||
      product.name.toLowerCase().includes(appliedKeyword.toLowerCase()) ||
      product.description.toLowerCase().includes(appliedKeyword.toLowerCase());
    return matchesCategory && matchesKeyword;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <CustomerHeader cartCount={cartCount} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Gym Supplies Catalog
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Browse supplements, equipment, and workout accessories.
          </p>
        </div>

        {/* Search Bar */}
        <section className="mb-8">
          <form
            onSubmit={handleSearch}
            onClick={() => setShowCategoryList(true)}
            className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <select
                aria-label="Category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 sm:w-56"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={keyword}
                onFocus={() => setShowCategoryList(true)}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search products by keyword..."
                className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
              />

              <button
                type="submit"
                className="rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Search
              </button>
            </div>

            {showCategoryList && (
              <div className="mt-3 border-t border-slate-100 pt-3">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleQuickCategorySelect('');
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      selectedCategory === ''
                        ? 'bg-orange-500 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    All Products
                  </button>
                  {CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuickCategorySelect(category);
                      }}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        selectedCategory === category
                          ? 'bg-orange-500 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </form>
        </section>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
            <p className="text-base font-semibold text-slate-800">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => {
              const badge = getAvailabilityBadge(product.stock);
              return (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
                >
                  <ProductImage src={product.image} alt={product.name} size="md" />

                  <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-slate-400">{product.category}</p>
                      <h2 className="mt-1 line-clamp-2 min-h-[2.75rem] text-sm font-semibold leading-snug text-slate-900 group-hover:text-orange-600 sm:text-base">
                        {product.name}
                      </h2>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <span className="text-sm font-bold text-slate-900 sm:text-base">
                        {formatEGP(product.price)}
                      </span>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
