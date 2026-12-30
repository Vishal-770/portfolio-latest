"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { projects } from "../constants/projects";
import { ProjectCard } from "./project-card";

export function ProjectsCard({
  activeTab,
  searchQuery = "",
}: {
  activeTab?: string;
  searchQuery?: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const query = searchQuery.trim().toLowerCase();
  const filteredProjects = query
    ? projects.filter(
        (project) =>
          project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.tags.some((tag) => tag.toLowerCase().includes(query))
      )
    : projects;

  if (query && filteredProjects.length === 0) {
    return null;
  }

  const displayedProjects =
    isExpanded || activeTab === "projects" || Boolean(query)
      ? filteredProjects
      : filteredProjects.slice(0, 5);

  const hasMore = filteredProjects.length > 5 && activeTab === "all" && !query;

  return (
    <section>
      {/* Section header */}
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-base font-semibold text-foreground">Projects</h2>
        <span className="text-xs text-muted-foreground tabular-nums">
          {filteredProjects.length} results
        </span>
      </div>
      <div className="h-px bg-border/50 mb-1" />

      {/* Project list */}
      <div>
        {displayedProjects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>

      {/* Show more */}
      {hasMore && (
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-3 flex items-center gap-1.5 text-sm text-primary hover:underline underline-offset-2 transition-colors duration-150"
        >
          {isExpanded ? (
            <>
              Show less <ChevronUp className="w-3.5 h-3.5" strokeWidth={1.5} />
            </>
          ) : (
            <>
              See {filteredProjects.length - 5} more results <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.5} />
            </>
          )}
        </button>
      )}
    </section>
  );
}
