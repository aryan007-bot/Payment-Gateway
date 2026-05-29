import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const statusMap: Record<string, { variant: "success" | "warning" | "destructive" | "info" | "secondary"; label: string }> = {
  success: { variant: "success", label: "Success" },
  failed: { variant: "destructive", label: "Failed" },
  pending: { variant: "warning", label: "Pending" },
  refunded: { variant: "info", label: "Refunded" },
  processed: { variant: "success", label: "Processed" },
  open: { variant: "warning", label: "Open" },
  resolved: { variant: "success", label: "Resolved" },
  urgent: { variant: "destructive", label: "Urgent" },
  connected: { variant: "success", label: "Connected" },
  disconnected: { variant: "destructive", label: "Disconnected" },
  verified: { variant: "success", label: "Verified" },
  rejected: { variant: "destructive", label: "Rejected" },
  paid: { variant: "success", label: "Paid" },
  unpaid: { variant: "warning", label: "Unpaid" },
  low: { variant: "secondary", label: "Low" },
  medium: { variant: "info", label: "Medium" },
  high: { variant: "warning", label: "High" },
}

interface StatusBadgeProps {
  status: string
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusMap[status.toLowerCase()] || { variant: "secondary" as const, label: status }
  return (
    <Badge variant={config.variant} className={cn("capitalize", className)}>
      <span className={cn("mr-1.5 h-1.5 w-1.5 rounded-full", {
        "bg-emerald-500": config.variant === "success",
        "bg-red-500": config.variant === "destructive",
        "bg-amber-500": config.variant === "warning",
        "bg-blue-500": config.variant === "info",
      })} />
      {config.label}
    </Badge>
  )
}
