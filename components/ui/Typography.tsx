import React from "react";
import { cn } from "@/lib/utils";

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
}

export function DisplayHeading({
  as: Component = "h1",
  children,
  className,
  ...props
}: TypographyProps & { size?: "xl" | "lg" | "md" | "sm" }) {
  const sizeClasses = {
    xl: "text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.08] tracking-tight font-normal",
    lg: "text-3xl md:text-4xl lg:text-5xl leading-[1.12] tracking-tight font-normal",
    md: "text-2xl md:text-3xl lg:text-4xl leading-[1.16] tracking-tight font-normal",
    sm: "text-xl md:text-2xl lg:text-3xl leading-[1.2] font-normal",
  };

  const size = props.size || (Component === "h1" ? "xl" : Component === "h2" ? "lg" : "md");

  return (
    <Component
      className={cn(
        "font-display text-[var(--fg-aubergine)] font-serif",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export function EditorialSubhead({
  as: Component = "p",
  children,
  className,
  ...props
}: TypographyProps) {
  return (
    <Component
      className={cn(
        "text-lg md:text-xl text-[var(--fg-muted)] leading-relaxed font-sans font-light max-w-3xl",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export function BodyText({
  as: Component = "p",
  children,
  className,
  size = "base",
  ...props
}: TypographyProps & { size?: "lg" | "base" | "sm" }) {
  const sizeClasses = {
    lg: "text-lg md:text-xl leading-relaxed font-light text-[var(--fg-charcoal)]",
    base: "text-base md:text-lg leading-relaxed font-normal text-[var(--fg-charcoal)]",
    sm: "text-sm md:text-base leading-normal font-normal text-[var(--fg-muted)]",
  };

  return (
    <Component
      className={cn("font-sans", sizeClasses[size], className)}
      {...props}
    >
      {children}
    </Component>
  );
}

export function Caption({
  as: Component = "span",
  children,
  className,
  ...props
}: TypographyProps) {
  return (
    <Component
      className={cn(
        "text-xs md:text-sm font-sans text-[var(--fg-muted)] leading-normal tracking-wide",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export function Label({
  as: Component = "span",
  children,
  className,
  ...props
}: TypographyProps) {
  return (
    <Component
      className={cn(
        "editorial-tag text-[var(--accent-aubergine)] tracking-widest font-semibold",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
