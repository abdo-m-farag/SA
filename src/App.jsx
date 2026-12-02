import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import {
  INITIAL_ACCOUNTS,
  INITIAL_PENDING_ORDERS,
  INITIAL_PREPARED_ORDERS,
  INITIAL_PRODUCTS,
} from './data/mockData';
import AdminPage from './pages/AdminPage';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import CheckoutPage from './pages/CheckoutPage';
import DeliveryPage from './pages/DeliveryPage';
import InventoryPage from './pages/InventoryPage';
import LoginPage from './pages/LoginPage';
import ProductDetailPage from './pages/ProductDetailPage';
import RegisterPage from './pages/RegisterPage';

export default function App() {
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [pendingOrders, setPendingOrders] = useState(INITIAL_PENDING_ORDERS);
  const [preparedOrders, setPreparedOrders] = useState(INITIAL_PREPARED_ORDERS);
  const [nextOrderNumber, setNextOrderNumber] = useState(1007);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleRegister = (newAccount) => {
    setAccounts((prev) => [...prev, newAccount]);
  };

  const handleAddToCart = (productId, quantity) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, quantity }];
    });
  };

  const handleUpdateCartQuantity = (productId, quantity) => {
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleConfirmOrder = (orderDetails) => {
    const orderId = `ORD-${nextOrderNumber}`;
    setNextOrderNumber((prev) => prev + 1);
    setPendingOrders((prev) => [...prev, { id: orderId, ...orderDetails }]);
    setCart([]);
    return orderId;
  };

  const handleAddProduct = (payload) => {
    const nextId =
      products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
    setProducts((prev) => [...prev, { id: nextId, ...payload }]);
  };

  const handleUpdateProduct = (productId, payload) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...payload } : p))
    );
  };

  const handleDeleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handlePrepareOrder = (orderId) => {
    const target = pendingOrders.find((order) => order.id === orderId);
    setPendingOrders((prev) => prev.filter((order) => order.id !== orderId));
    if (target) {
      setPreparedOrders((prev) => [...prev, target]);
    }
  };

  const handleMarkDelivered = (orderId) => {
    setPreparedOrders((prev) => prev.filter((order) => order.id !== orderId));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage accounts={accounts} />} />
        <Route
          path="/register"
          element={<RegisterPage accounts={accounts} onRegister={handleRegister} />}
        />
        <Route
          path="/catalog"
          element={<CatalogPage products={products} cartCount={cartCount} />}
        />
        <Route
          path="/product/:id"
          element={
            <ProductDetailPage
              products={products}
              cart={cart}
              cartCount={cartCount}
              onAddToCart={handleAddToCart}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              products={products}
              cart={cart}
              cartCount={cartCount}
              onUpdateQuantity={handleUpdateCartQuantity}
              onRemoveItem={handleRemoveCartItem}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <CheckoutPage
              products={products}
              cart={cart}
              cartCount={cartCount}
              onConfirmOrder={handleConfirmOrder}
            />
          }
        />
        <Route
          path="/admin"
          element={
            <AdminPage
              products={products}
              onAddProduct={handleAddProduct}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
            />
          }
        />
        <Route
          path="/inventory"
          element={
            <InventoryPage
              pendingOrders={pendingOrders}
              onPrepareOrder={handlePrepareOrder}
            />
          }
        />
        <Route
          path="/delivery"
          element={
            <DeliveryPage
              preparedOrders={preparedOrders}
              onMarkDelivered={handleMarkDelivered}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
