import React from "react";
import { getPublishedContentByCategory } from "@/lib/content/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { FeaturedArticleCard } from "@/components/editorial/FeaturedArticleCard";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { EmptyState } from "@/components/editorial/EmptyState";

export const metadata = constructMetadata({
  title: "Editorial Stories & Horological Research — Alsevian",
  description:
    "In-depth horological research, design architecture essays, and historical spotlight features.",
});

export default function EditorialListingPage() {
  const articles = getPublishedContentByCategory("editorial");

  const featured = articles.length > 0 ? articles[0] : null;
  const remaining = articles.length > 1 ? articles.slice(1) : [];

  return (
    <Section spacing="lg">
      <Container size="wide">
        {/* Page Header */}
        <div className="space-y-6 mb-12 max-w-3xl">
          <Breadcrumbs items={[{ label: "Editorial Stories", href: "/editorial" }]} />
          <Badge variant="aubergine">JOURNALISM & ESSAYS</Badge>
          <DisplayHeading size="xl" as="h1">
            Editorial Stories & Horological Essays
          </DisplayHeading>
          <EditorialSubhead>
            In-depth horological research, design architecture essays, and historical spotlight features produced by Alsevian.
          </EditorialSubhead>
        </div>

        {/* Featured Story Spotlight */}
        {featured && <FeaturedArticleCard article={featured} />}

        {/* Remaining Stories Grid */}
        {remaining.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4 border-t border-[var(--border-neutral)]">
            {remaining.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : !featured ? (
          <EmptyState
            title="No Editorial Stories Published Currently"
            description="Deep-dive horological essays are currently being prepared for publication."
          />
        ) : null}
      </Container>
    </Section>
  );
}
