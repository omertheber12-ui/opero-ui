import type { Integration } from "@/lib/types";

type Category = Integration["category"];

interface IntegrationMeta {
  name: string;
  description: string;
  icon: string;
  category: Category;
  permissions: string[];
}

export const INTEGRATION_METADATA: Record<string, IntegrationMeta> = {
  gmail: {
    name: "Gmail",
    description: "קריאת מיילים, שליחה ומעקב אחרי תיבת הדואר",
    icon: "Mail",
    category: "communication",
    permissions: ["read_emails", "send_emails", "manage_labels"],
  },
  "google-calendar": {
    name: "Google Calendar",
    description: "גישה ליומן, יצירת אירועים ותזכורות",
    icon: "Calendar",
    category: "productivity",
    permissions: ["read_events", "create_events", "modify_events"],
  },
  whatsapp: {
    name: "WhatsApp",
    description: "שליחת הודעות, התראות וסיכומים לוואטסאפ",
    icon: "MessageSquare",
    category: "communication",
    permissions: ["send_messages", "read_messages"],
  },
  telegram: {
    name: "Telegram",
    description: "שליחת התראות והודעות אוטומטיות לטלגרם",
    icon: "Send",
    category: "communication",
    permissions: ["send_messages", "manage_bots"],
  },
  slack: {
    name: "Slack",
    description: "שליחת הודעות לערוצים, קריאת שיחות ואינטגרציה עם בוטים",
    icon: "Hash",
    category: "communication",
    permissions: ["read_channels", "send_messages", "manage_webhooks"],
  },
  monday: {
    name: "Monday.com",
    description: "ניהול משימות, מעקב דדליינים וסטטוסים מלוחות Monday",
    icon: "LayoutDashboard",
    category: "crm",
    permissions: ["read_boards", "update_items", "create_items"],
  },
  notion: {
    name: "Notion",
    description: "גישה לדפים, מסדי נתונים ויצירת תוכן ב-Notion",
    icon: "BookOpen",
    category: "productivity",
    permissions: ["read_pages", "create_pages", "update_databases"],
  },
  "google-drive": {
    name: "Google Drive",
    description: "ניהול קבצים, גיבוי ושיתוף מ-Google Drive",
    icon: "HardDrive",
    category: "storage",
    permissions: ["read_files", "upload_files", "manage_folders"],
  },
  github: {
    name: "GitHub",
    description: "מעקב אחרי Repositories, Issues ו-Pull Requests",
    icon: "Github",
    category: "development",
    permissions: ["read_repos", "manage_issues", "read_pull_requests"],
  },
  trello: {
    name: "Trello",
    description: "ניהול לוחות, כרטיסים ורשימות משימות ב-Trello",
    icon: "Trello",
    category: "productivity",
    permissions: ["read_boards", "create_cards", "update_cards"],
  },
};
