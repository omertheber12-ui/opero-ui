"use client";

import { useState, useCallback } from "react";
import { ChatMessageList } from "@/components/chat/message-list";
import { ChatInput } from "@/components/chat/chat-input";
import { ChatContextSidebar } from "@/components/chat/context-sidebar";
import { mockMessages, mockContext } from "@/lib/api/mock/chat";
import type { Message } from "@/lib/types";

const MOCK_RESPONSES = [
  "קיבלתי! אני מטפל בזה עכשיו.",
  "בדקתי ומצאתי כמה אפשרויות. רוצה שאפרט?",
  "מצוין, ביצעתי את השינויים. הכל מעודכן.",
  "אני מבין. תן לי רגע לבדוק את הנתונים.",
  "הנה מה שמצאתי - נראה שהכל תקין. צריך עוד משהו?",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);

  const handleSend = useCallback((content: string) => {
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      const assistantMessage: Message = {
        id: `msg-${Date.now()}-assistant`,
        role: "assistant",
        content:
          MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)],
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 1000);
  }, []);

  const handleQuickAction = useCallback(
    (action: string) => {
      handleSend(action);
    },
    [handleSend]
  );

  return (
    <div className="-m-6 flex h-[calc(100vh-3.5rem)]">
      <div className="flex flex-1 flex-col min-w-0">
        <ChatMessageList messages={messages} />
        <ChatInput onSend={handleSend} />
      </div>

      <div className="hidden lg:block">
        <ChatContextSidebar
          context={mockContext}
          onQuickAction={handleQuickAction}
        />
      </div>
    </div>
  );
}
