"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockSoulMd, mockUserMd } from "@/lib/api/mock/brain";

export function IdentityEditor() {
  const [soulMd, setSoulMd] = useState(mockSoulMd);
  const [userMd, setUserMd] = useState(mockUserMd);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">
            זהות הסוכן (SOUL.md)
          </label>
          <textarea
            value={soulMd}
            onChange={(e) => setSoulMd(e.target.value)}
            className="min-h-[400px] w-full resize-y rounded-lg border border-input bg-card p-4 font-mono text-sm leading-relaxed text-card-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-3 focus:ring-ring/50 dark:bg-input/30"
            dir="auto"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            פרופיל משתמש (USER.md)
          </label>
          <textarea
            value={userMd}
            onChange={(e) => setUserMd(e.target.value)}
            className="min-h-[400px] w-full resize-y rounded-lg border border-input bg-card p-4 font-mono text-sm leading-relaxed text-card-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-3 focus:ring-ring/50 dark:bg-input/30"
            dir="auto"
          />
        </div>
      </div>

      <div className="flex justify-start">
        <Button onClick={handleSave} className="gap-2">
          <Save className="size-4" />
          {saved ? "נשמר!" : "שמור שינויים"}
        </Button>
      </div>
    </div>
  );
}
