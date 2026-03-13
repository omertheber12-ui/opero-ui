import apiClient from "./client";
import type {
  Message,
  ChatContext,
  Automation,
  ExecutionRecord,
  Integration,
  FileItem,
  User,
} from "@/lib/types";

const USE_MOCK = !process.env.NEXT_PUBLIC_API_URL;

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export interface LoginResponse {
  success: boolean;
  token: string;
  user: User;
}

export const authApi = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    if (USE_MOCK) {
      await delay(500);
      return {
        success: true,
        token: "mock_jwt_token_opero_2026",
        user: {
          id: "user_123",
          name: "עומר",
          email,
          createdAt: "2026-03-01",
        },
      };
    }
    const { data } = await apiClient.post<LoginResponse>("/auth/login", {
      email,
      password,
    });
    return data;
  },

  me: async (): Promise<User> => {
    if (USE_MOCK) {
      await delay(300);
      return {
        id: "user_123",
        name: "עומר",
        email: "user@example.com",
        phone: "+972507667233",
        agentId: "customer-667233",
        createdAt: "2026-03-01",
      };
    }
    const { data } = await apiClient.get<User>("/auth/me");
    return data;
  },
};

// ---------------------------------------------------------------------------
// Chat
// ---------------------------------------------------------------------------

export interface MessagesResponse {
  messages: Message[];
  hasMore: boolean;
}

export const chatApi = {
  getMessages: async (limit = 50): Promise<MessagesResponse> => {
    if (USE_MOCK) {
      const { mockMessages } = await import("./mock/chat");
      await delay(400);
      return { messages: mockMessages, hasMore: false };
    }
    const { data } = await apiClient.get<MessagesResponse>(
      `/chat/messages?limit=${limit}`,
    );
    return data;
  },

  send: async (message: string): Promise<Message> => {
    if (USE_MOCK) {
      await delay(800);
      const responses = [
        "קיבלתי! אני מטפל בזה עכשיו.",
        "בדקתי ומצאתי כמה אפשרויות. רוצה שאפרט?",
        "מצוין, ביצעתי את השינויים. הכל מעודכן.",
        "אני מבין. תן לי רגע לבדוק את הנתונים.",
        "הנה מה שמצאתי - נראה שהכל תקין. צריך עוד משהו?",
      ];
      return {
        id: `msg-${Date.now()}-assistant`,
        role: "assistant",
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toISOString(),
      };
    }
    const { data } = await apiClient.post<Message>("/chat/send", { message });
    return data;
  },

  getContext: async (): Promise<ChatContext> => {
    if (USE_MOCK) {
      const { mockContext } = await import("./mock/chat");
      await delay(200);
      return mockContext;
    }
    const { data } = await apiClient.get<ChatContext>("/chat/context");
    return data;
  },
};

// ---------------------------------------------------------------------------
// Automations
// ---------------------------------------------------------------------------

export interface AutomationsListResponse {
  automations: Automation[];
}

export interface AutomationDetailResponse {
  automation: Automation;
  executions: ExecutionRecord[];
}

export const automationsApi = {
  list: async (): Promise<Automation[]> => {
    if (USE_MOCK) {
      const { mockAutomations } = await import("./mock/automations");
      await delay(400);
      return mockAutomations;
    }
    const { data } =
      await apiClient.get<AutomationsListResponse>("/automations");
    return data.automations;
  },

  get: async (
    id: string,
  ): Promise<{ automation: Automation; executions: ExecutionRecord[] }> => {
    if (USE_MOCK) {
      const { mockAutomations, mockExecutionHistory } = await import(
        "./mock/automations"
      );
      await delay(300);
      const automation = mockAutomations.find((a) => a.id === id);
      if (!automation) throw new Error("Automation not found");
      return {
        automation,
        executions: mockExecutionHistory[id] ?? [],
      };
    }
    const { data } = await apiClient.get<AutomationDetailResponse>(
      `/automations/${id}`,
    );
    return { automation: data.automation, executions: data.executions };
  },

  create: async (payload: Partial<Automation>): Promise<Automation> => {
    if (USE_MOCK) {
      await delay(500);
      return {
        id: `auto-${Date.now()}`,
        name: payload.name ?? "New Automation",
        description: payload.description ?? "",
        frequency: payload.frequency ?? "",
        lastRun: "",
        nextRun: "",
        status: "active",
        enabled: true,
        ...payload,
      } as Automation;
    }
    const { data } = await apiClient.post<Automation>(
      "/automations",
      payload,
    );
    return data;
  },

  update: async (
    id: string,
    payload: Partial<Automation>,
  ): Promise<Automation> => {
    if (USE_MOCK) {
      const { mockAutomations } = await import("./mock/automations");
      await delay(400);
      const existing = mockAutomations.find((a) => a.id === id);
      if (!existing) throw new Error("Automation not found");
      return { ...existing, ...payload };
    }
    const { data } = await apiClient.put<Automation>(
      `/automations/${id}`,
      payload,
    );
    return data;
  },

  delete: async (id: string): Promise<void> => {
    if (USE_MOCK) {
      await delay(300);
      return;
    }
    await apiClient.delete(`/automations/${id}`);
  },
};

// ---------------------------------------------------------------------------
// Integrations
// ---------------------------------------------------------------------------

import { INTEGRATION_METADATA } from "@/lib/integration-metadata";

interface BackendIntegration {
  platform: string;
  connected: boolean;
  connectedAt?: string;
  email?: string;
}

export interface ConnectResponse {
  authUrl: string;
}

export const integrationsApi = {
  list: async (): Promise<Integration[]> => {
    if (USE_MOCK) {
      const { mockIntegrations } = await import("./mock/integrations");
      await delay(400);
      return mockIntegrations;
    }
    const { data } = await apiClient.get<{
      integrations: BackendIntegration[];
    }>("/integrations");
    return data.integrations.map(enrichIntegration);
  },

  status: async (platform: string): Promise<BackendIntegration> => {
    if (USE_MOCK) {
      const { mockIntegrations } = await import("./mock/integrations");
      await delay(200);
      const found = mockIntegrations.find((i) => i.platform === platform);
      return {
        platform,
        connected: found?.connected ?? false,
      };
    }
    const { data } = await apiClient.get<BackendIntegration>(
      `/integrations/${platform}/status`,
    );
    return data;
  },

  connect: async (platform: string): Promise<ConnectResponse> => {
    if (USE_MOCK) {
      await delay(500);
      return { authUrl: `https://mock-oauth.example.com/auth/${platform}` };
    }
    const { data } = await apiClient.get<ConnectResponse>(
      `/integrations/${platform}/connect`,
    );
    return data;
  },

  disconnect: async (platform: string): Promise<void> => {
    if (USE_MOCK) {
      await delay(400);
      return;
    }
    await apiClient.post(`/integrations/${platform}/disconnect`);
  },
};

function enrichIntegration(backend: BackendIntegration): Integration {
  const meta = INTEGRATION_METADATA[backend.platform];
  return {
    id: `int-${backend.platform}`,
    platform: backend.platform,
    name: meta?.name ?? backend.platform,
    description: meta?.description ?? "",
    icon: meta?.icon ?? "Plug",
    category: meta?.category ?? "productivity",
    connected: backend.connected,
    permissions: meta?.permissions ?? [],
    connectedAt: backend.connectedAt,
  };
}

// ---------------------------------------------------------------------------
// Files
// ---------------------------------------------------------------------------

export const filesApi = {
  list: async (): Promise<FileItem[]> => {
    if (USE_MOCK) {
      const { mockFiles } = await import("./mock/files");
      await delay(400);
      return mockFiles;
    }
    const { data } = await apiClient.get<{ files: FileItem[] }>("/files");
    return data.files;
  },

  upload: async (file: File): Promise<FileItem> => {
    if (USE_MOCK) {
      await delay(1000);
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      let type: FileItem["type"] = "other";
      if (ext === "pdf") type = "pdf";
      else if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(ext))
        type = "image";
      else if (["doc", "docx", "txt", "md"].includes(ext)) type = "document";
      else if (["xls", "xlsx", "csv"].includes(ext)) type = "spreadsheet";

      return {
        id: `file-${Date.now()}`,
        name: file.name,
        type,
        size: file.size,
        folder: "העלאות",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }

    const formData = new FormData();
    formData.append("file", file);

    const { data } = await apiClient.post<FileItem>("/files/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  },

  delete: async (id: string): Promise<void> => {
    if (USE_MOCK) {
      await delay(300);
      return;
    }
    await apiClient.delete(`/files/${id}`);
  },
};

// ---------------------------------------------------------------------------
// WebSocket helper
// ---------------------------------------------------------------------------

export function createChatWebSocket(
  token: string,
  onMessage: (msg: Message) => void,
  onError?: (err: Event) => void,
): { close: () => void } {
  if (USE_MOCK) {
    return { close: () => {} };
  }

  const wsUrl =
    process.env.NEXT_PUBLIC_WS_URL || "wss://api.opero-ai.com/chat/ws";
  let ws: WebSocket | null = null;
  let reconnectAttempts = 0;
  let disposed = false;

  function connect() {
    if (disposed) return;
    ws = new WebSocket(`${wsUrl}?token=${token}`);

    ws.onopen = () => {
      reconnectAttempts = 0;
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as Message;
        onMessage(data);
      } catch {
        // ignore non-JSON frames
      }
    };

    ws.onerror = (event) => {
      onError?.(event);
    };

    ws.onclose = () => {
      if (disposed) return;
      const backoff = Math.min(1000 * 2 ** reconnectAttempts, 30_000);
      reconnectAttempts++;
      setTimeout(connect, backoff);
    };
  }

  connect();

  return {
    close: () => {
      disposed = true;
      ws?.close();
    },
  };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
