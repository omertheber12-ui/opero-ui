export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role?: "admin" | "user";
  phone?: string;
  agentId?: string;
  createdAt: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface ChatContext {
  summary: string;
  relatedFiles: Array<{ name: string; type: string }>;
  quickActions: string[];
}

export interface Automation {
  id: string;
  name: string;
  description: string;
  frequency: string;
  lastRun: string;
  nextRun: string;
  status: "active" | "paused" | "error";
  enabled: boolean;
}

export interface ExecutionRecord {
  id: string;
  automationId: string;
  startedAt: string;
  completedAt: string;
  status: "success" | "failed" | "running";
  duration: number;
  output: string;
}

export interface Integration {
  id: string;
  platform: string;
  name: string;
  description: string;
  icon: string;
  category: "communication" | "productivity" | "crm" | "storage" | "development";
  connected: boolean;
  permissions: string[];
  connectedAt?: string;
}

export interface MemoryFact {
  id: string;
  fact: string;
  category: "preference" | "decision" | "fact";
  createdAt: string;
}

export interface FileItem {
  id: string;
  name: string;
  type: "pdf" | "image" | "document" | "spreadsheet" | "other";
  size: number;
  folder: string;
  createdAt: string;
  updatedAt: string;
}

export interface BrainIdentity {
  soulMd: string;
  userMd: string;
  memories: MemoryFact[];
}
