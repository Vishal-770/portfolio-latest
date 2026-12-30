import { Calendar, Award, BookOpen, MapPin } from "lucide-react";

interface Education {
  id: number;
  degree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  gpa?: string;
  achievements?: string[];
  courses?: string[];
  current?: boolean;
}

export function EducationCard() {
  const education: Education[] = [
    {
      id: 1,
      degree: "Bachelor of Technology",
      field: "Computer Science & Engineering (CSE) - Core",
      institution: "VIT Chennai",
      location: "Chennai, India",
      duration: "2024 - 2028",
      gpa: "9.1/10.0",
      achievements: [],
      courses: [],
      current: true,
    },
  ];

  return (
    <section>
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-base font-semibold text-foreground">Education</h2>
      </div>
      <div className="h-px bg-border/50 mb-4" />

      <div className="space-y-4">
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`relative pl-5 border-l border-border/70 ml-1 ${
              index !== education.length - 1 ? "pb-4" : ""
            }`}
          >
            {/* Timeline dot */}
            <div
              className={`absolute -left-[5px] top-1.5 w-2 h-2 rounded-full ring-4 ring-background ${
                edu.current ? "bg-primary" : "bg-muted-foreground/40"
              }`}
            />

            <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
              <div>
                <h3 className="text-sm font-medium text-foreground">
                  {edu.degree} in {edu.field}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                  <BookOpen className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span className="font-medium text-foreground/80">
                    {edu.institution}
                  </span>
                </div>
              </div>
              {edu.gpa && (
                <span className="text-xs px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-medium tabular-nums">
                  GPA {edu.gpa}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground tabular-nums">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{edu.duration}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{edu.location}</span>
              </div>
            </div>

            {edu.achievements && edu.achievements.length > 0 && (
              <div className="mb-3">
                <div className="flex items-center gap-1 text-xs font-medium text-foreground/70 mb-1.5">
                  <Award className="w-3 h-3" />
                  <span>Achievements</span>
                </div>
                <ul className="space-y-1">
                  {edu.achievements.map((achievement, i) => (
                    <li
                      key={i}
                      className="text-xs text-foreground/70 flex items-start gap-2"
                    >
                      <span className="text-primary mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {edu.courses && edu.courses.length > 0 && (
              <div>
                <span className="text-xs font-medium text-muted-foreground mb-1.5 block">
                  Key Courses
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {edu.courses.map((course) => (
                    <span
                      key={course}
                      className="inline-flex px-2 py-0.5 rounded text-xs font-medium bg-primary/8 text-primary/80 border border-primary/12"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
