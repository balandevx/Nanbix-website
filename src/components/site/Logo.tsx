import type React from "react";
import { Link } from "@tanstack/react-router";
import logoSrc from "@/assets/nanbix-logo.png";

export function Logo({ className = "" }: { className?: string }) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.currentTarget.click();
    }
  };

  return (
    <Link
      to="/"
      onKeyDown={handleKeyDown}
      className={`group flex items-center gap-2.5 rounded-xl outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${className}`}
      aria-label="Nanbix Technology — Home"
    >
      <img
        src={logoSrc}
        alt="Nanbix Technology logo"
        width={40}
        height={40}
        className="h-10 w-10 object-contain drop-shadow-[0_0_12px_rgba(56,189,248,0.25)] transition-transform duration-500 ease-out group-hover:scale-125 group-active:scale-150 group-focus-visible:scale-125 motion-reduce:transition-none"
        loading="eager"
        decoding="async"
      />
      <div className="leading-tight">
        <div className="font-display text-base font-bold tracking-tight">Nanbix</div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Technologies</div>
      </div>
    </Link>
  );
}
