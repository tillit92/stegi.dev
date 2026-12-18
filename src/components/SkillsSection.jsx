import { SectionHeading } from "./Reveal";

// Import your images
import htmlIcon from "@/assets/icons/html.png";
import cssIcon from "@/assets/icons/css.png";
import sassIcon from "@/assets/icons/saas.png";
import jsIcon from "@/assets/icons/javascript.png";
import tsIcon from "@/assets/icons/typescript.png";
import reactIcon from "@/assets/icons/react.png";
import angularIcon from "@/assets/icons/angular.png";
import nodejsIcon from "@/assets/icons/nodejs.png";
import expressIcon from "@/assets/icons/express.png";
import mongodbIcon from "@/assets/icons/mongodb.png";
import postgresqlIcon from "@/assets/icons/postgresql.png";
import javaIcon from "@/assets/icons/java.png";
import gitIcon from "@/assets/icons/git.png";
import githubIcon from "@/assets/icons/github.png";
import dockerIcon from "@/assets/icons/docker.png";
import vscodeIcon from "@/assets/icons/vscode.png";
import SQLIcon from "@/assets/icons/sql.png";
import MySQLIcon from "@/assets/icons/mysql.png";
import kubernetes from "@/assets/icons/kubernetes.png";
import pi from "@/assets/icons/pi.png";
import tailwind from "@/assets/icons/tailwind.png";
import go from "@/assets/icons/go.png";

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
