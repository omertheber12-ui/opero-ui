"use client";

import { format } from "date-fns";
import { cn } from "@/lib/utils";
import type { Message } from "@/lib/types";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex max-w-[80%] items-end gap-2 animate-pop-in",
        isUser ? "self-start" : "self-end flex-row-reverse"
      )}
    >
      <div
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
          isUser
            ? "bg-secondary text-secondary-foreground"
            : "bg-brand text-white"
        )}
      >
        {isUser ? "ע" : "O"}
      </div>

      <div className="flex flex-col gap-1">
        <div
          className={cn(
            "rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap",
            isUser
              ? "bg-primary text-primary-foreground rounded-br-sm"
              : "bg-card ring-1 ring-foreground/10 rounded-bl-sm"
          )}
        >
          {message.content}
        </div>
        <span className="px-1 text-[0.65rem] text-muted-foreground">
          {format(new Date(message.timestamp), "HH:mm")}
        </span>
      </div>
    </div>
  );
}
