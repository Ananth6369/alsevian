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
import { BrandDiscovery } from "@/components/home/BrandDiscovery";
import { HOMEPAGE_DATA } from "@/lib/content/homepage";

export const metadata = constructMetadata({
  title: "Watch Brand Guides & Manufacture Histories — Alsevian",
  description:
    "Histories, manufacture capabilities, and landmark collections of premier watchmaking houses.",
});

export default function BrandsListingPage() {
  const articles = getPublishedContentByCategory("brands");

  const featured = articles.length > 0 ? articles[0] : null;
  const remaining = articles.length > 1 ? articles.slice(1) : [];

  return (
    <>
      <Section spacing="lg">
        <Container size="wide">
          {/* Page Header */}
          <div className="space-y-6 mb-12 max-w-3xl">
            <Breadcrumbs items={[{ label: "Watch Brands", href: "/brands" }]} />
            <Badge variant="aubergine">MANUFACTURE DIRECTORY</Badge>
            <DisplayHeading size="xl" as="h1">
              Watch Brand Guides & Histories
            </DisplayHeading>
            <EditorialSubhead>
              Explore the heritage, manufacture capabilities, landmark references, and philosophies of watchmaking houses.
            </EditorialSubhead>
          </div>

          {/* Featured Brand Guide */}
          {featured && <FeaturedArticleCard article={featured} />}

          {/* Remaining Articles */}
          {remaining.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4 border-t border-[var(--border-neutral)]">
              {remaining.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : !featured ? (
            <EmptyState
              title="No Brand Guides Published Currently"
              description="Manufacture profiles and brand histories are currently being written."
            />
          ) : null}
        </Container>
      </Section>

      {/* Luxury Watch Brand Index Grid */}
      <BrandDiscovery brands={HOMEPAGE_DATA.brands} />
    </>
  );
}
