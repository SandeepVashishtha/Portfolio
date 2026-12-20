const data = {
  personal: {
    name: "Sandeep Vashishtha",
    title: "Software Engineer · Open Source Contributor · CS Graduate",
    bio: "Software Engineer building production platforms end to end — Spring Boot microservices on Java 21, Next.js and TypeScript frontends, PostgreSQL and MongoDB data layers, deployed on AWS with Docker. Contributed 300+ merged pull requests to open-source projects.",
    email: "sandeepvashishtha@outlook.in",
    github: "SandeepVashishtha",
    avatar: "/profile.jpg",
    location: "India",
  },
  social: {
    github: "https://github.com/SandeepVashishtha",
    linkedin: "https://www.linkedin.com/in/SandeepVashishtha",
    twitter: "https://x.com/vsandeep_11",
  },
  coding: {
    leetcode: { username: "sandeepvashishtha" },
    github: { username: "sandeepvashishtha" },
  },
  about: {
    description:
      "I'm a Software Engineer and Computer Science graduate who builds production platforms end to end. Most of my work sits on Java 21 and Spring Boot on the backend, with Next.js, React and TypeScript on the frontend, backed by PostgreSQL or MongoDB and deployed with Docker on AWS or Azure.\n\nI care about software that holds up after launch: secure authentication, clean data models, real tests, and interfaces people enjoy using. Outside of work I'm active in open source, where I've merged hundreds of pull requests and served as a Project Admin for GirlScript Summer of Code in 2025 and 2026.",
  },
  skills: [
    {
      category: "Languages",
      items: [
        { name: "Java", img: "java/java-original.svg" },
        { name: "JavaScript", img: "javascript/javascript-original.svg" },
      ],
    },
    {
      category: "Frameworks and Libraries",
      items: [
        { name: "SpringBoot", img: "spring/spring-original.svg" },
        { name: "React", img: "react/react-original.svg" },
        { name: "Next.js", img: "nextjs/nextjs-original.svg" },
        { name: "Node.js", img: "nodejs/nodejs-original.svg" },
      ],
    },
    {
      category: "Databases",
      items: [
        { name: "MySQL", img: "mysql/mysql-original.svg" },
        { name: "MongoDB", img: "mongodb/mongodb-original.svg" },
      ],
    },
    {
      category: "Cloud and DevOps",
      items: [
        { name: "Azure", img: "azure/azure-original.svg" },
        { name: "Docker", img: "docker/docker-original.svg" },
        { name: "Kubernetes", img: "kubernetes/kubernetes-plain.svg" },
        { name: "Github Actions", img: "github/github-original.svg" },
      ],
    },
  ],
projects: [
  {
    name: "Patent IPR Platform",
    subtitle: "Intellectual property filing & management",
    repo: "https://github.com/SandeepVashishtha/Patent-IPR",
    url: "https://patent-ipr-version-3.vercel.app",
    image: "/patent-ipr.png",
    description:
      "Comprehensive intellectual property management platform that streamlines patent, trademark, copyright, and design filings with role-based workflows, secure JWT authentication, chatbot assistance, and multi-step filing processes. Features dashboards for clients, agents, and admins with document management, timelines, and cost estimation.",
    tech: [
      "Next.js",
      "React",
      "Spring Boot",
      "PostgreSQL",
      "JWT Auth",
      "Tailwind CSS",
      "Swagger"
    ],
    status: "active",
    featured: true,
  },
  {
    name: "Eventra",
    subtitle: "Full-stack event management system",
    repo: "https://github.com/SandeepVashishtha/Eventra",
    showRepoStats: true, // live GitHub stars and forks on the card
    url: "https://eventra.sandeepvashishtha.in/",
    image: "/eventra.png",
    description:
      "Modern full-stack event management platform with event creation, RSVP tracking, QR-code check-ins, admin dashboards, analytics, and secure JWT authentication. Built using Spring Boot backend and React frontend with Tailwind styling.",
    tech: [
      "React",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "Docker",
      "JWT Auth",
      "Tailwind CSS"
    ],
    status: "active",
    featured: true,
  },
  {
  name: "AI Recruitment Platform",
  subtitle: "Job portal & talent intelligence",
  repo: "https://github.com/SandeepVashishtha/AI-Powered-Recruitment-Talent-Intelligence-Platform",
  url: "https://ai-powered-recruitment-talent-intel.vercel.app/",
  image: "/job-portal.png",
  description:
    "Full-stack recruitment and talent intelligence platform connecting candidates and recruiters through a modern job portal. Features secure authentication, job discovery and filtering, candidate dashboards, profile management, resume uploads with Cloudinary, recruiter workflows, and role-based access. The platform is designed to support AI-driven resume analysis, semantic job matching, candidate ranking, and skill-gap insights, with a scalable architecture using Next.js, Express.js, PostgreSQL, and Prisma.",
  tech: [
    "Next.js 15",
    "React",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Prisma",
    "JWT Auth",
    "Zustand",
    "TanStack Query",
    "Tailwind CSS",
    "shadcn/ui",
    "Cloudinary",
    "Swagger",
    "Azure",
    "Vercel"
  ],
  status: "active",
  featured: true,
},
  {
    name: "Team Task Manager",
    subtitle: "Team collaboration & project tracking",
    repo: "https://github.com/SandeepVashishtha/Team-Task-Manager",
    url: "https://team-task-manager-sable.vercel.app/",
    image: "/team-task-manager.png",
    description:
      "Full-stack team collaboration and project management platform for managing projects, tasks, team members, and deadlines. Includes JWT authentication, role-based access control, project and task management, member management, priority and status tracking, personalized dashboards, productivity insights, and REST API documentation.",
    tech: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT Auth",
      "Swagger",
      "Tailwind CSS",
      "Azure",
      "Vercel"
    ],
    status: "active",
    featured: false,
  },
  {
    name: "DiagramCraft",
    subtitle: "Mermaid.js diagram editor",
    repo: "https://github.com/SandeepVashishtha/DiagramCraft",
    url: "https://diagram-craft-eight.vercel.app/",
    image: "/diagram-craft.png",
    description:
      "Interactive web-based diagram editor powered by Mermaid.js, allowing users to write diagram syntax in an integrated CodeMirror editor and instantly preview the rendered result. Includes diagram templates, syntax error handling, and SVG and PNG export support for flowcharts, sequence diagrams, ER diagrams, class diagrams, Gantt charts, and more.",
    tech: [
      "React 19",
      "Vite",
      "Mermaid.js",
      "CodeMirror",
      "Tailwind CSS",
      "html-to-image"
    ],
    status: "active",
    featured: false,
  },
  // ---- Shown on /projects only (showOnHome: false) ----
  {
    name: "HOS Trip Planner",
    subtitle: "FMCSA-compliant route & driver log planner",
    repo: "https://github.com/SandeepVashishtha/HOS-Trip-Planner",
    url: "https://hos-trip-planner-khaki.vercel.app",
    image: "/hos-trip-planner.png",
    description:
      "Commercial route planner that enforces US FMCSA Hours-of-Service rules (49 CFR Part 395): 11-hour driving and 14-hour duty limits, 30-minute breaks, 10-hour rests, fuel stops, and 70-hour/8-day cycle tracking with 34-hour restarts. Generates official 24-hour ELD/RODS daily log sheets on canvas with multi-page PDF export.",
    tech: ["React 19", "Vite", "Django", "Django REST Framework", "Python", "Leaflet", "HTML5 Canvas", "jsPDF", "Swagger", "Azure"],
    status: "active",
    featured: false,
    showOnHome: false,
  },
  {
    name: "Lenny Growth Assistant",
    subtitle: "Grounded AI copilot for product & growth advice",
    repo: "https://github.com/SandeepVashishtha/The-Lenny-Growth-Assistant",
    screenshotUrl: "https://github.com/SandeepVashishtha/The-Lenny-Growth-Assistant",
    image: "/lenny-growth-assistant.png",
    description:
      "AI copilot grounded in Lenny's Podcast transcripts, with inline timestamped citations on every claim. Uses hybrid retrieval (vector similarity + BM25 fused with Reciprocal Rank Fusion), routes between local Ollama models and Claude / GPT-4o, and renders live artifacts like ROI calculators and PRD templates in a side panel.",
    tech: ["Python", "FastAPI", "Next.js", "PostgreSQL", "RAG", "Ollama", "Docker"],
    status: "active",
    featured: false,
    showOnHome: false,
  },
  {
    name: "TypeRush",
    subtitle: "Arcade typing racer on HTML5 Canvas",
    repo: "https://github.com/SandeepVashishtha/TypeRush",
    url: "https://typerush-ruby-ten.vercel.app",
    image: "/typerush.png",
    description:
      "Browser typing-racing game where your typing drives the car: a 60 FPS canvas engine with parallax tracks, nitro combos, and four adaptive AI opponents from 32 to 115 WPM. Sound effects are synthesized live with the Web Audio API, and personal records persist locally.",
    tech: ["Next.js", "React", "HTML5 Canvas", "Web Audio API", "Tailwind CSS"],
    status: "active",
    featured: false,
    showOnHome: false,
  },
  {
    name: "LaTeX Resume Builder",
    subtitle: "Write resumes in LaTeX with live preview",
    repo: "https://github.com/SandeepVashishtha/LaTeX-Resume-Builder",
    url: "https://latex-resume-builder.vercel.app",
    image: "/latex-resume-builder.png",
    description:
      "Fully client-side resume builder with two modes: a LaTeX code editor and a visual form builder that stay in sync. Includes ATS-friendly templates, real-time preview with KaTeX, A4/Letter paper sizes, and one-click PDF or .tex export with local autosave.",
    tech: ["Next.js", "KaTeX", "jsPDF", "html2canvas", "Tailwind CSS"],
    status: "active",
    featured: false,
    showOnHome: false,
  },
  {
    name: "AlgoVisualizer",
    subtitle: "Interactive algorithm & data structure visualizer",
    repo: "https://github.com/SandeepVashishtha/AlgoVisualizer",
    url: "https://algo-visualizer-cyan.vercel.app",
    image: "/algo-visualizer.png",
    description:
      "Interactive platform for learning data structures and algorithms through animation. Step through sorting and searching techniques, change the input, and watch each comparison and swap happen.",
    tech: ["React", "JavaScript", "CSS"],
    status: "active",
    featured: false,
    showOnHome: false,
  },
  {
    name: "Code Editor",
    subtitle: "In-browser JavaScript editor on Monaco",
    repo: "https://github.com/SandeepVashishtha/Code-Editor",
    url: "https://code-editor-pi-two.vercel.app/",
    image: "/code-editor.png",
    description:
      "Custom code editor built on Monaco, the engine behind VS Code. Write JavaScript with syntax highlighting and IntelliSense-style editing, then run it directly in the browser and see the output.",
    tech: ["React", "Monaco Editor", "JavaScript"],
    status: "active",
    featured: false,
    showOnHome: false,
  },
],
};

export default data;
