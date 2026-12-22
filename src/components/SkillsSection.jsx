import { SectionHeading } from "./Reveal";

// Import your images
import htmlIcon from "@/assets/icons/html.webp";
import cssIcon from "@/assets/icons/css.webp";
import sassIcon from "@/assets/icons/saas.webp";
import jsIcon from "@/assets/icons/javascript.webp";
import tsIcon from "@/assets/icons/typescript.webp";
import reactIcon from "@/assets/icons/react.webp";
import angularIcon from "@/assets/icons/angular.webp";
import nodejsIcon from "@/assets/icons/nodejs.webp";
import expressIcon from "@/assets/icons/express.webp";
import mongodbIcon from "@/assets/icons/mongodb.webp";
import postgresqlIcon from "@/assets/icons/postgresql.webp";
import javaIcon from "@/assets/icons/java.webp";
import gitIcon from "@/assets/icons/git.webp";
import githubIcon from "@/assets/icons/github.webp";
import dockerIcon from "@/assets/icons/docker.webp";
import vscodeIcon from "@/assets/icons/vscode.webp";
import SQLIcon from "@/assets/icons/sql.webp";
import MySQLIcon from "@/assets/icons/mysql.webp";
import kubernetes from "@/assets/icons/kubernetes.webp";
import pi from "@/assets/icons/pi.webp";
import tailwind from "@/assets/icons/tailwind.webp";
import go from "@/assets/icons/go.webp";

const skills = [
  // Frontend
  { name: "HTML", icon: "html" },
  { name: "CSS", icon: "css" },
  { name: "SASS", icon: "sass" },
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "React", icon: "react" },
  { name: "Angular", icon: "angular" },
  { name: "Tailwind CSS", icon: "tailwind" },

  // Backend
  { name: "Node.js", icon: "nodejs" },
  { name: "Express", icon: "express" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "Java", icon: "java" },
  { name: "Go", icon: "go" },

  // Tools
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "Docker", icon: "docker" },
  { name: "VS Code", icon: "vscode" },
  { name: "SQL", icon: "sql" },
  { name: "MySQL", icon: "mysql" },
  { name: "Kubernetes", icon: "kubernetes" },
  { name: "Raspberry Pi", icon: "pi" },
];

const iconImages = {
  html: htmlIcon,
  css: cssIcon,
  sass: sassIcon,
  javascript: jsIcon,
  typescript: tsIcon,
  react: reactIcon,
  angular: angularIcon,
  nodejs: nodejsIcon,
  express: expressIcon,
  mongodb: mongodbIcon,
  postgresql: postgresqlIcon,
  java: javaIcon,
  git: gitIcon,
  github: githubIcon,
  docker: dockerIcon,
  vscode: vscodeIcon,
  sql: SQLIcon,
  mysql: MySQLIcon,
  kubernetes: kubernetes,
  pi: pi,
  tailwind: tailwind,
  go: go,
};

const SkillChip = ({ skill }) => (
  <li className="flex shrink-0 items-center gap-3 rounded-full border border-border bg-card py-2 pr-5 pl-2">
    <span className="flex size-9 items-center justify-center rounded-full bg-muted">
      <img
        src={iconImages[skill.icon]}
        alt=""
        width={20}
        height={20}
        loading="lazy"
        className="size-5 object-contain"
      />
    </span>
    <span className="text-sm font-medium whitespace-nowrap" translate="no">
      {skill.name}
    </span>
  </li>
);

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          title="Skills"
          description="The tools I work with every day."
        />
      </div>

      {/* One track rendered twice for a seamless loop; collapses to a wrapped list under reduced motion */}
      <div className="mx-auto max-w-6xl overflow-hidden px-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] md:px-8 motion-reduce:[mask-image:none]">
        <div className="marquee-track flex w-max motion-reduce:w-full">
          <ul className="flex gap-3 pr-3 motion-reduce:flex-wrap motion-reduce:pr-0" aria-label="Skills">
            {skills.map((skill) => (
              <SkillChip key={skill.name} skill={skill} />
            ))}
          </ul>
          <ul className="flex gap-3 pr-3 motion-reduce:hidden" aria-hidden="true">
            {skills.map((skill) => (
              <SkillChip key={skill.name} skill={skill} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
