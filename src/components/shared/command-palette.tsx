import { useEffect, useState, useCallback } from "react"
import { useNavigate } from "react-router-dom"
import { Command } from "cmdk"
import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard, Wallet, ArrowUpDown, Repeat, FileBarChart, Grid3X3,
  Fingerprint, Smartphone, Settings, Search, Command as CommandIcon,
} from "lucide-react"

interface CommandItem {
  id: string
  label: string
  icon: React.ElementType
  action: () => void
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const items: CommandItem[] = [
    { id: "dashboard", label: "Go to Dashboard", icon: LayoutDashboard, action: () => navigate("/dashboard") },
    { id: "wallet", label: "Go to Wallet", icon: Wallet, action: () => navigate("/wallet") },
    { id: "add-money", label: "Add Money", icon: ArrowUpDown, action: () => navigate("/add-money") },
    { id: "transfer", label: "Transfer", icon: Repeat, action: () => navigate("/wallet-transfer") },
    { id: "reports", label: "View Reports", icon: FileBarChart, action: () => navigate("/reports") },
    { id: "bbps", label: "Open BBPS", icon: Grid3X3, action: () => navigate("/bbps") },
    { id: "aeps", label: "Open AEPS", icon: Fingerprint, action: () => navigate("/aeps") },
    { id: "recharge", label: "Recharge", icon: Smartphone, action: () => navigate("/recharge") },
    { id: "settings", label: "Settings", icon: Settings, action: () => navigate("/settings") },
  ]

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault()
      setOpen((v) => !v)
    }
    if (e.key === "Escape") setOpen(false)
  }, [])

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [handleKeyDown])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="fixed left-1/2 top-[15%] z-50 w-full max-w-lg -translate-x-1/2"
          >
            <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/80 shadow-2xl backdrop-blur-xl dark:bg-zinc-900/80 dark:border-zinc-700/30">
              <Command label="Command Menu" shouldFilter>
                <div className="flex items-center gap-2 border-b border-zinc-200/60 px-4 dark:border-zinc-700/30">
                  <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <Command.Input
                    placeholder="Search commands..."
                    className="flex h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                    autoFocus
                  />
                  <kbd className="hidden rounded-md border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 sm:inline-block dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
                    <CommandIcon className="mr-0.5 inline h-3 w-3" />
                    K
                  </kbd>
                </div>
                <Command.List className="max-h-72 overflow-y-auto p-2">
                  <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
                    No results found.
                  </Command.Empty>
                  <Command.Group heading="Navigation" className="text-[11px] font-medium text-muted-foreground px-2 py-1.5">
                    {items.map((item) => {
                      const Icon = item.icon
                      return (
                        <Command.Item
                          key={item.id}
                          value={item.id}
                          onSelect={() => {
                            item.action()
                            setOpen(false)
                          }}
                          className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors aria-selected:bg-primary/10 aria-selected:text-primary"
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{item.label}</span>
                        </Command.Item>
                      )
                    })}
                  </Command.Group>
                </Command.List>
              </Command>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
