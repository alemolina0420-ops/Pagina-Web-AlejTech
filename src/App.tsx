/**
 * App.tsx
 * 
 * Enrutador principal de la aplicación.
 * Rutas admin cargadas con React.lazy (code splitting).
 * Las rutas públicas se cargan normalmente para mejor FCP.
 */

import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from 'sonner';

// Public pages (eager load for fast initial paint)
import { PublicLayout } from '@/pages/public/PublicLayout';
import { LandingPage } from '@/pages/public/LandingPage';
import { ProductsPage } from '@/pages/public/ProductsPage';
import { ProductDetailPage } from '@/pages/public/ProductDetailPage';
import { WarrantyPage } from '@/pages/public/WarrantyPage';
import { ContactPage } from '@/pages/public/ContactPage';

// Auth pages
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';

// Admin pages (lazy loaded — code splitting for performance)
const AdminLayout = lazy(() =>
  import('@/pages/admin/AdminLayout').then((m) => ({ default: m.AdminLayout })),
);
const DashboardPage = lazy(() =>
  import('@/pages/admin/DashboardPage').then((m) => ({ default: m.DashboardPage })),
);
const AdminProductsPage = lazy(() =>
  import('@/pages/admin/ProductsPage').then((m) => ({ default: m.ProductsPage })),
);
const CategoriesPage = lazy(() =>
  import('@/pages/admin/CategoriesPage').then((m) => ({ default: m.CategoriesPage })),
);
const SettingsPage = lazy(() =>
  import('@/pages/admin/SettingsPage').then((m) => ({ default: m.SettingsPage })),
);
const DeveloperPage = lazy(() =>
  import('@/pages/admin/DeveloperPage').then((m) => ({ default: m.DeveloperPage })),
);

// Context
import { AuthProvider, useAuth } from '@/contexts/AuthContext';

/** Fallback de carga para rutas lazy */
function LoadingFallback() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-400 text-sm">Cargando...</p>
      </div>
    </div>
  );
}

/** Admin Route Guard — requires authentication */
function AdminRouteGuard() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
}

/** Developer Route Guard — requires developer role */
function DeveloperRouteGuard() {
  const { isDeveloper } = useAuth();
  return isDeveloper ? <Outlet /> : <Navigate to="/admin" />;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/productos" element={<ProductsPage />} />
        <Route path="/categoria/:categoryId" element={<ProductsPage />} />
        <Route path="/producto/:productId" element={<ProductDetailPage />} />
        <Route path="/garantia" element={<WarrantyPage />} />
        <Route path="/contacto" element={<ContactPage />} />
      </Route>

      {/* Auth Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Admin Routes — Protected + Lazy Loaded */}
      <Route element={<AdminRouteGuard />}>
        <Route
          element={
            <Suspense fallback={<LoadingFallback />}>
              <AdminLayout />
            </Suspense>
          }
        >
          <Route path="/admin" element={<DashboardPage />} />
          <Route path="/admin/products" element={<AdminProductsPage />} />
          <Route path="/admin/categories" element={<CategoriesPage />} />
          <Route path="/admin/settings" element={<SettingsPage />} />

          {/* Developer Only Routes */}
          <Route element={<DeveloperRouteGuard />}>
            <Route path="/admin/developer" element={<DeveloperPage />} />
          </Route>
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster position="top-right" />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
