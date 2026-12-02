import { useState } from 'react';
import { formatEGP } from '../utils/validation';

export default function InventoryPage({ pendingOrders, onPrepareOrder }) {
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const selectedOrder = pendingOrders.find((order) => order.id === selectedOrderId) || null;

  const handleSelectOrder = (order) => {
    setSelectedOrderId(order.id);
    setCheckedItems({});
    setSuccessMessage('');
  };

  const handleToggleItem = (productId) => {
    setCheckedItems((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }));
  };

  const allChecked =
    selectedOrder !== null &&
    selectedOrder.items.length > 0 &&
    selectedOrder.items.every((item) => Boolean(checkedItems[item.productId]));

  const handlePrepareOrder = () => {
    if (!selectedOrder || !allChecked) return;
    const preparedId = selectedOrder.id;
    onPrepareOrder(preparedId);
    setSelectedOrderId(null);
    setCheckedItems({});
    setSuccessMessage(`Order ${preparedId} prepared successfully.`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-4 sm:px-6">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-sm font-extrabold text-white">
            IP
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Inventory Owner — Pending Orders
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {successMessage && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
          >
            {successMessage}
          </div>
        )}

        {selectedOrder ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h1 className="text-xl font-bold text-slate-900">{selectedOrder.id}</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Customer: {selectedOrder.customerName}
                </p>
              </div>
              <span className="text-base font-bold text-slate-900">
                {formatEGP(selectedOrder.total)}
              </span>
            </div>

            <div className="space-y-3">
              {selectedOrder.items.map((item) => (
                <label
                  key={item.productId}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-4 py-3 transition hover:bg-slate-50"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={Boolean(checkedItems[item.productId])}
                      onChange={() => handleToggleItem(item.productId)}
                      className="h-4 w-4 rounded border-slate-300 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="text-sm font-semibold text-slate-900">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium text-slate-600">Qty: {item.quantity}</span>
                </label>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedOrderId(null);
                  setCheckedItems({});
                }}
                className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Back
              </button>
              <button
                type="button"
                disabled={!allChecked}
                onClick={handlePrepareOrder}
                className="rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Prepare Order
              </button>
            </div>
          </div>
        ) : pendingOrders.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
            <p className="text-base font-semibold text-slate-800">No pending orders</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingOrders.map((order) => (
              <button
                key={order.id}
                type="button"
                onClick={() => handleSelectOrder(order)}
                className="flex w-full flex-col justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-orange-300 hover:shadow-md sm:flex-row sm:items-center"
              >
                <div>
                  <h2 className="text-base font-bold text-slate-900">{order.id}</h2>
                  <p className="mt-0.5 text-sm text-slate-600">{order.customerName}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                  </p>
                </div>
                <span className="text-base font-bold text-orange-600">
                  {formatEGP(order.total)}
                </span>
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
