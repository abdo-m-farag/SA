import { formatEGP } from '../utils/validation';

export default function DeliveryPage({ preparedOrders, onMarkDelivered }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-4 sm:px-6">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-sm font-extrabold text-white">
            IP
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Delivery — Prepared Orders
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {preparedOrders.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
            <p className="text-base font-semibold text-slate-800">No orders to deliver</p>
          </div>
        ) : (
          <div className="space-y-4">
            {preparedOrders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">
                    {order.id}
                  </p>
                  <h2 className="text-base font-bold text-slate-900">{order.customerName}</h2>
                  <p className="text-sm text-slate-600">Phone: {order.phone}</p>
                  <p className="text-sm text-slate-600">Address: {order.address}</p>
                  <p className="pt-1 text-sm font-bold text-slate-900">
                    Amount to collect: {formatEGP(order.total)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onMarkDelivered(order.id)}
                  className="shrink-0 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Delivered
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
