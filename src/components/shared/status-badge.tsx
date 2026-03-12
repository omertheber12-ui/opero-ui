import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

type Status = "active" | "paused" | "error" | "success" | "failed" | "running" | "connected" | "available"

const STATUS_CONFIG: Record<Status, { label: string; className: string }> = {
  active: { label: "פעיל", className: "bg-success/10 text-success border-success/20" },
  paused: { label: "מושהה", className: "bg-warning/10 text-warning border-warning/20" },
  error: { label: "שגיאה", className: "bg-error/10 text-error border-error/20" },
  success: { label: "הצלחה", className: "bg-success/10 text-success border-success/20" },
  failed: { label: "נכשל", className: "bg-error/10 text-error border-error/20" },
  running: { label: "רץ", className: "bg-warning/10 text-warning border-warning/20" },
  connected: { label: "מחובר", className: "bg-success/10 text-success border-success/20" },
  available: { label: "זמין", className: "bg-muted text-muted-foreground border-border" },
}

interface StatusBadgeProps {
  status: Status
  label?: string
  className?: string
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status]
  return (
    <Badge
      variant="outline"
      className={cn("text-xs font-medium", config.className, className)}
    >
      {label ?? config.label}
    </Badge>
  )
}
