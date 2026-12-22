import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink, GitBranch, CheckCircle2, PlayCircle } from "lucide-react";
import { notFound } from "next/navigation";



// 1. Defined project details dataset
const PROJECTS_DATA = [
  {
    slug: "saas-workspace",
    title: "SaaS WorkSpace",
    subtitle: "Project Management Platform",
    description:
      "A feature-rich SaaS application engineered for team productivity, dynamic project assignment, real-time tracking, and modular task management.",
    fullDescription:
      "Built with a scalable Next.js and Node.js architecture, SaaS WorkSpace streamlines modern project workflows. It features real-time dynamic updates via Socket.IO, custom dashboard analytics, dynamic role management, and file sharing integrations.",
    techStack: ["Next.js", "Node.js", "Express", "MongoDB", "Socket.IO", "Tailwind CSS"],
    highlights: [
      "Role-based authentication & route protection",
      "Real-time dynamic task board powered by WebSockets",
      "Interactive data visualizations and reporting dashboards",
      "Integrated file management system for task attachments",
    ],
    github: "https://github.com/Ravijoshi28/ProjectManagement-__developmentphase__",
    liveDemo: "https://project-management-developmentphase.vercel.app/",
    image:
        "/pmitask.png"
  },
  {
  slug: "practice",
  title: "Link Shortener",
  subtitle: "Practice Project for Docker, Redis & Kubernetes",
  description:
    "A full-stack URL shortener built to practice backend development, Redis caching, Docker containerization, and local Kubernetes deployment.",
  fullDescription:
    "Built with a Next.js frontend and an Express backend using Prisma and PostgreSQL. Users can create custom short links and view their previous links. I added Redis caching while learning pagination, containerized the frontend and backend with Docker, and deployed them to a local Kubernetes cluster using Deployments and Services.",
  techStack: [
    "Next.js",
    "Node.js",
    "Express",
    "Prisma",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Kubernetes",
  ],
  highlights: [
    "Custom short links and URL redirects",
    "Paginated link history with Redis caching",
    "Dockerized frontend and backend",
    "Local Kubernetes deployment with Deployments and Services",
  ],
  github: "https://github.com/Ravijoshi28/Practice",
  liveDemo: "",
  image: "/practice.png",
},
  {
    slug: "beatsync",
    title: "BeatSync",
    subtitle: "Music Streaming & Social Chat Platform",
    description:
      "A Spotify-inspired audio streaming service combined with live social messaging to listen and chat with friends synchronously.",
    fullDescription:
      "BeatSync merges media playback with instant communication. Users can stream custom audio playlists while enjoying seamless chat interaction powered by WebSockets and seamless modern user authentication.",
    techStack: ["React", "Node.js", "Express", "Socket.IO", "Clerk", "Tailwind CSS"],
    highlights: [
      "Integrated music player with modern audio control features",
      "Real-time synchronized chat rooms using WebSockets",
      "Authentication managed via Clerk",
      "Fully responsive, dark-mode focused UI component design",
    ],
    github: "https://github.com/Ravijoshi28/spotify-clone",
    liveDemo: "https://spotify-clone-1chn.onrender.com/",
    image:
        "/spotify.png"
        },
  {
    slug: "echochat",
    title: "EchoChat",
    subtitle: "Real-Time Web Chat Application",
    description:
      "A lightning-fast real-time chat application tailored for low-latency messaging and dynamic web interaction.",
    fullDescription:
      "EchoChat focuses on modular architecture and performance optimization. It delivers real-time messaging capabilities with minimal delay while ensuring efficient resource handling on both frontend and backend.",
    techStack: ["React", "Express.js", "Node.js", "MongoDB", "Socket.IO"],
    highlights: [
      "Low-latency WebSocket messaging backend",
      "Optimized API communication and fast database queries",
      "Clean dynamic UI built with responsive design patterns",
      "Modular backend architecture built for scalability",
    ],
    github: "https://github.com/Ravijoshi28/app",
    liveDemo: "https://app-1-j033.onrender.com",
    image:
        "/chatapp.png"
        },
   {
    slug: "wenweaver",
    title: "WenWeaver",
    subtitle: "Real-Time Web Ide",
    description:"Real Time Web Ide ",
    fullDescription:
      "Built a browser-based collaborative web IDE that enables users to create, edit, and preview Next.js projects in real time. It features a Monaco code editor, Yjs-powered real-time collaboration, Zustand state management, Supabase file storage, Redis-based rate limiting, and Docker-powered live previews.",
    techStack: ["Next.js", "React", "TypeScript", "Monaco" ,"Editor", "Yjs", "Zustand", "Supabase", "Redis", "Vercel SandBox", "Prisma"],
    highlights: [
      "Browser-Based Code Editor — Monaco Editor with syntax highlighting and developer-friendly editing.",
      "Optimized WebWeaver’s collaborative editor by replacing full project tree updates with path based immutable updates and removing duplicate persistence; reduced p95 state update time 66.5% for a 1,000 file fixture (14.991 ms → 5.015 ms).",
"Real-Time Collaboration — Multiple users can edit files simultaneously using Yjs + WebSockets.",
"Project & File Management — Create files/folders and manage projects using full file-path-based identification.",
"Live Project Preview — Run Next.js projects inside Vercel Sandbox containers and preview them directly in the browser.",
"Cloud File Storage — Project files are persisted using Supabase Storage.",
"State Management — Efficient project and editor state handling with Zustand.",
"Authentication & Authorization — Secure access to user projects and APIs.",
"API Rate Limiting — Redis/Upstash-based rate limiting to protect authentication, file-saving, and preview APIs.",
"Persistent Project Data — Project metadata and relationships managed with Prisma.",
"Responsive Developer UI — VS Code-inspired file explorer, editor, and preview workspace.",
    ],
    github: "https://github.com/Ravijoshi28/wenweaver",
    liveDemo: "https://wen-weaver.vercel.app/auth",
    image:
      "/ide.png",
  },
  {
    slug: "EzNotification",
    title: "EzNotification",
    subtitle: "Notification Service Provider",
    description:
      "A developer-focused notification platform that centralizes delivery workflows, so teams can spend less time wiring notifications and more time building their product.",
    fullDescription:
      "EzNotification provides a single, developer-friendly API for reliable notification delivery. The project combines a clear operational dashboard, background processing, and a lightweight SDK to make integration and testing straightforward across email and web-push workflows.",
    techStack: ["Next.js", "Node.js", "Express", "PostgreSQL", "Prisma", "Web Push", "Tailwind CSS", "Nodemailer", "Custom SDK"],
    highlights: [
      "One API key and integration surface for supported notification channels.",
      "Custom SDK for handling browser push-permission requests with a simple, reusable control.",
      "Background job processing designed to keep notification work out of the main application flow.",
      "Operational dashboard for reviewing delivery activity and service status at a glance.",
      "Dedicated test route for safely validating notification payloads during integration.",
      "Email and web-push notifications are currently supported, with room to add further channels.",
    ],
    github: "https://github.com/Ravijoshi28",
    liveDemo: "",
    demoVideo: "/EznotiDemo.mp4",
    availabilityNote:
      "This project is shared as a recorded demo rather than a public service because reliable notification delivery needs continuously running workers, monitored infrastructure, and budgeted provider usage. SMTP integration uses an app-specific password or provider-managed credential—not an email account's actual password—and production secrets belong in server-side environment variables. The video demonstrates the product flow and core functionality without exposing credentials or operating a delivery endpoint without the appropriate safeguards.",
    image:
        "/Notification_service.png"
  },
  {
    slug: "factoryops_ai",
    title: "FactoryOps AI",
    subtitle: "AI-Powered Factory Operations Platform",
    description:
      "An AI-powered platform designed to help teams monitor factory operations and improve production workflows.",
    fullDescription:
      "FactoryOps AI brings factory operations into a single experience, helping teams understand production activity and make informed operational decisions. Watch the product demo to see the platform in action.",
    techStack: ["AI", "Next.js", "Factory Operations"],
    highlights: [
      "AI-assisted factory operations workflows",
      "Production monitoring and operational insights",
      "Product walkthrough available as a recorded demo",
    ],
    github: "https://github.com/Ravijoshi28/FactoryOps_AI",
    liveDemo: "",
    demoVideo: "/FactoryOps_Product_Demo_Edited.mp4",
    image: "/",
  },
];

interface PageProps {
  params: Promise<{
    name: string;
  }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { name } = await params;

  // 2. Look up the project matching the route name parameter
  const project = PROJECTS_DATA.find(
    (p) => p.slug.toLowerCase() === name.toLowerCase()
  );

  // Fallback if project slug is invalid
  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-16">
      {/* Back Button */}
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-green-400 hover:text-green-300 transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Projects
      </Link>

      <main className="max-w-4xl mx-auto space-y-10">
        {/* Header Section */}
        <div className="space-y-4 border-b border-zinc-800 pb-8">
          <span className="text-sm font-mono text-green-400">{"// "}{project.subtitle}</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">{project.title}</h1>
          <p className="text-lg text-zinc-400 leading-relaxed">{project.description}</p>

          {/* Action Links */}
          <div className="flex items-center gap-4 pt-2">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg hover:border-green-400 hover:text-green-400 transition-all text-sm"
            >
              <GitBranch className="h-4 w-4" /> Code Repository
            </a>
            
            {project.demoVideo ? (
              <a
                href="#demo"
                className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-zinc-950 font-semibold rounded-lg hover:bg-green-400 transition-all text-sm"
              >
                <PlayCircle className="h-4 w-4" /> Watch Demo
              </a>
            ) : project.liveDemo ? (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-zinc-950 font-semibold rounded-lg hover:bg-green-400 transition-all text-sm"
              >
                <ExternalLink className="h-4 w-4" /> Live Preview
              </a>
            ) : null}
          </div>
        </div>

        {/* Project image or demo */}
        {project.demoVideo ? (
          <div id="demo" className="overflow-hidden rounded-2xl border border-zinc-800 bg-black">
            <video controls preload="metadata" className="w-full" aria-label={`${project.title} demo video`}>
              <source src={project.demoVideo} type="video/mp4" />
              Your browser does not support embedded video.
            </video>
          </div>
        ) : (
          <div className="relative w-full h-[300px] md:h-[450px] overflow-hidden rounded-2xl border border-zinc-800">
            <Image
              loading="eager"
              src={project.image}
              alt={project.title}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        )}

        {/* Technical Highlights & Full Overview */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-white">Project Overview</h2>
            <p className="text-zinc-400 leading-relaxed">{project.fullDescription}</p>

            {project.availabilityNote && (
              <div className="rounded-xl border border-amber-400/30 bg-amber-400/5 p-4 text-sm leading-relaxed text-zinc-300">
                <span className="font-semibold text-amber-300">Deployment note: </span>
                {project.availabilityNote}
              </div>
            )}

            <h3 className="text-xl font-bold text-white pt-4">Key Features</h3>
            <ul className="space-y-3">
              {project.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-3 text-zinc-300">
                  <CheckCircle2 className="h-5 w-5 text-green-400 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Sidebar */}
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-6 h-fit space-y-4">
            <h3 className="text-lg font-bold text-white">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-zinc-800 text-green-400 font-mono text-xs rounded-full border border-zinc-700/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
