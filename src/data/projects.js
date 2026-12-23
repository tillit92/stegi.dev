// Order here is the order in the list; the first project is open by default.
// type: "Mobile app", "Client website" or "School project" (exactly one per project).
// Media, so every preview looks the same:
//   websites: screen = one 16:10 screenshot (captured at 1440x900)
//   apps:     phones = one or two phone mockups (transparent, 560x1108) + logo,
//             plus the lettering of the app itself: wordmark (text) or wordmarkImage.
//             Leave both out when the logo already contains the name.
//             logoIsIcon: true for square app icons (adds rounded corners)
// Leave out demoUrl / githubUrl when there is no link; the button is hidden then.
// repoPrivate: true shows a "Private repository" note instead of a GitHub button.
export const projects = [
  {
    id: "crumbly",
    title: "Crumbly",
    type: "Mobile app",
    description:
      "Scan a barcode, see how good the food really is, and log it in your calorie diary. Works offline and syncs later.",
    phones: ["/projects/crumbly-heute.webp", "/projects/crumbly-produkt.webp"],
    logo: "/projects/crumbly-logo.webp",
    wordmark: "crumbly",
    tags: ["Ionic", "Angular", "Capacitor", "Supabase"],
    repoPrivate: true,
  },
  {
    id: "einkauf",
    title: "Einkauf",
    type: "Mobile app",
    description:
      "Shared shopping list my family uses. Changes show up live for everyone, product photos come from Open Food Facts, and loyalty cards like Supercard or Cumulus show their barcode at the checkout.",
    phones: ["/projects/einkauf-barcode.webp", "/projects/einkauf-liste.webp"],
    logo: "/projects/einkauf-logo.webp",
    logoIsIcon: true,
    wordmark: "Einkauf",
    tags: ["Expo", "React Native", "TypeScript", "Supabase"],
  },
  {
    id: "kosteg",
    title: "Kosteg",
    type: "Client website",
    description:
      "Website for Kosteg Finance Consulting, an independent advisor for finance and real estate.",
    screen: "/projects/kosteg.webp",
    tags: ["Astro", "Tailwind CSS", "Netlify"],
    demoUrl: "https://kosteg.ch",
    demoLabel: "Visit website",
  },
  {
    id: "memewars",
    title: "MemeWars",
    type: "School project",
    description:
      "Multiplayer meme game with live lobbies. I built it together with several classmates. The demo server may need a minute to wake up.",
    screen: "/projects/memewars.webp",
    tags: ["React", "Node.js", "Socket.io"],
    demoUrl: "https://memewars-frontend.netlify.app/",
    githubUrl: "https://github.com/BBZ-BL-IT/m426-project-frontend-memewars",
  },
  {
    id: "portalhub",
    title: "PortalHub",
    type: "School project",
    description:
      "Rick and Morty themed booking app. A portal never gets overbooked, even when several people want the last seat at once.",
    screen: "/projects/portalhub.webp",
    tags: ["Ruby on Rails", "Hotwire", "SQLite"],
    demoUrl: "https://portalhub-demo.onrender.com/",
    githubUrl: "https://github.com/tillit92/m223-portalhub",
  },
  {
    id: "centic",
    title: "Centic",
    type: "School project",
    description:
      "Finance tracker for transactions, categories and monthly budgets, with a dashboard and role-based login.",
    screen: "/projects/centic.webp",
    tags: ["Angular", "Spring Boot", "PostgreSQL", "Keycloak"],
    githubUrl: "https://github.com/tillit92/m294-centic",
  },
  {
    id: "chatify",
    title: "Chatify",
    type: "School project",
    description:
      "Real-time chat that translates every message automatically with DeepL, so both sides write in their own language.",
    phones: ["/projects/chatify-chat.webp"],
    logo: "/projects/chatify-logo.webp",
    wordmarkImage: "/projects/chatify-wordmark.webp",
    tags: ["React", "Spring Boot", "MySQL", "DeepL API"],
  },
];
