import { useState, useRef, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search, Bell, Menu, LogOut, User, Settings as SettingsIcon,
  Shield, ChevronDown, Wallet, Zap, X, ArrowRight, Clock,
} from "lucide-react"
import { useThemeStore, useAuthStore, useNotificationStore } from "@/store"
import { cn } from "@/lib/utils"

const recentSearches = ["UPI Transaction", "Fastag Recharge", "Electricity Bill"]

export function Navbar() {
  const { sidebarCollapsed, toggleSidebar } = useThemeStore()
  const { user, logout } = useAuthStore()
  const { notifications, unreadCount, markAllRead } = useNotificationStore()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [notifOpen, setNotifOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault()
        setSearchOpen(true)
      }
      if (e.key === "Escape") {
        setSearchOpen(false)
        setNotifOpen(false)
        setDropdownOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 50)
    }
  }, [searchOpen])

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const filteredResults = searchQuery
    ? recentSearches.filter((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
    : recentSearches

  return (
    <>
      <header className={cn(
        "sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/70 backdrop-blur-2xl backdrop-saturate-150 px-4 transition-all duration-300",
        sidebarCollapsed ? "ml-[68px]" : "ml-[240px]"
      )}>
        <button onClick={toggleSidebar} className="rounded-lg p-1.5 hover:bg-muted transition-colors lg:hidden">
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-primary to-purple-600 lg:hidden shadow-sm">
            <Zap className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="text-sm font-semibold lg:hidden">PayRetail</span>
        </div>

        <button
          onClick={() => setSearchOpen(true)}
          className="ml-2 hidden md:flex items-center gap-2 rounded-xl border border-border/50 bg-muted/30 px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted/50 hover:border-border transition-all duration-200 w-64 group"
        >
          <Search className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
          <span>Search transactions, bills...</span>
          <kbd className="ml-auto rounded-md border border-border/50 bg-background/50 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground/60">
            ⌘K
          </kbd>
        </button>

        <div className="ml-auto flex items-center gap-1.5">
          <div className="relative">
            <motion.button
              onClick={() => setNotifOpen(!notifOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative rounded-lg p-2 hover:bg-muted transition-colors"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white"
                >
                  {unreadCount}
                </motion.span>
              )}
              {unreadCount > 0 && (
                <motion.span
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute right-1.5 top-1.5 h-4 w-4 rounded-full bg-red-500/30 -z-10"
                />
              )}
            </motion.button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute right-0 top-full mt-2 w-80 rounded-2xl border border-border/50 bg-background/80 backdrop-blur-2xl shadow-2xl overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-border/50 px-4 py-3">
                    <span className="text-sm font-semibold">Notifications</span>
                    <button onClick={markAllRead} className="text-xs text-primary hover:text-primary/80 transition-colors font-medium">
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                        No notifications yet
                      </div>
                    ) : (
                      notifications.slice(0, 5).map((n, idx) => (
                        <motion.div
                          key={n.id}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.03 }}
                          className={cn(
                            "flex gap-3 border-b border-border/30 px-4 py-3 hover:bg-muted/30 transition-all duration-150 cursor-pointer",
                            !n.read && "bg-primary/[0.03]"
                          )}
                        >
                          <div className={cn("mt-0.5 h-2 w-2 shrink-0 rounded-full", {
                            "bg-emerald-500 shadow-[0_0_6px_rgba(34,197,94,0.4)]": n.type === "success",
                            "bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.4)]": n.type === "error",
                            "bg-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.4)]": n.type === "warning",
                            "bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.4)]": n.type === "info",
                          })} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium">{n.title}</p>
                            <p className="text-xs text-muted-foreground truncate">{n.message}</p>
                            <p className="text-[10px] text-muted-foreground/50 mt-0.5">{n.date}</p>
                          </div>
                          {!n.read && (
                            <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                          )}
                        </motion.div>
                      ))
                    )}
                  </div>
                  <div className="border-t border-border/50 px-4 py-2.5">
                    <Link to="/notifications" className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 justify-center">
                      View all notifications
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <motion.button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 rounded-xl p-1.5 pr-2 hover:bg-muted transition-all duration-200"
            >
              <div className="relative">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple-600 text-white text-xs font-semibold shadow-md">
                  {user?.name?.split(" ").map(n => n[0]).join("") || "NK"}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-background" />
              </div>
              <div className="hidden md:block text-left">
                <div className="text-sm font-medium leading-tight">{user?.name || "User"}</div>
                <div className="text-[10px] text-muted-foreground leading-tight">Retailer Admin</div>
              </div>
              <motion.div
                animate={{ rotate: dropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="hidden md:block h-3 w-3 text-muted-foreground" />
              </motion.div>
            </motion.button>
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-border/50 bg-background/80 backdrop-blur-2xl shadow-2xl overflow-hidden p-1.5"
                >
                  <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 mb-1 bg-muted/30">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple-600 text-white text-sm font-semibold shadow-md">
                      {user?.name?.split(" ").map(n => n[0]).join("") || "NK"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold truncate">{user?.name || "User"}</div>
                      <div className="text-xs text-muted-foreground truncate">{user?.phone || "user@payretail.com"}</div>
                    </div>
                  </div>
                  <div className="h-px bg-border/50 my-1" />
                  <motion.div whileHover={{ x: 4 }} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground/80 hover:bg-muted transition-colors cursor-pointer">
                    <User className="h-4 w-4 text-muted-foreground" />
                    Profile
                  </motion.div>
                  <motion.div whileHover={{ x: 4 }} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground/80 hover:bg-muted transition-colors cursor-pointer">
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    Security
                  </motion.div>
                  <motion.div whileHover={{ x: 4 }} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground/80 hover:bg-muted transition-colors cursor-pointer">
                    <Wallet className="h-4 w-4 text-muted-foreground" />
                    Wallet
                  </motion.div>
                  <motion.div whileHover={{ x: 4 }} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground/80 hover:bg-muted transition-colors cursor-pointer">
                    <SettingsIcon className="h-4 w-4 text-muted-foreground" />
                    Settings
                  </motion.div>
                  <div className="h-px bg-border/50 my-1" />
                  <motion.div
                    whileHover={{ x: 4 }}
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-black/40 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-border/50 bg-background/80 backdrop-blur-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 border-b border-border/50 px-4 py-3">
                <Search className="h-4 w-4 text-muted-foreground shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search transactions, bills, services..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="p-0.5 hover:bg-muted rounded transition-colors">
                    <X className="h-4 w-4 text-muted-foreground" />
                  </button>
                )}
                <kbd className="rounded-md border border-border/50 bg-background/50 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground/60 shrink-0">
                  ESC
                </kbd>
              </div>
              <div className="max-h-64 overflow-y-auto p-2 text-foreground">
                {filteredResults.length > 0 ? (
                  filteredResults.map((result, idx) => (
                    <motion.div
                      key={result}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-muted transition-all duration-150 cursor-pointer group"
                    >
                      <Clock className="h-3.5 w-3.5 text-muted-foreground/50 group-hover:text-primary transition-colors" />
                      <span className="flex-1">{result}</span>
                      <ArrowRight className="h-3 w-3 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                    </motion.div>
                  ))
                ) : (
                  <div className="px-3 py-6 text-center text-sm text-muted-foreground">
                    No results found for "{searchQuery}"
                  </div>
                )}
              </div>
              <div className="border-t border-border/50 px-4 py-2.5 flex items-center gap-4 text-[11px] text-muted-foreground/50">
                    <span>↑↓ Navigate</span>
                    <span>↵ Select</span>
                    <span>ESC Close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
