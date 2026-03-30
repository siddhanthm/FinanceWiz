"use client";

import { useRef, useEffect } from "react";
import { Bot } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ModelSelector } from "./ModelSelector";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { useAIChat } from "@/hooks/useAIChat";
import type { ChatContext } from "@/types/ai";

interface ChatPanelProps {
  context?: ChatContext;
  className?: string;
}

export function ChatPanel({ context, className }: ChatPanelProps) {
  const { messages, input, handleInputChange, handleSubmit, isLoading, stop, modelId, setModelId } =
    useAIChat(context);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between pb-2 border-b">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Bot className="h-4 w-4" />
          AI Research Assistant
        </div>
        <ModelSelector value={modelId} onChange={setModelId} />
      </CardHeader>
      <CardContent className="flex flex-col gap-4 p-4">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 min-h-48 max-h-96">
          {messages.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-8">
              Ask me anything about this stock or the market.
            </p>
          )}
          {messages.map((m) => (
            <ChatMessage key={m.id} role={m.role as "user" | "assistant"} content={m.content} />
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <ChatInput
          value={input}
          onChange={(v) => handleInputChange({ target: { value: v } } as React.ChangeEvent<HTMLInputElement>)}
          onSubmit={handleSubmit}
          onStop={stop}
          isLoading={isLoading}
        />
      </CardContent>
    </Card>
  );
}
