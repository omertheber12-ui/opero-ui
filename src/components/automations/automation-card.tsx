"use client";

import { useRouter } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { he } from "date-fns/locale";
import { Clock, AlertCircle, Pause, Zap } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import type { Automation } from "@/lib/types";

const statusConfig = {
  active: {
    color: "bg-success",
    label: "פעיל",
    icon: Zap,
  },
  paused: {
    color: "bg-warning",
    label: "מושהה",
    icon: Pause,
  },
  error: {
    color: "bg-error",
    label: "שגיאה",
    icon: AlertCircle,
  },
} as const;

interface AutomationCardProps {
  automation: Automation;
  onToggle: (id: string, enabled: boolean) => void;
}

export function AutomationCard({ automation, onToggle }: AutomationCardProps) {
  const router = useRouter();
  const status = statusConfig[automation.status];
  const StatusIcon = status.icon;

  const lastRunRelative = formatDistanceToNow(new Date(automation.lastRun), {
    addSuffix: true,
    locale: he,
  });

  const nextRunRelative = formatDistanceToNow(new Date(automation.nextRun), {
    addSuffix: true,
    locale: he,
  });

  return (
    <Card
      className="cursor-pointer transition-all hover:ring-2 hover:ring-brand/40"
      onClick={() => router.push(`/automations/${automation.id}`)}
    >
      <CardHeader>
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${status.color}`} />
          <CardTitle className="truncate">{automation.name}</CardTitle>
        </div>
        <CardAction>
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center"
          >
            <Switch
              checked={automation.enabled}
              onCheckedChange={(checked) =>
                onToggle(automation.id, checked as boolean)
              }
              size="sm"
            />
          </div>
        </CardAction>
        <CardDescription className="line-clamp-2">
          {automation.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-wrap gap-2">
        <Badge variant="secondary">
          <StatusIcon className="size-3" />
          {status.label}
        </Badge>
        <Badge variant="outline">{automation.frequency}</Badge>
      </CardContent>

      <CardFooter className="flex-col items-start gap-1 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Clock className="size-3" />
          <span>הרצה אחרונה: {lastRunRelative}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="size-3" />
          <span>הרצה הבאה: {nextRunRelative}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
