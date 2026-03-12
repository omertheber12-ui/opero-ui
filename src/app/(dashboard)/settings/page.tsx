"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import {
  Key,
  Copy,
  RefreshCw,
  Sun,
  Moon,
  Bell,
  Globe,
  CalendarClock,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [apiKey] = useState("sk-proj-a8f3****************************9d2e");
  const [copied, setCopied] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState<"he" | "en">("he");

  function handleCopy() {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleRegenerate() {
    // mock
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">הגדרות</h1>
        <p className="text-muted-foreground">נהל את ההגדרות והעדפות החשבון</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* API Keys */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="size-5 text-brand" />
              מפתחות API
            </CardTitle>
            <CardDescription>
              מפתח הגישה שלך לממשק ה-API של Opero
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2">
              <Input
                value={apiKey}
                readOnly
                className="font-mono text-xs"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopy}
                title="העתק"
              >
                {copied ? (
                  <Check className="size-4 text-success" />
                ) : (
                  <Copy className="size-4" />
                )}
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleRegenerate}
                title="חדש מפתח"
              >
                <RefreshCw className="size-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              שמור על המפתח בסוד. לעולם אל תשתף אותו בקוד פומבי.
            </p>
          </CardContent>
        </Card>

        <Separator />

        {/* Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sun className="size-5 text-brand" />
              העדפות
            </CardTitle>
            <CardDescription>
              התאם את המראה וההתנהגות של הממשק
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === "dark" ? (
                  <Moon className="size-4 text-muted-foreground" />
                ) : (
                  <Sun className="size-4 text-muted-foreground" />
                )}
                <div>
                  <p className="text-sm font-medium">ערכת נושא</p>
                  <p className="text-xs text-muted-foreground">
                    {theme === "dark" ? "מצב כהה" : "מצב בהיר"}
                  </p>
                </div>
              </div>
              <Switch
                checked={theme === "dark"}
                onCheckedChange={(checked) =>
                  setTheme(checked ? "dark" : "light")
                }
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">שפה</p>
                  <p className="text-xs text-muted-foreground">
                    {language === "he" ? "עברית" : "English"}
                  </p>
                </div>
              </div>
              <div className="flex gap-1.5">
                <Button
                  variant={language === "he" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLanguage("he")}
                >
                  עברית
                </Button>
                <Button
                  variant={language === "en" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLanguage("en")}
                >
                  English
                </Button>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">התראות</p>
                  <p className="text-xs text-muted-foreground">
                    קבל התראות על אוטומציות ופעולות
                  </p>
                </div>
              </div>
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </div>
          </CardContent>
        </Card>

        <Separator />

        {/* Billing */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarClock className="size-5 text-brand" />
              חיוב
            </CardTitle>
            <CardDescription>ניהול מנוי ותשלומים</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center gap-3 rounded-lg bg-muted/50 py-10">
              <CalendarClock className="size-10 text-muted-foreground" />
              <div className="text-center">
                <p className="font-medium">בקרוב</p>
                <p className="text-sm text-muted-foreground">
                  ניהול חיוב ומנויים יהיה זמין בקרוב
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
