import { openai } from "@ai-sdk/openai";
import { anthropic } from "@ai-sdk/anthropic";
import { createGroq } from "@ai-sdk/groq";
import type { LanguageModel } from "ai";

export interface ModelOption {
  value: string;
  label: string;
  provider: string;
  description: string;
}

const groq = createGroq();

// Registry maps model ID → Vercel AI SDK LanguageModel instance
// Add new models here to expose them in the UI
export const MODEL_REGISTRY: Record<string, LanguageModel> = {
  // OpenAI
  "gpt-4o": openai("gpt-4o"),
  "gpt-4o-mini": openai("gpt-4o-mini"),
  "o1-mini": openai("o1-mini"),

  // Anthropic / Claude
  "claude-opus-4-6": anthropic("claude-opus-4-6"),
  "claude-sonnet-4-6": anthropic("claude-sonnet-4-6"),
  "claude-haiku-4-5": anthropic("claude-haiku-4-5-20251001"),

  // Groq — open models with fast inference
  "llama-3.1-70b": groq("llama-3.1-70b-versatile"),
  "llama-3.1-8b": groq("llama-3.1-8b-instant"),
  "mixtral-8x7b": groq("mixtral-8x7b-32768"),
};

// UI-friendly list for the ModelSelector dropdown
export const MODEL_OPTIONS: ModelOption[] = [
  {
    value: "gpt-4o",
    label: "GPT-4o",
    provider: "OpenAI",
    description: "Most capable OpenAI model",
  },
  {
    value: "gpt-4o-mini",
    label: "GPT-4o Mini",
    provider: "OpenAI",
    description: "Fast & cost-efficient",
  },
  {
    value: "claude-opus-4-6",
    label: "Claude Opus 4.6",
    provider: "Anthropic",
    description: "Most capable Claude model",
  },
  {
    value: "claude-sonnet-4-6",
    label: "Claude Sonnet 4.6",
    provider: "Anthropic",
    description: "Balanced performance",
  },
  {
    value: "claude-haiku-4-5",
    label: "Claude Haiku 4.5",
    provider: "Anthropic",
    description: "Fast & lightweight",
  },
  {
    value: "llama-3.1-70b",
    label: "Llama 3.1 70B",
    provider: "Groq (Meta)",
    description: "Open model, fast inference",
  },
  {
    value: "mixtral-8x7b",
    label: "Mixtral 8x7B",
    provider: "Groq (Mistral)",
    description: "Open mixture-of-experts",
  },
];

export const DEFAULT_MODEL_ID = "claude-sonnet-4-6";
