"use client";

import { Github } from "lucide-react";
import { socialLinks } from "@/constants/user_details";
import { useQuery } from "@tanstack/react-query";
import { fetchGitHubProfileByUrl } from "@/services/FetchGitHubProfile";
import GitHubHeatMap from "./GithubHeatMap";

export function GitHubCard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["github-profile", socialLinks.github],
    queryFn: () => fetchGitHubProfileByUrl(socialLinks.github),
    staleTime: 1000 * 60 * 60 * 6,
  });

  return (
    <section>
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-base font-semibold text-foreground">GitHub Activity</h2>
      </div>
      <div className="h-px bg-border/50 mb-4" />

      <div>
        {isLoading ? (
          <div className="space-y-2">
            <div className="h-6 bg-muted/40 rounded w-1/3" />
            <div className="h-4 bg-muted/40 rounded w-1/2" />
          </div>
        ) : isError || !data ? (
          <div className="text-xs text-destructive">
            Failed to load GitHub data.
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={data.profile.avatar_url}
                alt={data.profile.login}
                className="w-12 h-12 rounded-lg border border-border/60"
              />
              <div>
                <div className="flex items-center gap-2">
                  <a
                    href={data.profile.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-foreground hover:text-primary hover:underline transition-colors duration-150"
                  >
                    {data.profile.name ?? data.profile.login}
                  </a>
                  <span className="text-xs text-muted-foreground">
                    @{data.profile.login}
                  </span>
                </div>
                {data.profile.bio && (
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {data.profile.bio}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs text-muted-foreground tabular-nums">
              <div className="px-2.5 py-1 bg-muted/50 rounded-md border border-border/40">
                Repos:{" "}
                <span className="font-medium text-foreground">
                  {data.profile.public_repos}
                </span>
              </div>
              {typeof data.contributionsTotal !== "undefined" &&
              data.contributionsTotal !== null ? (
                <div className="px-2.5 py-1 bg-muted/50 rounded-md border border-border/40">
                  Contributions:{" "}
                  <span className="font-medium text-foreground">
                    {data.contributionsTotal}
                  </span>
                </div>
              ) : null}
              <div className="px-2.5 py-1 bg-muted/50 rounded-md border border-border/40">
                Followers:{" "}
                <span className="font-medium text-foreground">
                  {data.profile.followers}
                </span>
              </div>
              <div className="px-2.5 py-1 bg-muted/50 rounded-md border border-border/40">
                Following:{" "}
                <span className="font-medium text-foreground">
                  {data.profile.following}
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-medium text-muted-foreground mb-2">Recent repositories</h3>
              <div className="space-y-2">
                {data.repos.map((r: any) => (
                  <a
                    key={r.id}
                    href={r.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 px-3 py-2.5 rounded-lg border border-border/50 bg-card hover:bg-muted/50 hover:border-border transition-colors duration-150"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">{r.name}</div>
                      {r.description && (
                        <div className="text-xs text-muted-foreground truncate mt-0.5">
                          {r.description}
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2 shrink-0 tabular-nums">
                      <span>★ {r.stargazers_count}</span>
                      {r.language && (
                        <span className="px-2 py-0.5 bg-muted/60 rounded-sm text-foreground/80">
                          {r.language}
                        </span>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <GitHubHeatMap />
    </section>
  );
}

export default GitHubCard;
