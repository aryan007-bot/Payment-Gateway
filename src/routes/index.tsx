import { createBrowserRouter, Navigate } from "react-router-dom"
import { MainLayout } from "@/layouts/main-layout"
import { LoginPage } from "@/pages/auth/login"
import OtpVerifyPage from "@/pages/auth/otp-verify"
import ForgotPasswordPage from "@/pages/auth/forgot-password"
import ResetPasswordPage from "@/pages/auth/reset-password"
import DashboardPage from "@/pages/dashboard/index"
import AnalyticsPage from "@/pages/dashboard/analytics"
import WalletPage from "@/pages/wallet/index"
import AddMoneyPage from "@/pages/wallet/add-money"
import WalletTransferPage from "@/pages/wallet/wallet-transfer"
import AEPSPage from "@/pages/aeps/index"
import BbpsPage from "@/pages/bbps/index"
import QrScannerPage from "@/pages/qr-scanner"
import ReportsPage from "@/pages/reports/index"
import ComplaintsPage from "@/pages/complaints/index"
import CompliancePage from "@/pages/compliance/index"
import SecurityPage from "@/pages/security/index"
import SettlementPage from "@/pages/settlement/index"
import RechargePage from "@/pages/services/recharge"
import DTHPage from "@/pages/services/dth"
import FastagPage from "@/pages/services/fastag"
import InsurancePage from "@/pages/services/insurance"
import LoansPage from "@/pages/services/loans"
import CreditCardPage from "@/pages/services/credit-card"
import MunicipalTaxesPage from "@/pages/services/municipal-taxes"
import EducationFeesPage from "@/pages/services/education-fees"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "analytics", element: <AnalyticsPage /> },
      { path: "wallet", element: <WalletPage /> },
      { path: "add-money", element: <AddMoneyPage /> },
      { path: "wallet-transfer", element: <WalletTransferPage /> },
      { path: "aeps", element: <AEPSPage /> },
      { path: "bbps", element: <BbpsPage /> },
      { path: "qr-scanner", element: <QrScannerPage /> },
      { path: "reports", element: <ReportsPage /> },
      { path: "complaints", element: <ComplaintsPage /> },
      { path: "compliance", element: <CompliancePage /> },
      { path: "security", element: <SecurityPage /> },
      { path: "settlement", element: <SettlementPage /> },
      { path: "recharge", element: <RechargePage /> },
      { path: "dth", element: <DTHPage /> },
      { path: "fastag", element: <FastagPage /> },
      { path: "insurance", element: <InsurancePage /> },
      { path: "loans", element: <LoansPage /> },
      { path: "credit-card", element: <CreditCardPage /> },
      { path: "municipal-taxes", element: <MunicipalTaxesPage /> },
      { path: "education-fees", element: <EducationFeesPage /> },
      { path: "settings", element: <div className="flex items-center justify-center h-96 text-muted-foreground">Settings page coming soon</div> },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/otp-verify",
    element: <OtpVerifyPage />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPasswordPage />,
  },
  {
    path: "/reset-password",
    element: <ResetPasswordPage />,
  },
])
