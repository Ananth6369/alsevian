export interface EditorialAuthor {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
  publishedArticleCount?: number;
}

export const SAMPLE_AUTHORS: EditorialAuthor[] = [
  {
    id: "author-julian-vance",
    slug: "julian-vance",
    name: "Julian Vance",
    role: "Senior Horological Editor",
    bio: "Specializing in mechanical movement architecture, chronograph complications, and Japanese manufacture histories.",
    socialLinks: {
      twitter: "https://twitter.com/julianvance",
    },
    publishedArticleCount: 12,
  },
  {
    id: "author-clara-dupont",
    slug: "clara-dupont",
    name: "Clara Dupont",
    role: "High Luxury & Heritage Specialist",
    bio: "Focusing on Swiss haute horlogerie, vintage reference provenance, artisan leathercraft, and high jewelry craftsmanship.",
    socialLinks: {
      linkedin: "https://linkedin.com/in/claradupont",
    },
    publishedArticleCount: 8,
  },
  {
    id: "author-alsevian-staff",
    slug: "alsevian-editorial",
    name: "Alsevian Editorial Board",
    role: "Editorial Research Staff",
    bio: "Collaborative research and fact-checked reference data produced by the Alsevian editorial team under strict horological standards.",
    publishedArticleCount: 24,
  },
];

export function getAuthorBySlug(slug: string): EditorialAuthor | undefined {
  return SAMPLE_AUTHORS.find((a) => a.slug === slug);
}

export function getAuthorById(id: string): EditorialAuthor | undefined {
  return SAMPLE_AUTHORS.find((a) => a.id === id);
}

export function getAllPublishedAuthors(): EditorialAuthor[] {
  return SAMPLE_AUTHORS;
}
