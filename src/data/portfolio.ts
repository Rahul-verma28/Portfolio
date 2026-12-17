// All portfolio content lives here. Edit this file to update the site;
// the section components only handle layout.

export const site = {
  // the live domain (Vercel). Canonical URL, sitemap and social tags all use it.
  url: "https://www.madebyrahul.live",
  name: "Rahul Verma",
  firstName: "Rahul",
  lastName: "Verma",
  initials: "RV",
  number: "28",
  role: "Software Engineer",
  company: "PC Solutions",
  location: "New Delhi, IN",
  email: "rahulverma281202@gmail.com",
  linkedin: "https://www.linkedin.com/in/rahulvermadev/",
  github: "https://github.com/Rahul-verma28",
  resume: "/Rahul-Verma-Resume.pdf",
  portrait: "/images/rahul-cutout.webp",
  description:
    "Rahul Verma — Full-stack Software Engineer in Delhi building secure, production-grade platforms with Next.js, Node.js, TypeScript, JWT auth, RBAC and Docker.",
};

export const nav = [
  { href: "#profile", label: "Profile" },
  { href: "#season", label: "On Track" },
  { href: "#garage", label: "Garage" },
  { href: "#career", label: "Career" },
  { href: "#trophies", label: "Trophies" },
];

export const hero = {
  eyebrow: "Software Engineer @ PC Solutions",
  titleLead: "Shipping secure apps",
  titleEm: "full-stack",
};

export const marquee = ["Full-Stack", "Next.js", "Node.js APIs", "JWT & RBAC", "Docker & AWS", "AI Integrations"];

export const profile = {
  statement:
    "I'm Rahul — a full-stack software engineer from Delhi who builds secure, production-grade web platforms. I architect layered Node.js backends, ship fast Next.js frontends, lock every route down with JWT and role-based access, and containerize it all with Docker so it runs the same in dev and production.",
  spec: [
    ["Name", "Rahul Verma"],
    ["Role", "Software Engineer I"],
    ["Team", "PC Solutions"],
    ["Base", "Delhi, India"],
    ["Debut", "January 2025"],
    ["Engine", "Next.js · Node.js · TypeScript"],
    ["Speciality", "Auth · RBAC · Full-Stack Platforms"],
    ["Licence", "B.Sc. CS — Galgotias University"],
  ] as const,
};

export type Stat = { to: number; dec?: number; prefix?: string; suffix: string; label: string; note: string; gold?: boolean };

export const stats: Stat[] = [
  { to: 45, suffix: "%", label: "Faster UI response", note: "CRM dashboards in Next.js + Redux" },
  { to: 30, suffix: "%", label: "Fewer re-renders", note: "Memoization + Redux state restructure" },
  { to: 100, suffix: "%", label: "Routes protected", note: "JWT + 3-role RBAC on YellowTeeth" },
  { to: 250, suffix: "+", label: "DSA problems solved", note: "LeetCode · GFG — Java & C++" },
  { to: 8.4, dec: 1, suffix: "/10", label: "CGPA", note: "B.Sc. Computer Science, Galgotias" },
  { to: 30, suffix: "h", label: "Agentic AI hackathon", note: "Google Cloud Agentic AI Day 2025", gold: true },
];

export const season = {
  year: "2025",
  sub: "Software Engineer I · PC Solutions · Delhi · Oct 2025 — Present. Previously SDE Intern · Makunai Global · Noida.",
};

export type Race = {
  round: string;
  title: string;
  circuit: string;
  data: [string, string][];
  points: string[];
  chips: string[];
  links?: { label: string; href: string }[];
  lime?: boolean;
};

export const races: Race[] = [
  {
    round: "PC Solutions",
    title: "Unidrive — Secure File Storage",
    circuit: "Enterprise storage · Auth · RBAC · Docker",
    data: [["JWT", "Token rotation"], ["RBAC", "Access control"], ["Docker", "VM deploys"]],
    points: [
      "Architected and shipped Unidrive, an enterprise-grade secure file storage platform with authentication, file sharing and role-based access for business users.",
      "Engineered JWT auth with access/refresh token rotation and HTTP-only sessions, guarding every private route and file endpoint against token theft.",
      "Designed a modular Node.js/Express backend with controller–service–middleware layering, cutting onboarding time for new endpoints.",
      "Containerized every service with Docker on VM infrastructure for identical dev and prod environments and repeatable releases.",
    ],
    chips: ["Node.js", "Express", "JWT", "RBAC", "HTTP-only cookies", "Docker", "Linux VMs"],
  },
  {
    round: "Makunai Global",
    title: "Scalable CRM Modules",
    circuit: "SDE Intern · Noida · Jan — Jun 2025",
    data: [["45%", "Faster UI"], ["−30%", "Re-renders"], ["Agile", "Sprints"]],
    points: [
      "Built and optimized scalable CRM modules in Next.js, Tailwind CSS and Redux Toolkit, improving UI responsiveness by 45% across dashboards.",
      "Cut unnecessary re-renders by 30% with memoization and a restructured Redux state for smoother data-heavy screens.",
      "Integrated RESTful APIs and user authentication flows for secure frontend–backend data exchange.",
      "Shipped on sprint timelines with Git, code reviews and daily stand-ups in a cross-functional team.",
    ],
    chips: ["Next.js", "Tailwind CSS", "Redux Toolkit", "REST APIs", "Auth", "Git"],
    lime: true,
  },
  {
    round: "Client project",
    title: "YellowTeeth — Dental Platform",
    circuit: "Healthcare · E-commerce · 3-role RBAC",
    data: [["3", "Roles"], ["100%", "Routes secured"], ["−30%", "Client issues"]],
    points: [
      "Full-stack dental healthcare + e-commerce platform for Patients, Doctors and Admins, delivered as a client production app.",
      "Complete booking lifecycle — doctor discovery, scheduling, status tracking and reviews — end to end.",
      "Admin and doctor dashboards for appointments, products, users, orders and reviews, removing manual clinic ops.",
      "Payment gateway and Nodemailer notifications; Redux Toolkit state tuning cut client-reported issues by 30%.",
    ],
    chips: ["Next.js", "TypeScript", "Redux Toolkit", "MongoDB", "JWT", "Nodemailer"],
  },
  {
    round: "Side project",
    title: "Cartify Shop — E-commerce",
    circuit: "Next.js 14 · Docker · AWS EC2",
    data: [["EC2", "Deployed"], ["OAuth", "NextAuth.js"], ["Admin", "Real-time panel"]],
    points: [
      "High-performance e-commerce platform deployed on AWS EC2 with Docker for scalable, reproducible environments.",
      "JWT/OAuth via NextAuth.js with role-based sessions, plus a full admin panel for products, orders and users.",
      "Redux Toolkit for global state and MongoDB for flexible, schema-driven storage.",
    ],
    chips: ["Next.js 14", "TypeScript", "Redux Toolkit", "MongoDB", "NextAuth.js", "Docker", "AWS EC2"],
    links: [
      { label: "Live ↗", href: "https://cartify-shop.vercel.app/" },
      { label: "GitHub ↗", href: "https://github.com/Rahul-verma28/cartify-shop" },
    ],
  },
];

export const garage = {
  lede: "The parts I tune every day — from the UI the user touches to the API, the database and the container it ships in.",
  cats: [
    ["Frontend", "React.js · Next.js · TypeScript · JavaScript · Redux Toolkit · Tailwind CSS · SCSS · HTML · CSS"],
    ["Backend", "Node.js · Express.js · REST API Design · RBAC · Middleware Architecture"],
    ["Databases", "MongoDB · MySQL · PostgreSQL · Redis"],
    ["AI & Integrations", "LLMs · Ollama · OpenAI API · Prompt Engineering · ChromaDB Vector Search · LangChain"],
    ["DevOps & Tools", "Docker · AWS EC2 · Git · GitHub · CI/CD · Postman · Jira · Vercel"],
  ] as const,
};

export type Lap = { t: number; year: string; tag: string; title: string; text: string; tone?: "gold" | "lime" };

// `t` is where the checkpoint sits on the 3D track (0 → 1)
export const laps: Lap[] = [
  { t: 0.1, year: "2022", tag: "Lights out", title: "B.Sc. Computer Science", text: "Galgotias University, Greater Noida. 2022 — 2025, graduated with a CGPA of 8.4 / 10." },
  { t: 0.3, year: "DSA", tag: "Building pace", title: "250+ problems solved", text: "LeetCode, GeeksforGeeks and more — 45% Medium, 20% Hard — sharpening algorithms in Java and C++." },
  { t: 0.5, year: "Jan 25", tag: "First outing", title: "SDE Intern — Makunai Global", text: "Noida, Jan — Jun 2025. Scalable CRM modules in Next.js and Redux Toolkit; 45% faster dashboards." },
  { t: 0.71, year: "AI Day", tag: "Hackathon", title: "Google Cloud Agentic AI Day 2025", text: "30-hour in-person challenge in Bengaluru building AI agents with Gemini, Vertex AI and Google Cloud AI Studio.", tone: "gold" },
  { t: 0.9, year: "Oct 25", tag: "Grid debut", title: "Software Engineer I — PC Solutions", text: "Delhi, Oct 2025 — present. Architecting Unidrive, a secure enterprise file storage platform.", tone: "lime" },
];

export const trophy = {
  tag: "Hackathon · 2025",
  title: "Agentic AI Day",
  meta: [
    ["Event", "Google Cloud Agentic AI Day"],
    ["Format", "30-hour in-person build"],
    ["Stack", "Gemini · Vertex AI · AI Studio"],
    ["Venue", "Bengaluru, India"],
  ] as const,
};
