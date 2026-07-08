import { createBrowserRouter } from 'react-router-dom';
import { lazy, Suspense } from 'react';

// Lazy-loaded pages
const HomePage = lazy(() => import('@/features/home/pages/HomePage'));
const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'));
const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage'));
const ProductsPage = lazy(() => import('@/features/products/pages/ProductsPage'));
const ProductDetailPage = lazy(() => import('@/features/products/pages/ProductDetailPage'));
const CartPage = lazy(() => import('@/features/cart/pages/CartPage'));
const WishlistPage = lazy(() => import('@/features/wishlist/pages/WishlistPage'));
const CheckoutPage = lazy(() => import('@/features/checkout/pages/CheckoutPage'));
const OrdersPage = lazy(() => import('@/features/orders/pages/OrdersPage'));
const ProfilePage = lazy(() => import('@/features/profile/pages/ProfilePage'));
const AdminDashboardPage = lazy(() => import('@/features/admin/pages/AdminDashboardPage'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Suspense fallback={null}><HomePage /></Suspense>,
  },
  {
    path: '/login',
    element: <Suspense fallback={null}><LoginPage /></Suspense>,
  },
  {
    path: '/register',
    element: <Suspense fallback={null}><RegisterPage /></Suspense>,
  },
  {
    path: '/products',
    element: <Suspense fallback={null}><ProductsPage /></Suspense>,
  },
  {
    path: '/products/:id',
    element: <Suspense fallback={null}><ProductDetailPage /></Suspense>,
  },
  {
    path: '/cart',
    element: <Suspense fallback={null}><CartPage /></Suspense>,
  },
  {
    path: '/wishlist',
    element: <Suspense fallback={null}><WishlistPage /></Suspense>,
  },
  {
    path: '/checkout',
    element: <Suspense fallback={null}><CheckoutPage /></Suspense>,
  },
  {
    path: '/orders',
    element: <Suspense fallback={null}><OrdersPage /></Suspense>,
  },
  {
    path: '/profile',
    element: <Suspense fallback={null}><ProfilePage /></Suspense>,
  },
  {
    path: '/admin',
    element: <Suspense fallback={null}><AdminDashboardPage /></Suspense>,
  },
]);
