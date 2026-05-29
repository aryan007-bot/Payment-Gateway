import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { useAuthStore, useWalletStore } from "@/store"
import {
  LayoutDashboard, Wallet, ArrowUpDown, Fingerprint, Grid3X3, Smartphone, Satellite, Car, Shield,
  Landmark, CreditCard, Building2, GraduationCap, QrCode, FileBarChart, MessageSquare,
  ShieldCheck, DollarSign, BarChart3, Lock, Settings, LogOut, ChevronLeft, ChevronRight,
  Zap, Repeat, PiggyBank, TrendingUp,
} from "lucide-react"
import { useThemeStore } from "@/store"
import { cn } from "@/lib/utils"

type MenuCategory = {
  label: string
  items: typeof allMenuItems
}

const allMenuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Wallet, label: "Wallet", path: "/wallet" },
  { icon: ArrowUpDown, label: "Add Money", path: "/add-money" },
  { icon: Repeat, label: "Wallet Transfer", path: "/wallet-transfer" },
  { icon: Fingerprint, label: "AEPS", path: "/aeps" },
  { icon: Grid3X3, label: "BBPS Services", path: "/bbps" },
  { icon: Smartphone, label: "Recharge", path: "/recharge" },
  { icon: Satellite, label: "DTH", path: "/dth" },
  { icon: Car, label: "Fastag", path: "/fastag" },
  { icon: Shield, label: "Insurance", path: "/insurance" },
  { icon: Landmark, label: "Loans", path: "/loans" },
  { icon: CreditCard, label: "Credit Card", path: "/credit-card" },
  { icon: Building2, label: "Municipal Taxes", path: "/municipal-taxes" },
  { icon: GraduationCap, label: "Education Fees", path: "/education-fees" },
  { icon: QrCode, label: "QR Scanner", path: "/qr-scanner" },
  { icon: FileBarChart, label: "Reports", path: "/reports" },
  { icon: MessageSquare, label: "Complaints", path: "/complaints" },
  { icon: ShieldCheck, label: "Compliance", path: "/compliance" },
  { icon: DollarSign, label: "Settlement", path: "/settlement" },
  { icon: BarChart3, label: "Analytics", path: "/analytics" },
  { icon: Lock, label: "Security", path: "/security" },
  { icon: Settings, label: "Settings", path: "/settings" },
]

const categories: MenuCategory[] = [
  {
    label: "MAIN",
    items: allMenuItems.slice(0, 4),
  },
  {
    label: "SERVICES",
    items: allMenuItems.slice(4, 15),
  },
  {
    label: "TOOLS",
    items: allMenuItems.slice(15),
  },
]

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useThemeStore()
  const { wallet } = useWalletStore()
  const location = useLocation()
  const navigate = useNavigate()
  const [hovered, setHovered] = useState<string | null>(null)

  const handleLogout = () => {
    useAuthStore.getState().logout()
    navigate("/login")
  }

  return (
    <motion.aside
      layout
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col border-r bg-sidebar text-sidebar-foreground",
        sidebarCollapsed ? "w-[68px]" : "w-[240px]"
      )}
      animate={{ width: sidebarCollapsed ? 68 : 240 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="flex h-14 items-center justify-between border-b border-sidebar-border px-4">
        {!sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-purple-600 shadow-lg shadow-primary/20">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-bold tracking-tight">PayRetail</span>
          </motion.div>
        )}
        {sidebarCollapsed && (
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-purple-600 mx-auto shadow-lg shadow-primary/20">
            <Zap className="h-4 w-4 text-white" />
          </div>
        )}
        {!sidebarCollapsed && (
          <motion.button
            onClick={toggleSidebar}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="rounded-lg p-1 hover:bg-sidebar-accent transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </motion.button>
        )}
        {sidebarCollapsed && (
          <motion.button
            onClick={toggleSidebar}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute -right-3 top-14 rounded-full border border-sidebar-border bg-sidebar p-0.5 shadow-md"
          >
            <ChevronRight className="h-3 w-3" />
          </motion.button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto py-3 px-2 scrollbar-thin">
        {categories.map((category) => (
          <div key={category.label} className="mb-3">
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-3 pb-1 pt-2"
              >
                <span className="text-[10px] font-semibold tracking-[0.15em] text-sidebar-foreground/40 uppercase">
                  {category.label}
                </span>
              </motion.div>
            )}
            {sidebarCollapsed && (
              <div className="px-2 pb-1 pt-2">
                <div className="h-px bg-sidebar-border/40" />
              </div>
            )}
            {category.items.map((item) => {
              const isActive = location.pathname === item.path
              const Icon = item.icon
              return (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    onHoverStart={() => setHovered(item.label)}
                    onHoverEnd={() => setHovered(null)}
                    whileHover={!sidebarCollapsed ? { x: 4, scale: 1.02 } : { scale: 1.08 }}
                    whileTap={{ scale: 0.97 }}
                    className={cn(
                      "relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors mb-0.5 cursor-pointer overflow-hidden",
                      isActive
                        ? "text-sidebar-primary-foreground"
                        : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/60"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-bar"
                        className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-primary shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    {isActive && (
                      <div className="absolute inset-0 rounded-lg bg-sidebar-primary/10" />
                    )}
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0 relative z-10 transition-all duration-300",
                        isActive && "text-primary drop-shadow-[0_0_6px_rgba(99,102,241,0.5)]"
                      )}
                    />
                    {!sidebarCollapsed && (
                      <span className="truncate relative z-10">{item.label}</span>
                    )}
                    {sidebarCollapsed && hovered === item.label && (
                      <motion.div
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-full ml-2 rounded-lg bg-sidebar px-3 py-1.5 text-xs shadow-xl whitespace-nowrap z-50 border border-sidebar-border"
                      >
                        {item.label}
                      </motion.div>
                    )}
                  </motion.div>
                </Link>
              )
            })}
          </div>
        ))}

        <div className={cn("px-3 pb-1 pt-2", sidebarCollapsed && "px-2")}>
          {!sidebarCollapsed ? (
            <span className="text-[10px] font-semibold tracking-[0.15em] text-sidebar-foreground/40 uppercase">
              ACCOUNT
            </span>
          ) : (
            <div className="h-px bg-sidebar-border/40" />
          )}
        </div>

        <motion.button
          onClick={handleLogout}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="w-full"
        >
          <div
            onMouseEnter={() => setHovered("LogOut")}
            onMouseLeave={() => setHovered(null)}
            className="group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/60 hover:bg-destructive/10 hover:text-destructive transition-all duration-200 mb-0.5"
          >
            <LogOut className="h-4 w-4 shrink-0 transition-all duration-200 group-hover:rotate-12" />
            {!sidebarCollapsed && <span className="truncate">Log Out</span>}
            {sidebarCollapsed && hovered === "LogOut" && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="absolute left-full ml-2 rounded-lg bg-sidebar px-3 py-1.5 text-xs shadow-xl whitespace-nowrap z-50 border border-sidebar-border"
              >
                Log Out
              </motion.div>
            )}
          </div>
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        {!sidebarCollapsed ? (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="border-t border-sidebar-border overflow-hidden"
          >
            <div className="p-3">
              <div className="relative rounded-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-purple-500/20 to-primary/10 animate-pulse" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
                <div className="relative p-3 backdrop-blur-sm">
                  <div className="text-[10px] font-medium text-sidebar-foreground/50 uppercase tracking-wider flex items-center gap-1.5">
                    <PiggyBank className="h-3 w-3" />
                    Cash Balance
                  </div>
                  <div className="text-lg font-bold mt-1 bg-gradient-to-r from-white to-primary/80 bg-clip-text text-transparent">
                    ₹{wallet.cashBalance.toFixed(2)}
                  </div>
                  <div className="flex items-center gap-3 mt-1.5">
                    <div className="flex items-center gap-1 text-[10px] text-sidebar-foreground/50">
                      <TrendingUp className="h-2.5 w-2.5 text-green-400" />
                      <span>Main: ₹{wallet.mainBalance?.toFixed(2) || "0.00"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="collapsed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="border-t border-sidebar-border p-2"
          >
            <div className="rounded-lg bg-gradient-to-br from-primary/20 to-purple-600/20 p-2 text-center">
              <Wallet className="h-4 w-4 mx-auto text-primary" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  )
}
