"use client";

import { GitPullRequest } from "lucide-react";
import { openSourceRepos } from "../constants/opensource";

export function OpenSourceCard({
  activeTab,
  searchQuery = "",
}: {
  activeTab?: string;
  searchQuery?: string;
}) {
  const query = searchQuery.trim().toLowerCase();
  const filteredRepos = query
    ? openSourceRepos.filter(
        (repo) =>
          repo.name.toLowerCase().includes(query) ||
          repo.description.toLowerCase().includes(query) ||
          repo.tags.some((tag) => tag.toLowerCase().includes(query)) ||
          repo.prs.some((pr) => pr.title.toLowerCase().includes(query))
      )
    : openSourceRepos;

  if (query && filteredRepos.length === 0) {
    return null;
  }

  return (
    <section>
      {/* Section header */}
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-base font-semibold text-foreground">
          Open Source Contributions
        </h2>
        <span className="text-xs text-muted-foreground tabular-nums">
          {filteredRepos.length} repositories
        </span>
      </div>
      <div className="h-px bg-border/50 mb-1" />

      {/* Repo list */}
      <div>
        {filteredRepos.map((repo) => (
          <div
            key={repo.id}
            className="group py-4 border-b border-border/50 last:border-0 transition-colors duration-150"
          >
            {/* URL breadcrumb */}
            <p className="text-xs text-muted-foreground mb-1 truncate">
              {repo.url.replace("https://", "")}
            </p>

            {/* Repo Title */}
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[15px] font-medium text-primary hover:underline underline-offset-2 decoration-primary/50 mb-1.5 leading-snug"
            >
              {repo.name}
            </a>

            {/* Description */}
            <p className="text-sm text-foreground/70 leading-relaxed mb-2">
              {repo.description}
            </p>

            {/* Pull Request Links */}
            <div className="flex flex-col gap-1 mb-2.5">
              {repo.prs.map((pr) => (
                <a
                  key={pr.number}
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-primary/90 hover:text-primary hover:underline underline-offset-2 w-fit"
                >
                  <GitPullRequest
                    className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                    strokeWidth={1.5}
                  />
                  <span className="font-medium tabular-nums">#{pr.number}</span>
                  <span className="text-foreground/70">{pr.title}</span>
                </a>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {repo.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
