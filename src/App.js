// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./Context/CartContext";
import { LocationProvider } from "./Context/LocationContext";
import { ToastContainer } from "./components/Toast";
import { useToast } from "./components/Toast";
import ErrorBoundary from "./components/ErrorBoundary";
import Header from "./components/Header";
import HomeScreen from "./pages/HomeScreen";
import CartScreen from "./pages/CartScreen";
import CheckoutScreen from "./pages/CheckoutScreen";
import OrderConfirmationScreen from "./pages/OrderConfirmationScreen";
import OrdersScreen from "./pages/OrdersScreen";
import ShippingManagementScreen from "./pages/ShippingManagementScreen";
import PaymentManagementScreen from "./pages/PaymentManagementScreen";
import SupportManagementScreen from "./pages/SupportManagementScreen";
import ProductListScreen from "./pages/ProductListScreen";
import CategoryScreen from "./pages/CategoryScreen";
import AdminDashboardScreen from "./pages/AdminDashboardScreen";
import "./App.css";

// Toast Provider Component
const ToastProvider = ({ children }) => {
  const toast = useToast();
  
  // Make toast available globally
  React.useEffect(() => {
    window.showToast = toast;
  }, [toast]);

  return (
    <>
      {children}
      <ToastContainer toasts={toast.toasts} removeToast={toast.removeToast} />
    </>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <LocationProvider>
          <CartProvider>
            <ToastProvider>
              <div className="App scroll-smooth gpu-accelerated" style={{ transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}>
                <Header />
                <Routes>
                  <Route path="/" element={<HomeScreen />} />
                  <Route path="/cart" element={<CartScreen />} />
                  <Route path="/checkout" element={<CheckoutScreen />} />
                  <Route path="/order-confirmation/:orderId" element={<OrderConfirmationScreen />} />
                  <Route path="/orders" element={<OrdersScreen />} />
                  <Route path="/orders/:orderId" element={<OrderConfirmationScreen />} />
                  <Route path="/shipping" element={<ShippingManagementScreen />} />
                  <Route path="/payments" element={<PaymentManagementScreen />} />
                  <Route path="/support" element={<SupportManagementScreen />} />
                  <Route path="/admin" element={<AdminDashboardScreen />} />
                  <Route path="/products" element={<ProductListScreen />} />
                  <Route path="/category" element={<CategoryScreen />} />
                </Routes>
              </div>
            </ToastProvider>
          </CartProvider>
        </LocationProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
