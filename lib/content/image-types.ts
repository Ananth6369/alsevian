export type ImageRole =
  | "hero"
  | "feature"
  | "editorial"
  | "card"
  | "thumbnail"
  | "brand"
  | "entity"
  | "comparison"
  | "portrait"
  | "landscape";

export type ImageAspectRatio =
  | "16/9"
  | "3/2"
  | "4/3"
  | "1/1"
  | "3/4"
  | "9/16"
  | "21/9";

export interface ImageAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  aspectRatio?: ImageAspectRatio;
  caption?: string;
  credit?: string;
  creditUrl?: string;
  role?: ImageRole;
  category?: string;
  priority?: boolean;
  mobileSrc?: string;
  objectFit?: "cover" | "contain" | "fill" | "none";
  objectPosition?: string;
}
