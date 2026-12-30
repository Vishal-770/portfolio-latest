export function SkillsCard() {
  const skills = {
    Languages: [
      "TypeScript",
      "JavaScript",
      "Java",
      "C",
      "C++",
      "Python",
      "Rust",
      "Solidity",
    ],
    Frameworks: [
      "React.js",
      "Next.js",
      "Axum",
      "Tokio",
      "Nest.js",
      "Node.js",
      "Express.js",
      "Tauri",
      "Electron.js",
      "Foundry",
    ],
    Databases: [
      "PostgreSQL",
      "SQLx",
      "MongoDB",
      "Mongoose",
      "Drizzle ORM",
    ],
    Tools: [
      "Git",
      "Docker",
      "AWS",
      "Vercel",
      "REST APIs",
      "GraphQL",
      "WebSockets",
      "CI/CD",
    ],
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-base font-semibold text-foreground">Skills</h2>
      </div>
      <div className="h-px bg-border/50 mb-4" />

      <div className="space-y-4">
        {Object.entries(skills).map(([category, skillList]) => (
          <div key={category}>
            <p className="text-xs font-medium text-muted-foreground mb-2">
              {category}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {skillList.map((skill) => (
                <span
                  key={skill}
                  className="text-xs text-foreground/80 bg-muted/60 px-2.5 py-1 rounded-md hover:bg-muted transition-colors duration-150 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
