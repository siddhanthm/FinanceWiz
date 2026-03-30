import type { MODEL_OPTIONS } from "@/lib/ai/providers";

// Union of valid model IDs — derived from the registry keys
export type AIModelId =
  | "gpt-4o"
  | "gpt-4o-mini"
  | "o1-mini"
  | "claude-opus-4-6"
  | "claude-sonnet-4-6"
  | "claude-haiku-4-5"
  | "llama-3.1-70b"
  | "llama-3.1-8b"
  | "mixtral-8x7b";

export type ModelOption = (typeof MODEL_OPTIONS)[number];

// Context passed with each chat request to personalize the AI response
export interface ChatContext {
  ticker?: string;
  companyName?: string;
}

export interface ChatRequest {
  messages: Array<{ role: "user" | "assistant"; content: string }>;
  modelId: AIModelId;
  context?: ChatContext;
}
