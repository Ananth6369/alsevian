import React from "react";
import Image, { ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface AspectRatioImageProps extends Omit<ImageProps, "alt"> {
  alt: string;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "3/2" | "21/9";
  caption?: string;
  className?: string;
  imageClassName?: string;
}

export function AspectRatioImage({
  src,
  alt,
  aspectRatio = "16/9",
  caption,
  className,
  imageClassName,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  ...props
}: AspectRatioImageProps) {
  const aspectClasses = {
    "16/9": "aspect-[16/9]",
    "4/3": "aspect-[4/3]",
    "1/1": "aspect-[1/1]",
    "3/2": "aspect-[3/2]",
    "21/9": "aspect-[21/9]",
  };

  return (
    <figure className={cn("w-full overflow-hidden group", className)}>
      <div
        className={cn(
          "relative w-full bg-[var(--bg-subtle)] overflow-hidden transition-transform duration-500",
          aspectClasses[aspectRatio]
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(
            "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]",
            imageClassName
          )}
          {...props}
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs text-[var(--fg-muted)] font-sans italic text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
