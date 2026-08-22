import React from "react";
import { cn } from "@/lib/utils";

interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  variant?: "subtle" | "champagne" | "dark";
  className?: string;
}

export function Divider({
  variant = "subtle",
  className,
  ...props
}: DividerProps) {
  const variantClasses = {
    subtle: "border-[var(--border-neutral)]",
    champagne: "border-[var(--border-champagne)] opacity-60",
    dark: "border-[var(--border-dark)]",
  };

  return (
    <hr
      className={cn("border-t w-full my-6 md:my-8", variantClasses[variant], className)}
      {...props}
    />
  );
}
