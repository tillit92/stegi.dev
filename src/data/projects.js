// The first project is shown as the large featured tile.
// Use "" for demoUrl / githubUrl when there is no link; the button is hidden then.
// repoPrivate: true shows a "Private repository" note instead of a GitHub button.
export const projects = [
  {
    id: 1,
    title: "MemeWars",
    category: "Web Game",
    description:
      "An AI-powered SaaS platform placeholder showcasing automation and intelligent workflows.",
    image: "/projects/project-memewars.png",
    imageSize: { width: 3199, height: 1546 },
    tags: ["React", "Node.js", "Socket.io"],
    demoUrl: "https://memewars-frontend.netlify.app/",
    githubUrl: "https://github.com/BBZ-BL-IT/m426-project-frontend-memewars",
    status: "Development",
    highlights: ["Socket.io integration", "Lobby system", "JavaScript game logic"],
  },
  {
    id: 2,
    title: "Chatify",
    category: "Web Development",
    description:
      "A real-time chat application with automatic DeepL translation and a clean UI.",
    image: "/projects/project-2.png",
    imageSize: { width: 1312, height: 668 },
    tags: ["React", "Spring Boot", "MySQL", "DeepL API"],
    demoUrl: "",
    githubUrl: "",
    status: "Live",
    highlights: ["Responsive design", "Authentication system", "API integration"],
  },
  {
    id: 3,
    title: "Selecto",
    category: "Web Development",
    description:
      "A finance tracking application with Keycloak security and PostgreSQL database integration.",
    image: "/projects/project-centic.png",
    imageSize: { width: 3387, height: 1276 },
    tags: ["Angular", "Keycloak", "PostgreSQL"],
    demoUrl: "",
    githubUrl: "",
    repoPrivate: true,
    status: "Development",
    highlights: ["Authentication system", "Dashboard system", "PostgreSQL integration"],
  },
  // Placeholder entries ("Project Beta", "Project Gamma") were removed from the
  // page. Add real projects here; the grid adapts to the count.
];
