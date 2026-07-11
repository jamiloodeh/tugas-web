/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import DashboardLayout from './components/layout/DashboardLayout';
import HomePage from './features/home/HomePage';
import ShopProductsPage from './features/shop/ShopProductsPage';
import ProductDetailPage from './features/shop/ProductDetailPage';
import CartPage from './features/shop/CartPage';
import DashboardPage from './features/dashboard/DashboardPage';
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import ProductsPage from './features/dashboard/products/ProductsPage';
import CategoriesPage from './features/dashboard/categories/CategoriesPage';
import PosPage from './features/dashboard/pos/PosPage';
import OrdersPage from './features/dashboard/orders/OrdersPage';
import UsersPage from './features/dashboard/users/UsersPage';
import PaymentsPage from './features/dashboard/payments/PaymentsPage';
import ProfilePage from './features/profile/ProfilePage';
import CheckoutPage from './features/shop/CheckoutPage';
import SuccessPage from './features/shop/SuccessPage';

import ToastContainer from './components/ui/ToastContainer';

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        {/* Public / Customer Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ShopProductsPage />} />
          <Route path="products/:slug" element={<ProductDetailPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="checkout/success" element={<SuccessPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="profile" element={<ProfilePage />} />
          {/* Add other public routes here */}
        </Route>

        {/* Dashboard / Admin / Staff / Owner Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="pos" element={<PosPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="users" element={<UsersPage />} />
          {/* Add other dashboard routes here */}
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
