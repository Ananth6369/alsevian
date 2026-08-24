"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImageAsset, ImageAspectRatio } from "@/lib/content/image-types";
import { cn } from "@/lib/utils";

interface EditorialImageProps {
  image: ImageAsset;
  aspectRatio?: ImageAspectRatio;
  sizes?: string;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
}

const ASPECT_RATIO_CLASSES: Record<ImageAspectRatio, string> = {
  "16/9": "aspect-[16/9]",
  "3/2": "aspect-[3/2]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-[1/1]",
  "3/4": "aspect-[3/4]",
  "9/16": "aspect-[9/16]",
  "21/9": "aspect-[21/9]",
};

export function EditorialImage({
  image,
  aspectRatio = "16/9",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 50vw",
  priority = false,
  className,
  containerClassName,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const selectedAspect = image.aspectRatio || aspectRatio;
  const isPriority = image.priority ?? priority;

  return (
    <figure className={cn("w-full overflow-hidden space-y-2", containerClassName)}>
      <div
        className={cn(
          "relative w-full bg-[var(--bg-subtle)] overflow-hidden rounded-xs border border-[var(--border-neutral)]/60 shadow-2xs",
          ASPECT_RATIO_CLASSES[selectedAspect]
        )}
      >
        {!hasError ? (
          <picture className="relative block w-full h-full">
            {image.mobileSrc && (
              <source media="(max-width: 640px)" srcSet={image.mobileSrc} />
            )}
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={isPriority}
              sizes={sizes}
              onError={() => setHasError(true)}
              style={{
                objectFit: image.objectFit || "cover",
                objectPosition: image.objectPosition || "center",
              }}
              className={cn("transition-transform duration-700 ease-out", className)}
            />
          </picture>
        ) : (
          /* Neutral Editorial Error Fallback */
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[var(--bg-subtle)] text-center space-y-2">
            <svg
              className="w-8 h-8 text-[var(--fg-muted)] stroke-current"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
              />
            </svg>
            <p className="font-serif font-medium text-xs text-[var(--fg-aubergine)]">
              Alsevian Editorial Image
            </p>
            <p className="text-[11px] font-sans text-[var(--fg-muted)]">{image.alt}</p>
          </div>
        )}
      </div>

      {/* Caption & Credit Line */}
      {(image.caption || image.credit) && (
        <figcaption className="flex flex-wrap items-center justify-between text-xs font-sans text-[var(--fg-muted)] px-1 pt-1">
          {image.caption && <span>{image.caption}</span>}
          {image.credit && (
            <span className="ml-auto text-[11px] italic font-serif text-[var(--fg-muted)]">
              Photo: {image.credit}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
