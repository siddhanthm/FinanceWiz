import { ExternalLink, FileText, Calendar, Newspaper, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { IRLink, IRLinkType } from "@/types/stock";

const TYPE_ICONS: Record<IRLinkType, React.ComponentType<{ className?: string }>> = {
  "investor-relations": BookOpen,
  earnings: Calendar,
  "sec-filings": FileText,
  "investor-day": Calendar,
  "press-release": Newspaper,
  "annual-report": BookOpen,
};

const TYPE_LABELS: Record<IRLinkType, string> = {
  "investor-relations": "Investor Relations",
  earnings: "Earnings",
  "sec-filings": "SEC Filings",
  "investor-day": "Investor Day",
  "press-release": "Press Release",
  "annual-report": "Annual Report",
};

interface IRLinksPanelProps {
  links: IRLink[];
}

export function IRLinksPanel({ links }: IRLinksPanelProps) {
  if (links.length === 0) return null;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Investor Relations</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          {links.map((link, idx) => {
            const Icon = TYPE_ICONS[link.type] ?? ExternalLink;
            return (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-accent transition-colors group"
              >
                <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                <span className="flex-1 truncate">{link.label}</span>
                <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </a>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
