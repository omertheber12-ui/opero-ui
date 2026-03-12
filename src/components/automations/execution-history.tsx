"use client";

import { format } from "date-fns";
import { he } from "date-fns/locale";
import { CheckCircle2, XCircle, Loader2, History } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ExecutionRecord } from "@/lib/types";

const statusConfig = {
  success: {
    label: "הצלחה",
    variant: "default" as const,
    className: "bg-success/15 text-success",
    icon: CheckCircle2,
  },
  failed: {
    label: "נכשל",
    variant: "destructive" as const,
    className: "",
    icon: XCircle,
  },
  running: {
    label: "רץ",
    variant: "secondary" as const,
    className: "bg-warning/15 text-warning",
    icon: Loader2,
  },
} as const;

function formatDuration(ms: number): string {
  const seconds = Math.round(ms / 1000);
  if (seconds < 60) return `${seconds} שניות`;
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes} דק׳ ${remainingSeconds > 0 ? `${remainingSeconds} שנ׳` : ""}`.trim();
}

interface ExecutionHistoryProps {
  records: ExecutionRecord[];
}

export function ExecutionHistory({ records }: ExecutionHistoryProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border py-12 text-muted-foreground">
        <History className="size-10 opacity-40" />
        <p className="text-sm">אין היסטוריית הרצות</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className="grid grid-cols-[1fr_auto_auto_2fr] gap-px bg-border text-xs font-medium text-muted-foreground">
        <div className="bg-muted/50 px-4 py-2.5">זמן</div>
        <div className="bg-muted/50 px-4 py-2.5">משך</div>
        <div className="bg-muted/50 px-4 py-2.5">סטטוס</div>
        <div className="bg-muted/50 px-4 py-2.5">פלט</div>
      </div>
      {records.map((record) => {
        const status = statusConfig[record.status];
        const StatusIcon = status.icon;
        return (
          <div
            key={record.id}
            className="grid grid-cols-[1fr_auto_auto_2fr] gap-px border-t border-border text-sm"
          >
            <div className="px-4 py-3 text-muted-foreground">
              {format(new Date(record.startedAt), "dd/MM HH:mm", {
                locale: he,
              })}
            </div>
            <div className="px-4 py-3 tabular-nums text-muted-foreground">
              {formatDuration(record.duration)}
            </div>
            <div className="px-4 py-3">
              <Badge
                variant={status.variant}
                className={status.className}
              >
                <StatusIcon
                  className={`size-3 ${record.status === "running" ? "animate-spin" : ""}`}
                />
                {status.label}
              </Badge>
            </div>
            <div className="truncate px-4 py-3 text-muted-foreground">
              {record.output}
            </div>
          </div>
        );
      })}
    </div>
  );
}
