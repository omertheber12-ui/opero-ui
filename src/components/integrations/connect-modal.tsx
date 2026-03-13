"use client";

import { useState } from "react";
import { Shield, Loader2, Unplug } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Integration } from "@/lib/types";

const permissionLabels: Record<string, string> = {
  read_emails: "קריאת מיילים",
  send_emails: "שליחת מיילים",
  manage_labels: "ניהול תוויות",
  read_events: "קריאת אירועים",
  create_events: "יצירת אירועים",
  modify_events: "עריכת אירועים",
  send_messages: "שליחת הודעות",
  read_messages: "קריאת הודעות",
  manage_bots: "ניהול בוטים",
  read_channels: "קריאת ערוצים",
  manage_webhooks: "ניהול Webhooks",
  read_boards: "קריאת לוחות",
  update_items: "עדכון פריטים",
  create_items: "יצירת פריטים",
  read_pages: "קריאת דפים",
  create_pages: "יצירת דפים",
  update_databases: "עדכון מסדי נתונים",
  read_files: "קריאת קבצים",
  upload_files: "העלאת קבצים",
  manage_folders: "ניהול תיקיות",
  read_repos: "קריאת מאגרים",
  manage_issues: "ניהול Issues",
  read_pull_requests: "קריאת Pull Requests",
  create_cards: "יצירת כרטיסים",
  update_cards: "עדכון כרטיסים",
};

interface ConnectModalProps {
  integration: Integration | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConnect: (platform: string) => Promise<void> | void;
  onDisconnect: (platform: string) => Promise<void> | void;
}

export function ConnectModal({
  integration,
  open,
  onOpenChange,
  onConnect,
  onDisconnect,
}: ConnectModalProps) {
  const [loading, setLoading] = useState(false);

  if (!integration) return null;

  const handleConnect = async () => {
    setLoading(true);
    try {
      await onConnect(integration.platform);
      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = async () => {
    setLoading(true);
    try {
      await onDisconnect(integration.platform);
      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{integration.name}</DialogTitle>
          <DialogDescription>{integration.description}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm font-medium text-card-foreground">
            <Shield className="size-4 text-brand" />
            <span>
              {integration.connected ? "הרשאות פעילות" : "הרשאות נדרשות"}
            </span>
          </div>
          <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
            {integration.permissions.map((perm) => (
              <li key={perm} className="flex items-center gap-2">
                <span className="size-1.5 shrink-0 rounded-full bg-brand/60" />
                {permissionLabels[perm] ?? perm}
              </li>
            ))}
          </ul>
        </div>

        <DialogFooter>
          {integration.connected ? (
            <Button
              variant="destructive"
              onClick={handleDisconnect}
              disabled={loading}
              className="w-full sm:w-auto"
            >
              {loading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Unplug className="size-4" />
              )}
              נתק
            </Button>
          ) : (
            <Button
              onClick={handleConnect}
              disabled={loading}
              className="w-full bg-brand text-white hover:bg-brand-hover sm:w-auto"
            >
              {loading && <Loader2 className="size-4 animate-spin" />}
              חבר
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
