import { Link, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import {
  ChevronRight, Home, LayoutDashboard, Wallet, ArrowUpDown, Fingerprint, Grid3X3, Smartphone, Satellite,
  Car, Shield, Landmark, CreditCard, Building2, GraduationCap, QrCode, FileBarChart, MessageSquare,
  ShieldCheck, DollarSign, BarChart3, Lock, Settings, Repeat,
} from "lucide-react"

const pageIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  wallet: Wallet,
  "add-money": ArrowUpDown,
  "wallet-transfer": Repeat,
  aeps: Fingerprint,
  bbps: Grid3X3,
  recharge: Smartphone,
  dth: Satellite,
  fastag: Car,
  insurance: Shield,
  loans: Landmark,
  "credit-card": CreditCard,
  "municipal-taxes": Building2,
  "education-fees": GraduationCap,
  "qr-scanner": QrCode,
  reports: FileBarChart,
  complaints: MessageSquare,
  compliance: ShieldCheck,
  settlement: DollarSign,
  analytics: BarChart3,
  security: Lock,
  settings: Settings,
}

const labelMap: Record<string, string> = {
  dashboard: "Dashboard",
  wallet: "Wallet",
  "add-money": "Add Money",
  "wallet-transfer": "Wallet Transfer",
  aeps: "AEPS",
  bbps: "BBPS Services",
  recharge: "Recharge",
  dth: "DTH",
  fastag: "Fastag",
  insurance: "Insurance",
  loans: "Loans",
  "credit-card": "Credit Card",
  "municipal-taxes": "Municipal Taxes",
  "education-fees": "Education Fees",
  "qr-scanner": "QR Scanner",
  reports: "Reports",
  complaints: "Complaints",
  compliance: "Compliance",
  settlement: "Settlement",
  analytics: "Analytics",
  security: "Security",
  settings: "Settings",
}

export function Breadcrumbs() {
  const location = useLocation()
  const paths = location.pathname.split("/").filter(Boolean)

  if (paths.length === 0) return null

  return (
    <motion.nav
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex items-center gap-1 text-sm text-muted-foreground mb-4"
    >
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
        <Link to="/dashboard" className="hover:text-foreground transition-colors p-1 -ml-1 rounded-md hover:bg-muted/50">
          <Home className="h-3.5 w-3.5" />
        </Link>
      </motion.div>
      {paths.map((path, i) => {
        const label = labelMap[path] || path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, " ")
        const href = "/" + paths.slice(0, i + 1).join("/")
        const isLast = i === paths.length - 1
        const Icon = pageIcons[path]

        return (
          <motion.span
            key={path}
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
            className="flex items-center gap-1"
          >
            <ChevronRight className="h-3 w-3 text-muted-foreground/40" />
            {isLast ? (
              <motion.span
                layoutId="breadcrumb-current"
                className="flex items-center gap-1.5 text-foreground font-medium px-1.5 py-0.5 rounded-md bg-muted/30"
              >
                {Icon && <Icon className="h-3 w-3 text-primary" />}
                {label}
              </motion.span>
            ) : (
              <motion.div whileHover={{ x: 1 }}>
                <Link
                  to={href}
                  className="hover:text-foreground transition-colors px-1.5 py-0.5 rounded-md hover:bg-muted/30"
                >
                  {label}
                </Link>
              </motion.div>
            )}
          </motion.span>
        )
      })}
    </motion.nav>
  )
}
