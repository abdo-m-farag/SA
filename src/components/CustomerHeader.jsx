import { Link } from 'react-router-dom';

export default function CustomerHeader({ cartCount }) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          to="/catalog"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-sm font-extrabold text-white">
            IP
          </span>
          <span>IronPulse</span>
        </Link>

        <Link
          to="/cart"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
        >
          <span>Cart</span>
          <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-orange-500 px-1.5 py-0.5 text-xs font-bold text-white">
            {cartCount}
          </span>
        </Link>
      </div>
    </header>
  );
}
