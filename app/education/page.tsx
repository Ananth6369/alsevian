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
  title: "Horological Education & Technical Research — Alsevian",
  description:
    "Clear technical explanations of mechanical movements, complications, escapements, and finishing standards.",
});

export default function EducationListingPage() {
  const articles = getPublishedContentByCategory("education");

  const featured = articles.length > 0 ? articles[0] : null;
  const remaining = articles.length > 1 ? articles.slice(1) : [];

  return (
    <Section spacing="lg">
      <Container size="wide">
        {/* Page Header */}
        <div className="space-y-6 mb-12 max-w-3xl">
          <Breadcrumbs items={[{ label: "Horological Education", href: "/education" }]} />
          <Badge variant="champagne">EDUCATIONAL ARCHIVE</Badge>
          <DisplayHeading size="xl" as="h1">
            Horological Education & Mechanics
          </DisplayHeading>
          <EditorialSubhead>
            Clear, calm explanations of mechanical movements, complications, finishing standards, and horological terminology.
          </EditorialSubhead>
        </div>

        {/* Featured Spotlight Card */}
        {featured && <FeaturedArticleCard article={featured} />}

        {/* Remaining Articles Grid */}
        {remaining.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4 border-t border-[var(--border-neutral)]">
            {remaining.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : !featured ? (
          <EmptyState
            title="No Education Articles Currently Available"
            description="Technical movement breakdowns and escapement guides are currently being prepared."
          />
        ) : null}
      </Container>
    </Section>
  );
}
