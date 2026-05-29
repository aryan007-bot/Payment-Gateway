import { Outlet } from "react-router-dom"
import { Sidebar } from "@/components/layout/sidebar"
import { Navbar } from "@/components/layout/navbar"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { TooltipProvider } from "@/components/ui/tooltip"
import { CommandPalette } from "@/components/shared/command-palette"
import { ChatBot } from "@/components/shared/chat-bot"
import { ApiStatus } from "@/components/shared/api-status"
import { useThemeStore } from "@/store"

export function MainLayout() {
  const { sidebarCollapsed } = useThemeStore()

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        <Sidebar />
        <Navbar />
        <main className={`pt-4 px-4 pb-8 transition-all duration-300 ${sidebarCollapsed ? "ml-[68px]" : "ml-[240px]"}`}>
          <div className="mx-auto max-w-7xl">
            <Breadcrumbs />
            <Outlet />
          </div>
        </main>
        <CommandPalette />
        <ChatBot />
      </div>
    </TooltipProvider>
  )
}
