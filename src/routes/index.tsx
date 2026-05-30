import { lazy, Suspense } from "react"
import { createBrowserRouter, Navigate } from "react-router-dom"
import { ProtectedRoute } from "@/components/shared/protected-route"
import { PageLoader } from "@/components/shared/page-loader"
import { MainLayout } from "@/layouts/main-layout"
import { ROUTES } from "@/lib/constants"

function lazyLoad(importFn: () => Promise<{ default: React.ComponentType }>) {
  const Component = lazy(importFn)
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  )
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <Navigate to={ROUTES.DASHBOARD} replace /> },
          { path: "dashboard", element: lazyLoad(() => import("@/pages/dashboard/index")) },
          { path: "analytics", element: lazyLoad(() => import("@/pages/dashboard/analytics")) },
          { path: "wallet", element: lazyLoad(() => import("@/pages/wallet/index")) },
          { path: "add-money", element: lazyLoad(() => import("@/pages/wallet/add-money")) },
          { path: "wallet-transfer", element: lazyLoad(() => import("@/pages/wallet/wallet-transfer")) },
          { path: "aeps", element: lazyLoad(() => import("@/pages/aeps/index")) },
          { path: "bbps", element: lazyLoad(() => import("@/pages/bbps/index")) },
          { path: "qr-scanner", element: lazyLoad(() => import("@/pages/qr-scanner")) },
          { path: "reports", element: lazyLoad(() => import("@/pages/reports/index")) },
          { path: "complaints", element: lazyLoad(() => import("@/pages/complaints/index")) },
          { path: "compliance", element: lazyLoad(() => import("@/pages/compliance/index")) },
          { path: "security", element: lazyLoad(() => import("@/pages/security/index")) },
          { path: "settlement", element: lazyLoad(() => import("@/pages/settlement/index")) },
          { path: "recharge", element: lazyLoad(() => import("@/pages/services/recharge")) },
          { path: "dth", element: lazyLoad(() => import("@/pages/services/dth")) },
          { path: "fastag", element: lazyLoad(() => import("@/pages/services/fastag")) },
          { path: "insurance", element: lazyLoad(() => import("@/pages/services/insurance")) },
          { path: "loans", element: lazyLoad(() => import("@/pages/services/loans")) },
          { path: "credit-card", element: lazyLoad(() => import("@/pages/services/credit-card")) },
          { path: "municipal-taxes", element: lazyLoad(() => import("@/pages/services/municipal-taxes")) },
          { path: "education-fees", element: lazyLoad(() => import("@/pages/services/education-fees")) },
          { path: "settings", element: lazyLoad(() => import("@/pages/settings")) },
        ],
      },
    ],
  },
  {
    path: "/login",
    element: lazyLoad(() => import("@/pages/auth/login")),
  },
  {
    path: "/otp-verify",
    element: lazyLoad(() => import("@/pages/auth/otp-verify")),
  },
  {
    path: "/forgot-password",
    element: lazyLoad(() => import("@/pages/auth/forgot-password")),
  },
  {
    path: "/reset-password",
    element: lazyLoad(() => import("@/pages/auth/reset-password")),
  },
])
