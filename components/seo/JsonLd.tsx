import React from "react";

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders inline JSON-LD script element safely for Next.js App Router.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
