"use client";

import {
  Mail,
  Calendar,
  MessageSquare,
  Send,
  Hash,
  LayoutDashboard,
  BookOpen,
  HardDrive,
  Github,
  LayoutGrid,
  Puzzle,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Integration } from "@/lib/types";

const iconMap: Record<string, LucideIcon> = {
  Mail,
  Calendar,
  MessageSquare,
  Send,
  Hash,
  LayoutDashboard,
  BookOpen,
  HardDrive,
  Github,
  Trello: LayoutGrid,
  LayoutGrid,
  Puzzle,
};

function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Puzzle;
}

interface IntegrationCardProps {
  integration: Integration;
  onConnect: (integration: Integration) => void;
  onDisconnect: (integration: Integration) => void;
}

export function IntegrationCard({
  integration,
  onConnect,
  onDisconnect,
}: IntegrationCardProps) {
  const Icon = getIcon(integration.icon);

  return (
    <Card
      className="cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:ring-2 hover:ring-brand/40"
      onClick={() =>
        integration.connected
          ? onDisconnect(integration)
          : onConnect(integration)
      }
    >
      <CardContent className="flex items-start gap-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
          <Icon className="size-5" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-medium text-card-foreground">
              {integration.name}
            </span>
            {integration.connected ? (
              <Badge className="shrink-0 bg-success/15 text-success">
                מחובר
              </Badge>
            ) : (
              <Badge variant="secondary" className="shrink-0">
                זמין
              </Badge>
            )}
          </div>
          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {integration.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
