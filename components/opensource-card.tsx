"use client";

import { GitPullRequest } from "lucide-react";
import { openSourceRepos } from "../constants/opensource";

export function OpenSourceCard({ activeTab }: { activeTab?: string }) {
  return (
    <div className="py-2">
      {/* Section header */}
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-base font-semibold text-foreground">
          Open Source Contributions
        </h2>
        <span className="text-xs text-muted-foreground">
          {openSourceRepos.length} repositories
        </span>
      </div>
      <div className="h-px bg-border/40 mb-1" />

      {/* Repo list */}
      <div>
        {openSourceRepos.map((repo) => (
          <div
            key={repo.id}
            className="group py-4 border-b border-border/40 last:border-0 transition-colors duration-150"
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
              className="inline-block text-[15px] font-normal text-primary hover:underline underline-offset-2 decoration-primary/50 mb-1.5 leading-snug"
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
                  <GitPullRequest className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-medium">#{pr.number}</span>
                  <span className="text-foreground/70">{pr.title}</span>
                </a>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {repo.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
