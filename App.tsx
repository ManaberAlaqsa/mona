import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthBootstrap } from "@/hooks/useAuth";
import { RequireAuth, RequirePermission } from "@/routes/guards";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { ToastViewport } from "@/components/ui/Toast";
import { ComingSoon } from "@/components/layout/ComingSoon";
import { LoginPage } from "@/modules/auth/LoginPage";
import { DashboardPage } from "@/modules/dashboard/DashboardPage";
import { ProductsPage } from "@/modules/products/ProductsPage";
import { CategoriesPage } from "@/modules/categories/CategoriesPage";
import { TablesPage } from "@/modules/tables/TablesPage";
import { POSPage } from "@/modules/pos/POSPage";
import { OrdersPage } from "@/modules/orders/OrdersPage";
import { KitchenPage } from "@/modules/kitchen/KitchenPage";

// Modules beyond this MVP phase render a placeholder for now, so the full
// navigation and RBAC map is already wired end-to-end — building each one
// out is a drop-in replacement of <ComingSoon /> with a real page.
const comingSoon = (title: string, permission?: Parameters<typeof RequirePermission>[0]["permission"]) => {
  const page = <ComingSoon title={title} />;
  return permission ? <RequirePermission permission={permission}>{page}</RequirePermission> : page;
};

export default function App() {
  useAuthBootstrap();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          element={
            <RequireAuth>
              <DashboardLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<RequirePermission permission="dashboard:view"><DashboardPage /></RequirePermission>} />

          <Route path="/pos" element={<RequirePermission permission="pos:use"><POSPage /></RequirePermission>} />
          <Route path="/orders" element={<RequirePermission permission="orders:manage"><OrdersPage /></RequirePermission>} />
          <Route path="/kitchen" element={<RequirePermission permission="kitchen:use"><KitchenPage /></RequirePermission>} />
          <Route path="/tables" element={<RequirePermission permission="tables:manage"><TablesPage /></RequirePermission>} />
          <Route path="/reservations" element={comingSoon("الحجوزات", "tables:manage")} />

          <Route path="/products" element={<RequirePermission permission="products:manage"><ProductsPage /></RequirePermission>} />
          <Route path="/categories" element={<RequirePermission permission="products:manage"><CategoriesPage /></RequirePermission>} />
          <Route path="/modifiers" element={comingSoon("الإضافات", "products:manage")} />

          <Route path="/inventory" element={comingSoon("المخزون", "inventory:manage")} />
          <Route path="/suppliers" element={comingSoon("الموردون", "suppliers:manage")} />
          <Route path="/purchases" element={comingSoon("المشتريات", "purchases:manage")} />
          <Route path="/delivery" element={comingSoon("التوصيل", "delivery:manage")} />

          <Route path="/customers" element={comingSoon("العملاء", "customers:manage")} />
          <Route path="/loyalty" element={comingSoon("برنامج الولاء", "loyalty:manage")} />
          <Route path="/reviews" element={comingSoon("التقييمات", "reviews:manage")} />
          <Route path="/complaints" element={comingSoon("الشكاوى", "complaints:manage")} />

          <Route path="/employees" element={comingSoon("الموظفون", "employees:manage")} />
          <Route path="/attendance" element={comingSoon("الحضور", "attendance:manage")} />

          <Route path="/payments" element={comingSoon("المدفوعات", "payments:manage")} />
          <Route path="/expenses" element={comingSoon("المصروفات", "expenses:manage")} />

          <Route path="/reports" element={comingSoon("التقارير", "reports:view")} />

          <Route path="/notifications" element={comingSoon("الإشعارات")} />
          <Route path="/audit" element={comingSoon("سجل العمليات", "audit:view")} />
          <Route path="/settings" element={comingSoon("الإعدادات", "settings:manage")} />
          <Route path="/trash" element={comingSoon("المحذوفات", "trash:manage")} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      <ToastViewport />
    </BrowserRouter>
  );
}
