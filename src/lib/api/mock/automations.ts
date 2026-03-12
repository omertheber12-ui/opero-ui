import type { Automation, ExecutionRecord } from "@/lib/types";

export const mockAutomations: Automation[] = [
  {
    id: "auto-001",
    name: "סיכום יומי של מיילים",
    description:
      "סורק את תיבת ה-Gmail כל בוקר, מסנן ספאם ושולח סיכום של מיילים חשובים לוואטסאפ",
    frequency: "כל יום ב-07:00",
    lastRun: "2026-03-12T07:00:00.000Z",
    nextRun: "2026-03-13T07:00:00.000Z",
    status: "active",
    enabled: true,
  },
  {
    id: "auto-002",
    name: "תזכורות פגישות מהיומן",
    description:
      "שולח תזכורת בוואטסאפ 30 דקות לפני כל פגישה מ-Google Calendar כולל תקציר לקוח",
    frequency: "לפני כל פגישה",
    lastRun: "2026-03-12T09:30:00.000Z",
    nextRun: "2026-03-12T13:30:00.000Z",
    status: "active",
    enabled: true,
  },
  {
    id: "auto-003",
    name: "גיבוי קבצים שבועי",
    description:
      "מגבה את כל הקבצים החדשים מ-Google Drive לתיקיית ארכיון ושולח דוח סיכום",
    frequency: "כל יום שישי ב-22:00",
    lastRun: "2026-03-07T22:00:00.000Z",
    nextRun: "2026-03-14T22:00:00.000Z",
    status: "active",
    enabled: true,
  },
  {
    id: "auto-004",
    name: "מעקב משימות Monday.com",
    description:
      "בודק משימות שעברו דדליין ב-Monday.com ושולח התראה עם רשימת משימות דחופות",
    frequency: "כל יום ב-09:00",
    lastRun: "2026-03-12T09:00:00.000Z",
    nextRun: "2026-03-13T09:00:00.000Z",
    status: "paused",
    enabled: false,
  },
  {
    id: "auto-005",
    name: "סיכום שבועי לצוות בסלאק",
    description:
      "מכין סיכום שבועי של פעילות הצוות מ-Slack ו-Monday.com ומפרסם בערוץ הצוות",
    frequency: "כל יום ראשון ב-08:00",
    lastRun: "2026-03-08T08:00:00.000Z",
    nextRun: "2026-03-15T08:00:00.000Z",
    status: "active",
    enabled: true,
  },
  {
    id: "auto-006",
    name: "ניטור שגיאות GitHub",
    description:
      "עוקב אחרי Issues חדשים ו-PR failures ב-GitHub ושולח התראה מיידית לטלגרם",
    frequency: "כל 15 דקות",
    lastRun: "2026-03-12T10:45:00.000Z",
    nextRun: "2026-03-12T11:00:00.000Z",
    status: "error",
    enabled: true,
  },
];

export const mockExecutionHistory: Record<string, ExecutionRecord[]> = {
  "auto-001": [
    {
      id: "exec-001a",
      automationId: "auto-001",
      startedAt: "2026-03-12T07:00:00.000Z",
      completedAt: "2026-03-12T07:00:18.000Z",
      status: "success",
      duration: 18000,
      output: "נסרקו 47 מיילים, סוננו 31 ספאם, נשלח סיכום של 16 מיילים חשובים",
    },
    {
      id: "exec-001b",
      automationId: "auto-001",
      startedAt: "2026-03-11T07:00:00.000Z",
      completedAt: "2026-03-11T07:00:22.000Z",
      status: "success",
      duration: 22000,
      output: "נסרקו 53 מיילים, סוננו 40 ספאם, נשלח סיכום של 13 מיילים חשובים",
    },
    {
      id: "exec-001c",
      automationId: "auto-001",
      startedAt: "2026-03-10T07:00:00.000Z",
      completedAt: "2026-03-10T07:00:15.000Z",
      status: "success",
      duration: 15000,
      output: "נסרקו 38 מיילים, סוננו 25 ספאם, נשלח סיכום של 13 מיילים חשובים",
    },
  ],
  "auto-002": [
    {
      id: "exec-002a",
      automationId: "auto-002",
      startedAt: "2026-03-12T09:30:00.000Z",
      completedAt: "2026-03-12T09:30:04.000Z",
      status: "success",
      duration: 4000,
      output: 'נשלחה תזכורת לפגישה "סינק שבועי עם צוות פיתוח" ב-10:00',
    },
    {
      id: "exec-002b",
      automationId: "auto-002",
      startedAt: "2026-03-11T14:30:00.000Z",
      completedAt: "2026-03-11T14:30:06.000Z",
      status: "success",
      duration: 6000,
      output:
        'נשלחה תזכורת לפגישה "פגישת סטטוס עם לקוח - חברת אלפא" ב-15:00 + תקציר לקוח',
    },
  ],
  "auto-003": [
    {
      id: "exec-003a",
      automationId: "auto-003",
      startedAt: "2026-03-07T22:00:00.000Z",
      completedAt: "2026-03-07T22:03:45.000Z",
      status: "success",
      duration: 225000,
      output: "גובו 23 קבצים חדשים (148 MB) לתיקיית ארכיון. דוח נשלח למייל.",
    },
  ],
  "auto-006": [
    {
      id: "exec-006a",
      automationId: "auto-006",
      startedAt: "2026-03-12T10:45:00.000Z",
      completedAt: "2026-03-12T10:45:03.000Z",
      status: "failed",
      duration: 3000,
      output: "שגיאה: GitHub API rate limit exceeded. ניסיון חוזר בעוד 15 דקות.",
    },
    {
      id: "exec-006b",
      automationId: "auto-006",
      startedAt: "2026-03-12T10:30:00.000Z",
      completedAt: "2026-03-12T10:30:02.000Z",
      status: "success",
      duration: 2000,
      output: "נבדקו 3 repos, אין issues חדשים או PR failures.",
    },
  ],
};
