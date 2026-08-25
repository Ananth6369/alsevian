import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getPublishedContentBySlug, getRelatedContent } from "@/lib/content/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildEditorialArticleSchema, buildBreadcrumbSchema } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { ArticleReadingLayout } from "@/components/editorial/ArticleReadingLayout";
import { SITE_CONFIG } from "@/lib/constants";

interface DynamicSlugPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: DynamicSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedContentBySlug(slug);

  if (!article) {
    return constructMetadata({
      title: "Content Not Found — Alsevian",
      description: "The requested education article could not be found.",
      noIndex: true,
    });
  }

  return constructMetadata({
    title: article.seo.title,
    description: article.seo.description,
    canonicalUrl: article.seo.canonicalUrl || `${SITE_CONFIG.url}/education/${article.slug}`,
    ogImage: article.featuredImage.src,
    ogType: "article",
    publishedTime: article.publishedAt,
    authors: [article.author.name],
  });
}

export default async function EducationArticlePage({ params }: DynamicSlugPageProps) {
  const { slug } = await params;
  const article = getPublishedContentBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedContent(article, 3);
  const breadcrumbs = [
    { label: "Education", href: "/education" },
    { label: article.title, href: `/education/${article.slug}` },
  ];

  const articleSchema = buildEditorialArticleSchema(article);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Education", item: "/education" },
    { name: article.title, item: `/education/${article.slug}` },
  ]);

  return (
    <Section spacing="none">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      <Container size="wide">
        <ArticleReadingLayout
          article={article}
          breadcrumbs={breadcrumbs}
          relatedArticles={related}
        />
      </Container>
    </Section>
  );
}
