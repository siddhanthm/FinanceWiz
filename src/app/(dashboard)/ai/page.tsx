import type { Metadata } from "next";
import { ChatPanel } from "@/components/ai/ChatPanel";

export const metadata: Metadata = {
  title: "AI Research Assistant",
};

export default function AIPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">AI Research Assistant</h1>
        <p className="text-muted-foreground mt-1">
          Ask questions about stocks, financial metrics, market trends, and more.
        </p>
      </div>
      <ChatPanel />
    </div>
  );
}
