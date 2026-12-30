"use client";

import type React from "react";

interface TabNavigationProps {
  activeTab: string;
  onChange: (tab: string) => void;
}

const tabs = [
  { id: "all", label: "All" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "opensource", label: "Open Source" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "leetcode", label: "LeetCode" },
  { id: "gfg", label: "GFG" },
  { id: "hackathons", label: "Hackathons" },
  { id: "education", label: "Education" },
  { id: "socials", label: "Socials" },
  { id: "about", label: "About" },
];

export function TabNavigation({ activeTab, onChange }: TabNavigationProps) {
  return (
    <div className="sticky top-14 z-40 bg-background/95 backdrop-blur-xs border-b border-border/60">
      <div className="max-w-7xl mx-auto">
        <nav className="flex items-center gap-1 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] px-4 sm:px-6 lg:px-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              type="button"
              aria-pressed={activeTab === tab.id}
              className={`relative px-3 py-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap ${
                activeTab === tab.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
