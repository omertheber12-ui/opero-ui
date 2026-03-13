"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { formatDistanceToNow, format } from "date-fns";
import { he } from "date-fns/locale";
import { toast } from "sonner";
import {
  ArrowRight,
  Pencil,
  Clock,
  Zap,
  Pause,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { ExecutionHistory } from "@/components/automations/execution-history";
import { CardSkeleton } from "@/components/shared/loading-skeleton";
import { automationsApi } from "@/lib/api/services";
import type { Automation, ExecutionRecord } from "@/lib/types";

const statusConfig = {
  active: { color: "bg-success", label: "פעיל", icon: Zap },
  paused: { color: "bg-warning", label: "מושהה", icon: Pause },
  error: { color: "bg-error", label: "שגיאה", icon: AlertCircle },
} as const;

export default function AutomationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [automation, setAutomation] = useState<Automation | null>(null);
  const [executions, setExecutions] = useState<ExecutionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await automationsApi.get(id);
        setAutomation(data.automation);
        setExecutions(data.executions);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  if (notFound || !automation) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 py-24 text-center">
        <AlertCircle className="size-12 text-muted-foreground opacity-40" />
        <h2 className="text-xl font-semibold">אוטומציה לא נמצאה</h2>
        <p className="text-sm text-muted-foreground">
          האוטומציה המבוקשת לא קיימת במערכת
        </p>
        <Button variant="outline" render={<Link href="/automations" />}>
          <ArrowRight className="size-4" data-icon="inline-start" />
          חזרה לרשימה
        </Button>
      </div>
    );
  }

  const status = statusConfig[automation.status];
  const StatusIcon = status.icon;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            render={<Link href="/automations" />}
          >
            <ArrowRight className="size-4" />
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight">
                {automation.name}
              </h1>
              <span
                className={`h-2.5 w-2.5 rounded-full ${status.color}`}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              {automation.description}
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          render={
            <Link
              href={`/chat?context=automation&id=${automation.id}`}
            />
          }
        >
          <Pencil className="size-4" data-icon="inline-start" />
          עריכה
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>פרטים</CardTitle>
          <CardDescription>מידע על האוטומציה</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <DetailRow label="סטטוס">
              <Badge variant="secondary">
                <StatusIcon className="size-3" />
                {status.label}
              </Badge>
            </DetailRow>
            <DetailRow label="תדירות">{automation.frequency}</DetailRow>
            <DetailRow label="הרצה אחרונה">
              {automation.lastRun ? (
                <div className="flex items-center gap-1.5">
                  <Clock className="size-3 text-muted-foreground" />
                  <span>
                    {format(
                      new Date(automation.lastRun),
                      "dd/MM/yyyy HH:mm",
                      { locale: he },
                    )}
                  </span>
                  <span className="text-muted-foreground">
                    (
                    {formatDistanceToNow(new Date(automation.lastRun), {
                      addSuffix: true,
                      locale: he,
                    })}
                    )
                  </span>
                </div>
              ) : (
                <span className="text-muted-foreground">טרם הופעל</span>
              )}
            </DetailRow>
            <DetailRow label="הרצה הבאה">
              {automation.nextRun ? (
                <div className="flex items-center gap-1.5">
                  <Clock className="size-3 text-muted-foreground" />
                  <span>
                    {format(
                      new Date(automation.nextRun),
                      "dd/MM/yyyy HH:mm",
                      { locale: he },
                    )}
                  </span>
                  <span className="text-muted-foreground">
                    (
                    {formatDistanceToNow(new Date(automation.nextRun), {
                      addSuffix: true,
                      locale: he,
                    })}
                    )
                  </span>
                </div>
              ) : (
                <span className="text-muted-foreground">—</span>
              )}
            </DetailRow>
          </div>
        </CardContent>
      </Card>

      <Separator />

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">היסטוריית הרצות</h2>
        <ExecutionHistory records={executions} />
      </div>
    </div>
  );
}

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="text-sm">{children}</div>
    </div>
  );
}
