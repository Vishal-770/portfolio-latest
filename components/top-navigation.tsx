"use client";

import { useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

interface TopNavigationProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function TopNavigation({
  searchQuery,
  onSearchChange,
}: TopNavigationProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/") return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xs border-b border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 gap-6">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <span className="font-semibold text-base tracking-tight text-foreground group-hover:text-primary transition-colors duration-150">
              Vishal Prabhu
            </span>
          </Link>

          {/* Search bar - Edge style */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div className="relative group">
              <Search
                className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors duration-150"
                strokeWidth={1.5}
              />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search"
                aria-label="Search portfolio"
                className="w-full h-9 pl-10 pr-10 bg-muted/50 border border-border/60 rounded-lg text-sm text-foreground placeholder:text-muted-foreground hover:border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors duration-150"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange("");
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-muted-foreground hover:text-foreground transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[11px] font-mono leading-none text-muted-foreground bg-background border border-border/60 rounded-sm pointer-events-none"
                >
                  /
                </kbd>
              )}
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
