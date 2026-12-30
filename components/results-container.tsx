import { ProjectsCard } from "./projects-card";
import { OpenSourceCard } from "./opensource-card";
import WrappedLeetCodeCard from "./Leetcode/WrappedLeetCodeCard";
import WrappedGFGCard from "./GFG/WrappedGFGCard";
import { SkillsCard } from "./skills-card";
import { ExperienceCard } from "./experience-card";
import { HackathonsCard } from "./hackathons-card";
import { EducationCard } from "./education-card";
import { SocialsCard } from "./socials-card";
import GitHubCard from "./github-card";
import { AboutCard } from "./about-card";

export function ResultsContainer({
  activeTab = "all",
  searchQuery = "",
}: {
  activeTab?: string;
  searchQuery?: string;
}) {
  const show = (id: string) => activeTab === "all" || activeTab === id;

  return (
    <div className="space-y-8">
      {/* 1. About */}
      {show("about") && <AboutCard />}

      {/* 2. Skills */}
      {show("skills") && <SkillsCard />}

      {/* 3. Work Experience */}
      {show("experience") && <ExperienceCard />}

      {/* 4. Open Source */}
      {show("opensource") && (
        <OpenSourceCard activeTab={activeTab} searchQuery={searchQuery} />
      )}

      {/* 5. Projects */}
      {show("projects") && (
        <ProjectsCard activeTab={activeTab} searchQuery={searchQuery} />
      )}

      {/* 6. GitHub */}
      {show("github") && <GitHubCard />}

      {/* 7. Hackathons */}
      {show("hackathons") && (
        <HackathonsCard activeTab={activeTab} searchQuery={searchQuery} />
      )}

      {/* 8. Education */}
      {show("education") && <EducationCard />}

      {/* 9. LeetCode */}
      {show("leetcode") && <WrappedLeetCodeCard />}

      {/* 10. GeeksforGeeks */}
      {show("gfg") && <WrappedGFGCard />}

      {/* 11. Socials */}
      {show("socials") && <SocialsCard />}
    </div>
  );
}
