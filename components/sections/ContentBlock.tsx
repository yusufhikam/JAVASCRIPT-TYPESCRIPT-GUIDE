import type { ContentBlock as ContentBlockType } from "@/types";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { Callout } from "@/components/shared/Callout";

interface ContentBlockProps {
  block: ContentBlockType;
}

export function ContentBlock({ block }: ContentBlockProps) {
  return (
    <div
      id={block.id}
      className="scroll-mt-20 mb-8"
    >
      {/* Block title */}
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-0.5 h-4 rounded-full flex-shrink-0"
          style={{ backgroundColor: "var(--red)" }}
        />
        <h3
          className="text-[15px] font-medium leading-none"
          style={{ color: "var(--text-primary)" }}
        >
          {block.title}
        </h3>
      </div>

      {/* Description */}
      <p
        className="text-[13px] leading-relaxed mb-4 pl-3.5"
        style={{ color: "var(--text-secondary)" }}
      >
        {block.description}
      </p>

      {/* Code examples */}
      <div className="space-y-3">
        {block.examples.map((example, idx) => (
          <CodeBlock key={idx} example={example} />
        ))}
      </div>

      {/* Optional callout */}
      {block.callout && <Callout callout={block.callout} />}
    </div>
  );
}
