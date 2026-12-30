"use client";

import { experiences } from "@/constants/experiences";

export function ExperienceCard() {
  return (
    <section>
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-base font-semibold text-foreground">
          Work Experience
        </h2>
        <span className="text-xs text-muted-foreground tabular-nums">
          {experiences.length} roles
        </span>
      </div>
      <div className="h-px bg-border/50 mb-4" />

      <div className="space-y-6">
        {experiences.map((exp) => (
          <div key={exp.id} className="group">
            {/* Breadcrumb */}
            <p className="text-xs text-muted-foreground mb-1 truncate">
              {`vishal.dev › experience › ${exp.company.toLowerCase().replace(/\s+/g, "-")}`}
            </p>

            {/* Company Title */}
            <h3 className="inline-block text-[15px] font-medium text-primary mb-1 leading-snug">
              {exp.company}
            </h3>

            {/* Overall Meta (Location, Duration, Skills) */}
            <div className="text-xs text-muted-foreground mb-3 flex flex-wrap items-center gap-1.5">
              <span className="tabular-nums">{exp.duration}</span>
              <span aria-hidden="true">·</span>
              <span>{exp.location}</span>
              {exp.skills && exp.skills.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-foreground/70">{exp.skills.join(", ")}</span>
                </>
              )}
            </div>

            {/* Nested Roles Timeline */}
            <div className="space-y-4 pl-5 border-l border-border/70 ml-1">
              {exp.roles.map((role, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline bullet dot */}
                  <div className="absolute -left-[25px] top-1.5 w-2 h-2 rounded-full bg-primary ring-4 ring-background" />

                  {/* Role Title and Duration */}
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 mb-1">
                    <span className="text-sm font-medium text-foreground">
                      {role.title}
                    </span>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {role.duration}
                    </span>
                  </div>

                  {/* Role Description Points */}
                  {role.description && role.description.length > 0 && (
                    <ul className="space-y-1 pl-4 list-disc text-sm text-foreground/70 leading-relaxed">
                      {role.description.map((item, i) => (
                        <li key={i} className="marker:text-muted-foreground">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
