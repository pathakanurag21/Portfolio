"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Mail,
  Code2,
  Terminal,
  Cpu,
  Server,
  GraduationCap,
  MapPin,
  Send,
  Copy,
  Check,
  Sparkles,
  ChevronRight,
  FolderGit2,
  Cloud,
  X,
  ArrowUpRight,
  Zap,
  Layers
} from "lucide-react";

// Inline SVG brand icons (compatible with latest lucide-react)
const Github = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const Linkedin = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const ROLES = [
  "Full-Stack Developer",
  "MERN Stack Engineer",
  "C++ Problem Solver",
  "DevOps Learner"
];

export default function App() {
  const [activeTab, setActiveTab] = useState("all");
  const [copied, setCopied] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const canvasRef = useRef(null);

  // Typing role animation
  useEffect(() => {
    const current = ROLES[roleIndex];
    const speed = isDeleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedRole.length < current.length) {
        setDisplayedRole(current.slice(0, displayedRole.length + 1));
      } else if (!isDeleting && displayedRole.length === current.length) {
        setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && displayedRole.length > 0) {
        setDisplayedRole(current.slice(0, displayedRole.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  // Scroll progress bar
  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mouse spotlight tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Background Canvas Particle Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 1,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168, 85, 247, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(147, 51, 234, ${0.14 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("pathakanurag286@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const projects = [
    {
      id: "project-manager",
      title: "Full-Stack Project Manager App",
      category: "fullstack",
      description:
        "Task management platform with interactive Kanban boards, real-time WebSocket updates, and a sleek responsive UI.",
      longDescription:
        "A full-stack workflow management tool designed to streamline team collaboration and project tracking. Built with React, Vite, and Tailwind CSS on the frontend, paired with real-time WebSocket synchronization and REST API integration.",
      tech: ["React", "Vite", "Node.js", "Express", "Tailwind CSS", "WebSockets"],
      github: "https://github.com/pathakanurag21/projectmanagement",
      highlights: ["Interactive Kanban task boards", "Real-time WebSocket sync", "Responsive dark-mode UI"],
      badge: "Full-Stack"
    },
    {
      id: "ecommerce-tracking",
      title: "E-Commerce Order Tracker",
      category: "fullstack",
      description:
        "Modern e-commerce frontend and order tracking dashboard featuring delivery milestones, filtering, and crisp product flows.",
      longDescription:
        "A clean, responsive order tracking and e-commerce interface providing transparent views of package dispatches, transit statuses, and dynamic order details with modular React components.",
      tech: ["JavaScript", "React", "Tailwind CSS", "REST API"],
      github: "https://github.com/pathakanurag21",
      highlights: ["Live delivery status timeline", "Interactive order filtering", "Mobile-first responsive layout"],
      badge: "Frontend"
    },
    {
      id: "sudoku-solver",
      title: "Recursive Sudoku Solver",
      category: "cpp",
      description:
        "High-performance C++ terminal solver using recursive backtracking to solve 9×9 Sudoku grids with instant validation.",
      longDescription:
        "An algorithmic project in C++ implementing recursive backtracking and strict row, column, and 3×3 subgrid constraint validation to solve complex 9×9 Sudoku puzzles cleanly and efficiently.",
      tech: ["C++", "Data Structures", "Algorithms", "Backtracking"],
      github: "https://github.com/pathakanurag21",
      highlights: ["Recursive backtracking engine", "Row/Column/3×3 subgrid checks", "Fast CLI execution"],
      badge: "C++ Algorithm"
    },
    {
      id: "cgpa-calculator",
      title: "C++ CGPA & GPA Calculator",
      category: "cpp",
      description:
        "Console-based C++ application for computing semester GPAs and cumulative CGPAs across course credits and grade points.",
      longDescription:
        "A C++ utility developed to streamline academic GPA and CGPA calculations, accurately handling multi-course credits, grade points, and cumulative multi-semester score aggregations.",
      tech: ["C++", "Console UI", "Algorithms"],
      github: "https://github.com/pathakanurag21/codealpha_cgpacalculator-",
      highlights: ["Weighted semester GPA math", "Multi-semester CGPA tracking", "Clean interactive CLI"],
      badge: "C++ Utility"
    },
  ];

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500 selection:text-white overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-purple-500 via-indigo-400 to-cyan-400 z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Mouse Spotlight Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(168, 85, 247, 0.08), transparent 40%)`,
        }}
      />

      {/* Animated Canvas Mesh */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-40" />

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/75 border-b border-slate-800/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a
            href="#"
            className="text-lg font-bold bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent flex items-center gap-2"
          >
            <Terminal className="w-5 h-5 text-purple-400" />
            <span>Anurag Pathak</span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm text-slate-300 font-medium">
            <a href="#about" className="hover:text-purple-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-purple-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-purple-400 transition-colors">Projects</a>
            <a href="#education" className="hover:text-purple-400 transition-colors">Education</a>
            <a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/pathakanurag21"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white hover:border-purple-500/50 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              onClick={handleCopyEmail}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600/20 text-purple-300 border border-purple-500/30 text-xs font-semibold hover:bg-purple-600/30 transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Mail className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied!" : "Copy Email"}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-300 text-xs font-medium backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              <span>B.Tech CSE • Open to SWE / Full-Stack Roles</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Hi, I&apos;m <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">Anurag Pathak</span>
            </h1>

            <div className="text-xl sm:text-2xl font-mono text-slate-300 flex items-center gap-2 h-8">
              <span className="text-purple-400">&gt;</span>
              <span>{displayedRole}</span>
              <span className="w-2.5 h-6 bg-purple-400 animate-pulse inline-block" />
            </div>

            <p className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
              Final-year Computer Science student in Lucknow building fast full-stack web apps with the <strong className="text-slate-200">MERN stack</strong> and algorithmic solutions in <strong className="text-slate-200">C++</strong>.
            </p>

            <div className="flex items-center gap-4 text-slate-400 text-sm">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-purple-400" />
                Lucknow, India
              </span>
              <span className="text-slate-700">•</span>
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Available for Internships & Full-Time
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm hover:from-purple-500 hover:to-indigo-500 transition-all shadow-lg shadow-purple-600/25 flex items-center gap-2 group"
              >
                <span>View Projects</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white hover:border-purple-500/40 font-semibold text-sm transition-all flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Get in Touch</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Terminal Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-slate-900/80 border border-slate-800/90 shadow-2xl shadow-purple-950/30 backdrop-blur-xl overflow-hidden hover:border-purple-500/40 transition-all duration-300">
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-400">anurag@dev:~/portfolio</span>
              </div>

              <div className="p-5 font-mono text-xs sm:text-sm space-y-3 leading-relaxed">
                <div>
                  <span className="text-emerald-400">$</span>{" "}
                  <span className="text-slate-200">cat profile.json</span>
                </div>
                <div className="pl-2 text-slate-300 space-y-1">
                  <div>&#123;</div>
                  <div className="pl-4">
                    <span className="text-purple-400">&quot;name&quot;</span>:{" "}
                    <span className="text-emerald-300">&quot;Anurag Pathak&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-purple-400">&quot;degree&quot;</span>:{" "}
                    <span className="text-emerald-300">&quot;B.Tech CSE (Final Year)&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-purple-400">&quot;location&quot;</span>:{" "}
                    <span className="text-emerald-300">&quot;Lucknow, UP, India&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-purple-400">&quot;stack&quot;</span>: [
                    <span className="text-cyan-300">&quot;MERN&quot;</span>,{" "}
                    <span className="text-cyan-300">&quot;Next.js&quot;</span>,{" "}
                    <span className="text-cyan-300">&quot;C++&quot;</span>],
                  </div>
                  <div className="pl-4">
                    <span className="text-purple-400">&quot;exploring&quot;</span>:{" "}
                    <span className="text-amber-300">&quot;Docker &amp; CI/CD&quot;</span>
                  </div>
                  <div>&#125;</div>
                </div>
                <div className="pt-2 flex items-center gap-2 text-slate-400">
                  <span className="text-emerald-400">$</span>
                  <span className="animate-pulse">_</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Impact Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
          {[
            { label: "Core Stack", value: "MERN + Next.js", icon: Layers },
            { label: "Problem Solving", value: "C++ & DSA", icon: Zap },
            { label: "Featured Projects", value: "4 Live Repos", icon: FolderGit2 },
            { label: "Focus Area", value: "Full-Stack SWE", icon: Code2 },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-sm hover:border-purple-500/30 transition-all"
            >
              <stat.icon className="w-4 h-4 text-purple-400 mb-2" />
              <div className="text-sm font-bold text-white">{stat.value}</div>
              <div className="text-xs text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/60">
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 flex items-center gap-2">
            <Cpu className="w-6 h-6 text-purple-400" />
            <span>Tech Stack & Competencies</span>
          </h2>
          <p className="text-slate-400 text-sm">Core technologies I build, debug, and deploy with.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-4">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Full-Stack Web</h3>
            <div className="flex flex-wrap gap-2">
              {["React", "Next.js", "Vite", "Tailwind CSS", "Node.js", "Express", "WebSockets", "JavaScript (ES6+)"].map((skill) => (
                <span key={skill} className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono hover:border-purple-500/40 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4">
              <Server className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">DevOps & Tools</h3>
            <div className="flex flex-wrap gap-2">
              {["Docker", "Git & GitHub", "CI/CD Pipelines", "Linux", "AWS Basics", "Nginx", "VS Code"].map((skill) => (
                <span key={skill} className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-indigo-300 text-xs font-mono hover:border-indigo-500/40 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4">
              <Terminal className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Core CS & Languages</h3>
            <div className="flex flex-wrap gap-2">
              {["C++", "C++ STL", "JavaScript", "Python", "Data Structures", "Algorithms", "Backtracking"].map((skill) => (
                <span key={skill} className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-cyan-300 text-xs font-mono hover:border-cyan-500/40 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Showcase Section */}
      <section id="projects" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/60">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 flex items-center gap-2">
              <FolderGit2 className="w-6 h-6 text-purple-400" />
              <span>Featured Projects</span>
            </h2>
            <p className="text-slate-400 text-sm">Filter by stack to explore my repositories.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
            {[
              { id: "all", label: "All Projects" },
              { id: "fullstack", label: "MERN & Full-Stack" },
              { id: "cpp", label: "C++ Algorithms" },
              { id: "devops", label: "DevOps (Soon)" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-purple-600 text-white shadow-md shadow-purple-600/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "devops" ? (
          <div className="p-12 text-center rounded-2xl bg-slate-900/40 border border-dashed border-slate-700 backdrop-blur-md">
            <Cloud className="w-12 h-12 text-purple-400 mx-auto mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-white mb-2">DevOps Projects Coming Soon</h3>
            <p className="text-slate-400 text-sm max-w-md mx-auto">
              Currently keeping this section ready for upcoming containerized deployments and CI/CD pipelines.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative rounded-2xl bg-slate-900/60 border border-slate-800/80 p-6 backdrop-blur-md hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono">
                      {project.badge}
                    </span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-slate-800"
                      aria-label={`GitHub repo for ${project.title}`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors flex items-center gap-1.5">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" />
                  </h3>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800/80 text-slate-400 text-[11px] font-mono">
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-purple-500/50 hover:bg-purple-600/10 text-slate-300 hover:text-white text-xs font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <span>View Project Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Education & Journey Section */}
      <section id="education" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/60">
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-purple-400" />
            <span>Academic & Technical Background</span>
          </h2>
          <p className="text-slate-400 text-sm">Education and hands-on engineering training.</p>
        </div>

        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-purple-500/30 transition-all">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono mb-2">
                Current Education
              </div>
              <h3 className="text-lg font-bold text-white">Bachelor of Technology (B.Tech) — Computer Science</h3>
              <p className="text-slate-400 text-sm">Final Year • Lucknow, Uttar Pradesh</p>
            </div>
            <div className="text-slate-400 font-mono text-sm">Expected 2027</div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-indigo-500/30 transition-all">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono mb-2">
                Training Programs
              </div>
              <h3 className="text-lg font-bold text-white">MERN Stack Development & DevOps Foundations</h3>
              <p className="text-slate-400 text-sm">Practical project building with React, Node.js, C++, Git, and container workflows.</p>
            </div>
            <div className="text-slate-400 font-mono text-sm">Completed</div>
          </div>
        </div>
      </section>

      {/* Direct Contact Section */}
      <section id="contact" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/60">
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-8 sm:p-12 max-w-2xl mx-auto text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1/2 bg-purple-500/15 blur-3xl pointer-events-none" />

          <div className="w-16 h-16 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8" />
          </div>

          <h2 className="text-3xl font-extrabold text-white mb-3">Let&apos;s Build Something Great</h2>
          <p className="text-slate-400 mb-8 text-sm max-w-md mx-auto leading-relaxed">
            Open to Software Developer, Full-Stack / MERN Stack roles, and interesting collaborations.
          </p>

          <div className="flex items-center justify-between bg-slate-950 border border-slate-800 rounded-xl p-3 mb-6 max-w-md mx-auto">
            <span className="text-slate-200 font-mono text-xs sm:text-sm px-2 truncate">
              pathakanurag286@gmail.com
            </span>
            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg transition"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <a
              href="mailto:pathakanurag286@gmail.com?subject=Portfolio%20Inquiry"
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium rounded-xl transition shadow-lg shadow-purple-600/20 text-sm"
            >
              <Send className="w-4 h-4" />
              <span>Open Email Client</span>
            </a>

            <a
              href="https://github.com/pathakanurag21"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium rounded-xl transition border border-slate-700 text-sm"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/60 py-8 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Anurag Pathak. Built with Next.js &amp; Tailwind CSS.</p>
          <div className="flex items-center gap-5">
            <a href="https://github.com/pathakanurag21" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition-colors">LinkedIn</a>
            <a href="mailto:pathakanurag286@gmail.com" className="hover:text-slate-300 transition-colors">Email</a>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono mb-3 inline-block">
              {selectedProject.badge}
            </span>

            <h3 className="text-2xl font-bold text-white mb-2">{selectedProject.title}</h3>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">{selectedProject.longDescription}</p>

            <div className="mb-6">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Key Highlights</h4>
              <ul className="space-y-1.5">
                {selectedProject.highlights.map((h, i) => (
                  <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={selectedProject.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium rounded-xl text-xs flex items-center justify-center gap-2 transition"
            >
              <Github className="w-4 h-4" />
              <span>View Source Code</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}