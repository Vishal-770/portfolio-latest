"use client";
import { GFG_Username, socialLinks } from "@/constants/user_details";
import { fetchGFGStats } from "@/services/FetchGFGStats";
import { useQuery } from "@tanstack/react-query";
import { Zap, Target, Trophy } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import GFGHeatmap from "./GFGHeatmap";

export function GFGCard() {
  const { data: stats, isLoading } = useQuery({
    queryFn: () => fetchGFGStats(GFG_Username),
    queryKey: ["gfg-stats", GFG_Username],
    staleTime: 1000 * 60,
  });

  if (isLoading || !stats) {
    return (
      <section>
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-base font-semibold text-foreground">GeeksforGeeks</h2>
        </div>
        <div className="h-px bg-border/50 mb-4" />
        <article>
          <div className="flex items-center gap-1 mb-1">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-3 w-1" />
            <Skeleton className="h-3 w-16" />
          </div>
          <Skeleton className="h-5 w-40 mb-2" />
          <Skeleton className="h-4 w-72 mb-4" />
          <div className="grid grid-cols-3 gap-3">
            <Skeleton className="h-20 rounded-lg" />
            <Skeleton className="h-20 rounded-lg" />
            <Skeleton className="h-20 rounded-lg" />
          </div>
        </article>
      </section>
    );
  }

  const profileUrl =
    socialLinks.geeks_forgeeks ||
    `https://www.geeksforgeeks.org/profile/${GFG_Username}`;

  return (
    <section>
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-base font-semibold text-foreground">GeeksforGeeks</h2>
      </div>
      <div className="h-px bg-border/50 mb-4" />

      <Link href={profileUrl} target="_blank" rel="noopener noreferrer" className="block group">
        <article className="cursor-pointer">
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">geeksforgeeks.org</span>
            <span className="text-border/60">›</span>
            <span>profile/{GFG_Username}</span>
          </div>

          <h3 className="text-[15px] font-medium text-emerald-600 dark:text-emerald-400 group-hover:underline underline-offset-2 mb-1.5">
            GeeksforGeeks Progress
          </h3>

          <p className="text-sm text-foreground/70 mb-4 tabular-nums">
            {stats.totalSolved} problems solved with a coding score of{" "}
            {stats.codingScore} and {stats.currentStreak} days streak on
            GeeksforGeeks.
          </p>

          <div className="grid grid-cols-3 gap-3 tabular-nums">
            <div className="bg-muted/30 border border-border/50 rounded-lg p-3 text-center hover:bg-muted/50 transition-colors duration-150">
              <div className="flex justify-center mb-1.5">
                <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400" strokeWidth={1.5} />
              </div>
              <div className="text-xl font-semibold text-foreground">
                {stats.totalSolved}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                Solved
              </div>
            </div>

            <div className="bg-muted/30 border border-border/50 rounded-lg p-3 text-center hover:bg-muted/50 transition-colors duration-150">
              <div className="flex justify-center mb-1.5">
                <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" strokeWidth={1.5} />
              </div>
              <div className="text-xl font-semibold text-foreground">
                {stats.codingScore}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                Coding Score
              </div>
            </div>

            <div className="bg-muted/30 border border-border/50 rounded-lg p-3 text-center hover:bg-muted/50 transition-colors duration-150">
              <div className="flex justify-center mb-1.5">
                <Trophy className="w-4 h-4 text-emerald-600 dark:text-emerald-400" strokeWidth={1.5} />
              </div>
              <div className="text-xl font-semibold text-foreground">
                {stats.currentStreak}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                Streak (Days)
              </div>
            </div>
          </div>
        </article>
        <GFGHeatmap />
      </Link>
    </section>
  );
}
