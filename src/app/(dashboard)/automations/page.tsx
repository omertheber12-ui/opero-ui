"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AutomationCard } from "@/components/automations/automation-card";
import { CardSkeleton } from "@/components/shared/loading-skeleton";
import { automationsApi } from "@/lib/api/services";
import type { Automation } from "@/lib/types";

export default function AutomationsPage() {
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await automationsApi.list();
        setAutomations(data);
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Failed to load automations",
        );
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = automations.filter(
    (a) =>
      a.name.includes(search) ||
      a.description.includes(search) ||
      a.frequency.includes(search),
  );

  async function handleToggle(id: string, enabled: boolean) {
    const prev = automations;
    setAutomations((list) =>
      list.map((a) =>
        a.id === id
          ? { ...a, enabled, status: enabled ? "active" : "paused" }
          : a,
      ),
    );

    try {
      await automationsApi.update(id, { enabled });
    } catch (err) {
      setAutomations(prev);
      toast.error(
        err instanceof Error ? err.message : "Failed to update automation",
      );
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">משימות</h1>
          <p className="text-sm text-muted-foreground">
            אוטומציות פעילות ומתוזמנות
          </p>
        </div>
        <Button render={<Link href="/chat" />} size="lg">
          <Plus className="size-4" data-icon="inline-start" />
          אוטומציה חדשה
        </Button>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="חיפוש אוטומציות..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="ps-9"
        />
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border py-16 text-muted-foreground">
          <Search className="size-10 opacity-40" />
          <p className="text-sm">לא נמצאו אוטומציות</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((automation) => (
            <AutomationCard
              key={automation.id}
              automation={automation}
              onToggle={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
