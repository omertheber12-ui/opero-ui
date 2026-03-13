"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import { Search, Plug } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { IntegrationCard } from "@/components/integrations/integration-card";
import { ConnectModal } from "@/components/integrations/connect-modal";
import { CardSkeleton } from "@/components/shared/loading-skeleton";
import { integrationsApi } from "@/lib/api/services";
import type { Integration } from "@/lib/types";

type Category = Integration["category"] | "all";

const categories: { value: Category; label: string }[] = [
  { value: "all", label: "הכל" },
  { value: "communication", label: "תקשורת" },
  { value: "productivity", label: "פרודוקטיביות" },
  { value: "crm", label: "CRM" },
  { value: "storage", label: "אחסון" },
  { value: "development", label: "פיתוח" },
];

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [activeIntegration, setActiveIntegration] =
    useState<Integration | null>(null);
  const [loading, setLoading] = useState(true);

  const loadIntegrations = useCallback(async () => {
    try {
      const data = await integrationsApi.list();
      setIntegrations(data);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load integrations",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadIntegrations();
  }, [loadIntegrations]);

  const filtered = useMemo(() => {
    return integrations.filter((i) => {
      const matchesCategory =
        selectedCategory === "all" || i.category === selectedCategory;
      const matchesSearch =
        !search ||
        i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.description.includes(search);
      return matchesCategory && matchesSearch;
    });
  }, [integrations, selectedCategory, search]);

  const handleOpenConnect = (integration: Integration) => {
    setActiveIntegration(integration);
    setModalOpen(true);
  };

  const handleConnect = async (platform: string) => {
    try {
      const { authUrl } = await integrationsApi.connect(platform);

      const width = 600;
      const height = 700;
      const left = Math.round(window.screen.width / 2 - width / 2);
      const top = Math.round(window.screen.height / 2 - height / 2);

      const popup = window.open(
        authUrl,
        "oauth",
        `width=${width},height=${height},left=${left},top=${top}`,
      );

      const checkClosed = setInterval(() => {
        if (popup?.closed) {
          clearInterval(checkClosed);
          loadIntegrations();
        }
      }, 500);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to connect integration",
      );
    }
  };

  const handleDisconnect = async (platform: string) => {
    try {
      await integrationsApi.disconnect(platform);
      setIntegrations((prev) =>
        prev.map((i) =>
          i.platform === platform ? { ...i, connected: false } : i,
        ),
      );
      toast.success("האינטגרציה נותקה בהצלחה");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to disconnect",
      );
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
            <Plug className="size-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              אינטגרציות
            </h1>
            <p className="text-sm text-muted-foreground">
              חבר שירותים חיצוניים ל-Opero
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Button
              key={cat.value}
              variant={selectedCategory === cat.value ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat.value)}
              className={
                selectedCategory === cat.value
                  ? "bg-brand text-white hover:bg-brand-hover"
                  : ""
              }
            >
              {cat.label}
            </Button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="חיפוש אינטגרציה..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ps-9"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((integration) => (
            <IntegrationCard
              key={integration.id}
              integration={integration}
              onConnect={handleOpenConnect}
              onDisconnect={handleOpenConnect}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border py-16 text-muted-foreground">
          <Plug className="size-8 opacity-40" />
          <p className="text-sm">לא נמצאו אינטגרציות</p>
        </div>
      )}

      {/* Modal */}
      <ConnectModal
        integration={activeIntegration}
        open={modalOpen}
        onOpenChange={setModalOpen}
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
      />
    </div>
  );
}
