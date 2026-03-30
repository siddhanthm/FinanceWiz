"use client";

import { useChat } from "ai/react";
import { useState } from "react";
import { DEFAULT_MODEL_ID } from "@/lib/ai/providers";
import type { AIModelId, ChatContext } from "@/types/ai";

export function useAIChat(context?: ChatContext) {
  const [modelId, setModelId] = useState<AIModelId>(DEFAULT_MODEL_ID as AIModelId);

  const chat = useChat({
    api: "/api/ai/chat",
    body: { modelId, context },
  });

  return { ...chat, modelId, setModelId };
}
