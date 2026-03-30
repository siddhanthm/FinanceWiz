"use client";

import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MODEL_OPTIONS } from "@/lib/ai/providers";
import type { AIModelId } from "@/types/ai";

interface ModelSelectorProps {
  value: AIModelId;
  onChange: (modelId: AIModelId) => void;
}

// Group models by provider
const providers = [...new Set(MODEL_OPTIONS.map((m) => m.provider))];

export function ModelSelector({ value, onChange }: ModelSelectorProps) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as AIModelId)}>
      <SelectTrigger className="h-8 text-xs w-52">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {providers.map((provider) => (
          <SelectGroup key={provider}>
            <SelectLabel className="text-xs">{provider}</SelectLabel>
            {MODEL_OPTIONS.filter((m) => m.provider === provider).map((model) => (
              <SelectItem key={model.value} value={model.value} className="text-xs">
                {model.label}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}
