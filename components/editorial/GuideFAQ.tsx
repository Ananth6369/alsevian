import React from "react";
import { Surface } from "@/components/ui/Surface";
import { DisplayHeading } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface FAQItem {
  question: string;
  answer: string;
}

interface GuideFAQProps {
  items: FAQItem[];
  title?: string;
  className?: string;
}

export function GuideFAQ({
  items,
  title = "Frequently Asked Questions",
  className,
}: GuideFAQProps) {
  if (!items || items.length === 0) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className={cn("my-12 max-w-3xl mx-auto space-y-6", className)}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <DisplayHeading size="lg" as="h2" className="text-[var(--fg-aubergine)] border-b border-[var(--border-neutral)] pb-3">
        {title}
      </DisplayHeading>

      <div className="space-y-4 font-sans text-xs">
        {items.map((item, idx) => (
          <Surface key={idx} variant="white" className="border border-[var(--border-neutral)] rounded-xs overflow-hidden">
            <details className="group p-5 cursor-pointer">
              <summary className="font-serif font-semibold text-base text-[var(--fg-aubergine)] list-none flex items-center justify-between group-open:text-[var(--accent-aubergine)] transition-colors">
                <span>{item.question}</span>
                <span className="ml-4 text-lg font-mono transition-transform duration-200 group-open:rotate-180">
                  ↓
                </span>
              </summary>
              <p className="mt-3 pt-3 border-t border-[var(--border-neutral)]/60 text-[var(--fg-muted)] leading-relaxed">
                {item.answer}
              </p>
            </details>
          </Surface>
        ))}
      </div>
    </section>
  );
}
