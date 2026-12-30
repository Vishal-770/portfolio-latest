"use client";

import { useState } from "react";
import { TopNavigation } from "@/components/top-navigation";
import { TabNavigation } from "@/components/tab-navigation";

import { ResultsContainer } from "@/components/results-container";
import { ProfileSidebar } from "@/components/profile-sidebar";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  return (
    <div className="min-h-screen bg-background transition-colors duration-200">
      <TopNavigation
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <TabNavigation activeTab={activeTab} onChange={setActiveTab} />

      <a
        href="#portfolio-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to portfolio content
      </a>

      <main id="portfolio-content" className="max-w-full mx-auto pt-6 pb-16">
        <h1 className="sr-only">Vishal Prabhu portfolio</h1>
        <div className="flex flex-col lg:flex-row gap-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto items-start">
          {/* Main content area */}
          <div className="flex-1 w-full min-w-0 order-2 lg:order-1">
            <ResultsContainer activeTab={activeTab} searchQuery={searchQuery} />
          </div>

          {/* Right sidebar with profile info - Shows first on mobile, on right on desktop */}
          <aside className="w-full lg:w-80 shrink-0 order-1 lg:order-2 lg:sticky lg:top-28">
            <ProfileSidebar />
          </aside>
        </div>
      </main>
    </div>
  );
}
