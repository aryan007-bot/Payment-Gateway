import { cn } from "@/lib/utils"

interface ApiService {
  name: string
  status: "healthy" | "degraded" | "down"
}

const services: ApiService[] = [
  { name: "RAZORPAY", status: "healthy" },
  { name: "PAYULOG", status: "healthy" },
  { name: "RAZORPAYCROWPEFAST", status: "degraded" },
  { name: "BBPS", status: "healthy" },
  { name: "AEPS", status: "down" },
]

const statusColor = {
  healthy: "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]",
  degraded: "bg-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.5)]",
  down: "bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.5)]",
} as const

export function ApiStatus() {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-background/80 px-3 py-1.5 backdrop-blur-sm">
      {services.map((svc) => (
        <div key={svc.name} className="flex items-center gap-1.5">
          <span className={cn("h-2 w-2 rounded-full", statusColor[svc.status])} />
          <span className="text-[11px] font-medium text-muted-foreground whitespace-nowrap">{svc.name}</span>
        </div>
      ))}
    </div>
  )
}
