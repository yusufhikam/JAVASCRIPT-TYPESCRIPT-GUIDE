import type { Callout as CalloutType } from "@/types";
import { Lightbulb, AlertTriangle, Info, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const CALLOUT_CONFIG = {
  tip: {
    icon: Lightbulb,
    borderColor: "#7ec8a0",
    bgColor: "rgba(126, 200, 160, 0.06)",
    iconColor: "#7ec8a0",
    labelColor: "#7ec8a0",
    label: "Tips",
  },
  warn: {
    icon: AlertTriangle,
    borderColor: "#e8b96a",
    bgColor: "rgba(232, 185, 106, 0.06)",
    iconColor: "#e8b96a",
    labelColor: "#e8b96a",
    label: "Perhatian",
  },
  info: {
    icon: Info,
    borderColor: "#6ab0e8",
    bgColor: "rgba(106, 176, 232, 0.06)",
    iconColor: "#6ab0e8",
    labelColor: "#6ab0e8",
    label: "Info",
  },
  danger: {
    icon: AlertCircle,
    borderColor: "#E8271A",
    bgColor: "rgba(232, 39, 26, 0.06)",
    iconColor: "#E8271A",
    labelColor: "#E8271A",
    label: "Penting",
  },
} as const;

interface CalloutProps {
  callout: CalloutType;
  className?: string;
}

export function Callout({ callout, className }: CalloutProps) {
  const config = CALLOUT_CONFIG[callout.type];
  const Icon = config.icon;

  return (
    <div
      className={cn("rounded border-l-2 px-4 py-3 my-4", className)}
      style={{
        borderLeftColor: config.borderColor,
        backgroundColor: config.bgColor,
        borderColor: "var(--border)",
        borderLeftWidth: "2px",
      }}
    >
      <div className="flex items-start gap-2.5">
        <Icon
          size={14}
          className="mt-0.5 flex-shrink-0"
          style={{ color: config.iconColor }}
        />
        <div>
          {callout.title && (
            <p
              className="text-[12px] font-medium mb-1"
              style={{ color: config.labelColor }}
            >
              {callout.title}
            </p>
          )}
          <p
            className="text-[13px] leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {callout.content}
          </p>
        </div>
      </div>
    </div>
  );
}
