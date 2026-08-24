import React from "react";
import { StructuredBodyBlock } from "@/lib/content/types";
import { BodyText, DisplayHeading } from "@/components/ui/Typography";
import { AspectRatioImage } from "@/components/ui/AspectRatioImage";
import { Divider } from "@/components/ui/Divider";
import { EditorialBlockquote } from "@/components/editorial/EditorialBlockquote";
import { CalloutBlock } from "./blocks/CalloutBlock";
import { TableBlock } from "./blocks/TableBlock";
import { slugify, cn } from "@/lib/utils";

interface ArticleBodyProps {
  blocks: StructuredBodyBlock[];
  className?: string;
}

export function ArticleBody({ blocks, className }: ArticleBodyProps) {
  return (
    <div className={cn("space-y-6 max-w-3xl mx-auto leading-relaxed", className)}>
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "paragraph":
            return (
              <BodyText key={idx} size="lg" className="text-[var(--fg-charcoal)] leading-relaxed">
                {block.content}
              </BodyText>
            );

          case "heading":
            return (
              <DisplayHeading
                key={idx}
                id={slugify(block.content)}
                size={block.level === 2 ? "md" : "sm"}
                as={block.level === 2 ? "h2" : "h3"}
                className="pt-8 pb-2 border-b border-[var(--border-neutral)]/40 scroll-mt-24"
              >
                {block.content}
              </DisplayHeading>
            );

          case "image":
            return (
              <div key={idx} className="my-8">
                <AspectRatioImage
                  src={block.image.src}
                  alt={block.image.alt}
                  aspectRatio="16/9"
                  caption={block.image.caption || block.image.credit}
                />
              </div>
            );

          case "quote":
            return (
              <EditorialBlockquote
                key={idx}
                quote={block.quote}
                attribution={block.attribution}
                source={block.source}
              />
            );

          case "callout":
            return (
              <CalloutBlock
                key={idx}
                title={block.title}
                text={block.text}
                variant={block.variant}
              />
            );

          case "bulletList":
            return (
              <ul
                key={idx}
                className="list-disc list-inside my-6 space-y-2.5 font-sans text-base text-[var(--fg-charcoal)] pl-2"
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="leading-relaxed">
                    <span className="ml-2">{item}</span>
                  </li>
                ))}
              </ul>
            );

          case "numberedList":
            return (
              <ol
                key={idx}
                className="list-decimal list-inside my-6 space-y-2.5 font-sans text-base text-[var(--fg-charcoal)] pl-2"
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="leading-relaxed font-medium">
                    <span className="font-normal ml-2">{item}</span>
                  </li>
                ))}
              </ol>
            );

          case "divider":
            return <Divider key={idx} variant="subtle" className="my-10" />;

          case "table":
            return (
              <TableBlock
                key={idx}
                headers={block.headers}
                rows={block.rows}
              />
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
