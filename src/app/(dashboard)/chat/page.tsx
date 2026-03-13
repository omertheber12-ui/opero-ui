"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { toast } from "sonner";
import { ChatMessageList } from "@/components/chat/message-list";
import { ChatInput } from "@/components/chat/chat-input";
import { ChatContextSidebar } from "@/components/chat/context-sidebar";
import { ChatSkeleton } from "@/components/shared/loading-skeleton";
import { chatApi, createChatWebSocket } from "@/lib/api/services";
import type { Message, ChatContext } from "@/lib/types";

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [context, setContext] = useState<ChatContext | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const wsRef = useRef<{ close: () => void } | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const [msgRes, ctx] = await Promise.all([
          chatApi.getMessages(),
          chatApi.getContext(),
        ]);
        setMessages(msgRes.messages);
        setContext(ctx);
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Failed to load messages",
        );
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("jwt_token");
    if (!token) return;

    wsRef.current = createChatWebSocket(
      token,
      (msg) => {
        setMessages((prev) => {
          if (prev.some((m) => m.id === msg.id)) return prev;
          return [...prev, msg];
        });
      },
      () => {
        /* reconnects automatically */
      },
    );

    return () => wsRef.current?.close();
  }, []);

  const handleSend = useCallback(async (content: string) => {
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setSending(true);

    try {
      const assistantMessage = await chatApi.send(content);
      setMessages((prev) => {
        if (prev.some((m) => m.id === assistantMessage.id)) return prev;
        return [...prev, assistantMessage];
      });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to send message",
      );
    } finally {
      setSending(false);
    }
  }, []);

  const handleQuickAction = useCallback(
    (action: string) => {
      handleSend(action);
    },
    [handleSend],
  );

  if (loading) {
    return (
      <div className="-m-6 flex h-[calc(100vh-3.5rem)]">
        <div className="flex flex-1 flex-col min-w-0 p-6">
          <ChatSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="-m-6 flex h-[calc(100vh-3.5rem)]">
      <div className="flex flex-1 flex-col min-w-0">
        <ChatMessageList messages={messages} />
        <ChatInput onSend={handleSend} disabled={sending} />
      </div>

      {context && (
        <div className="hidden lg:block">
          <ChatContextSidebar
            context={context}
            onQuickAction={handleQuickAction}
          />
        </div>
      )}
    </div>
  );
}
