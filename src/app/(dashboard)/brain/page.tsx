"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Brain, User, Database, Puzzle } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { IdentityEditor } from "@/components/brain/identity-editor";
import { MemoryList } from "@/components/brain/memory-list";
import { KnowledgeUpload } from "@/components/brain/knowledge-upload";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const TABS = [
  { value: "identity", label: "זהות", icon: User },
  { value: "memory", label: "זיכרון", icon: Brain },
  { value: "knowledge", label: "ידע", icon: Database },
  { value: "integrations", label: "אינטגרציות", icon: Puzzle },
] as const;

function BrainPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentTab = searchParams.get("tab") ?? "identity";

  function handleTabChange(value: string | number | null) {
    if (typeof value === "string") {
      const params = new URLSearchParams(searchParams.toString());
      params.set("tab", value);
      router.replace(`?${params.toString()}`);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">מוח</h1>
        <p className="text-muted-foreground">
          נהל את הזהות, הזיכרון והידע של הסוכן שלך
        </p>
      </div>

      <Tabs value={currentTab} onValueChange={handleTabChange}>
        <TabsList variant="line" className="w-full justify-start">
          {TABS.map(({ value, label, icon: Icon }) => (
            <TabsTrigger key={value} value={value} className="gap-2">
              <Icon className="size-4" />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="identity" className="mt-6">
          <IdentityEditor />
        </TabsContent>

        <TabsContent value="memory" className="mt-6">
          <MemoryList />
        </TabsContent>

        <TabsContent value="knowledge" className="mt-6">
          <KnowledgeUpload />
        </TabsContent>

        <TabsContent value="integrations" className="mt-6">
          <IntegrationsPlaceholder />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function IntegrationsPlaceholder() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Puzzle className="size-5 text-brand" />
          אינטגרציות
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          חיבור לשירותים חיצוניים יהיה זמין בקרוב. תוכל לחבר את Gmail, Google
          Calendar, Slack, GitHub ועוד.
        </p>
      </CardContent>
    </Card>
  );
}

export default function BrainPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand border-t-transparent" />
        </div>
      }
    >
      <BrainPageContent />
    </Suspense>
  );
}
