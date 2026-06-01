import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import Login from '../pages/auth/Login';
import OwnerLayout from '../components/layout/OwnerLayout';
import BaristaLayout from '../components/layout/BaristaLayout';

// Owner Pages
import OwnerDashboard from '../pages/owner/Dashboard';
import MenuList from '../pages/owner/menus/MenuList';
import CategoryList from '../pages/owner/categories/CategoryList';
import IngredientList from '../pages/owner/ingredients/IngredientList';
import StockHistory from '../pages/owner/ingredients/StockHistory';
import SupplierList from '../pages/owner/suppliers/SupplierList';
import PromotionList from '../pages/owner/promotions/PromotionList';
import BaristaList from '../pages/owner/baristas/BaristaList';
import DailyReport from '../pages/owner/reports/DailyReport';
import MonthlyReport from '../pages/owner/reports/MonthlyReport';

// Barista Pages
import BaristaDashboard from '../pages/barista/Dashboard';
import POS from '../pages/barista/POS';
import OrderList from '../pages/barista/OrderList';
import BaristaInventory from '../pages/barista/Inventory';

function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function RoleRoute({ role, children }) {
  const user = useAuthStore((s) => s.user);
  if (user?.role?.name !== role) return <Navigate to="/login" replace />;
  return children;
}

export default function AppRouter() {
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const getDefaultRoute = () => {
    if (!isAuthenticated) return '/login';
    return user?.role?.name === 'owner' ? '/owner/dashboard' : '/barista/dashboard';
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Owner Routes */}
        <Route path="/owner" element={
          <ProtectedRoute><RoleRoute role="owner"><OwnerLayout /></RoleRoute></ProtectedRoute>
        }>
          <Route path="dashboard" element={<OwnerDashboard />} />
          <Route path="menus" element={<MenuList />} />
          <Route path="categories" element={<CategoryList />} />
          <Route path="ingredients" element={<IngredientList />} />
          <Route path="stock-history" element={<StockHistory />} />
          <Route path="suppliers" element={<SupplierList />} />
          <Route path="promotions" element={<PromotionList />} />
          <Route path="baristas" element={<BaristaList />} />
          <Route path="reports/daily" element={<DailyReport />} />
          <Route path="reports/monthly" element={<MonthlyReport />} />
        </Route>

        {/* Barista Routes */}
        <Route path="/barista" element={
          <ProtectedRoute><RoleRoute role="barista"><BaristaLayout /></RoleRoute></ProtectedRoute>
        }>
          <Route path="dashboard" element={<BaristaDashboard />} />
          <Route path="pos" element={<POS />} />
          <Route path="orders" element={<OrderList />} />
          <Route path="inventory" element={<BaristaInventory />} />
        </Route>

        <Route path="*" element={<Navigate to={getDefaultRoute()} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
