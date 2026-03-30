import { streamText } from "ai";
import { NextRequest } from "next/server";
import { z } from "zod";
import { MODEL_REGISTRY, DEFAULT_MODEL_ID } from "@/lib/ai/providers";
import { buildSystemPrompt } from "@/lib/ai/system-prompt";

const requestSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string(),
    })
  ),
  modelId: z.string().default(DEFAULT_MODEL_ID),
  context: z
    .object({
      ticker: z.string().optional(),
      companyName: z.string().optional(),
    })
    .optional(),
});

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = requestSchema.safeParse(body);

  if (!parsed.success) {
    return new Response(JSON.stringify({ error: parsed.error.flatten() }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { messages, modelId, context } = parsed.data;

  const model = MODEL_REGISTRY[modelId];
  if (!model) {
    return new Response(JSON.stringify({ error: `Unknown model: ${modelId}` }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const result = streamText({
    model,
    system: buildSystemPrompt(context),
    messages,
  });

  return result.toDataStreamResponse();
}
