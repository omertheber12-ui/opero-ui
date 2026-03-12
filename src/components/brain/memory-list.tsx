"use client";

import { useState, useMemo } from "react";
import { Search, Trash2, Plus, X } from "lucide-react";
import { format } from "date-fns";
import { he } from "date-fns/locale";
import type { MemoryFact } from "@/lib/types";
import { mockMemories } from "@/lib/api/mock/brain";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const CATEGORY_CONFIG: Record<
  MemoryFact["category"],
  { label: string; className: string }
> = {
  preference: {
    label: "העדפה",
    className: "bg-blue-500/15 text-blue-400 dark:bg-blue-500/20 dark:text-blue-300",
  },
  decision: {
    label: "החלטה",
    className: "bg-purple-500/15 text-purple-400 dark:bg-purple-500/20 dark:text-purple-300",
  },
  fact: {
    label: "עובדה",
    className: "bg-teal/15 text-teal dark:bg-teal/20 dark:text-teal-light",
  },
};

type CategoryFilter = MemoryFact["category"] | "all";

export function MemoryList() {
  const [memories, setMemories] = useState<MemoryFact[]>(mockMemories);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [showAdd, setShowAdd] = useState(false);
  const [newFact, setNewFact] = useState("");
  const [newCategory, setNewCategory] =
    useState<MemoryFact["category"]>("fact");

  const filtered = useMemo(() => {
    return memories.filter((m) => {
      const matchesSearch = m.fact
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        categoryFilter === "all" || m.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [memories, search, categoryFilter]);

  function handleDelete(id: string) {
    setMemories((prev) => prev.filter((m) => m.id !== id));
  }

  function handleAdd() {
    if (!newFact.trim()) return;
    const memory: MemoryFact = {
      id: `mem-${Date.now()}`,
      fact: newFact.trim(),
      category: newCategory,
      createdAt: new Date().toISOString(),
    };
    setMemories((prev) => [memory, ...prev]);
    setNewFact("");
    setShowAdd(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="חפש בזיכרונות..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ps-9"
          />
        </div>

        <div className="flex items-center gap-2">
          {(
            [
              ["all", "הכל"],
              ["preference", "העדפות"],
              ["decision", "החלטות"],
              ["fact", "עובדות"],
            ] as const
          ).map(([value, label]) => (
            <Button
              key={value}
              variant={categoryFilter === value ? "default" : "outline"}
              size="sm"
              onClick={() => setCategoryFilter(value)}
            >
              {label}
            </Button>
          ))}
        </div>

        <Button onClick={() => setShowAdd(!showAdd)} className="gap-2">
          {showAdd ? <X className="size-4" /> : <Plus className="size-4" />}
          {showAdd ? "ביטול" : "הוסף זיכרון"}
        </Button>
      </div>

      {showAdd && (
        <Card>
          <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1 space-y-1.5">
              <label className="text-sm font-medium">זיכרון חדש</label>
              <Input
                placeholder="הוסף עובדה, העדפה או החלטה..."
                value={newFact}
                onChange={(e) => setNewFact(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">קטגוריה</label>
              <div className="flex gap-1.5">
                {(
                  [
                    ["preference", "העדפה"],
                    ["decision", "החלטה"],
                    ["fact", "עובדה"],
                  ] as const
                ).map(([value, label]) => (
                  <Button
                    key={value}
                    variant={newCategory === value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setNewCategory(value)}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </div>
            <Button onClick={handleAdd} size="sm">
              הוסף
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="space-y-2">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-muted-foreground">
            לא נמצאו זיכרונות
          </p>
        ) : (
          filtered.map((memory) => {
            const config = CATEGORY_CONFIG[memory.category];
            return (
              <Card key={memory.id} size="sm">
                <CardContent className="flex items-start justify-between gap-3">
                  <div className="flex-1 space-y-1.5">
                    <p className="text-sm leading-relaxed">{memory.fact}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className={config.className}>
                        {config.label}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {format(new Date(memory.createdAt), "d MMMM yyyy", {
                          locale: he,
                        })}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => handleDelete(memory.id)}
                    className="shrink-0 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
