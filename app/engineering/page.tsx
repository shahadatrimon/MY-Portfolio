"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const filters = [
  "All",
  "AI & Machine Learning",
  "Web Application",
  "Healthcare",
] as const;

type Filter = (typeof filters)[number];

type Project = {
  id: number;
  title: string;
  subtitle: string;
  categories: string[];
  description: string;
  focus: string;
  solution: string;
  features: string[];
  contribution: string;
  technologies: string[];
  visual: "traffic" | "organization" | "healthcare";
};

const projects: Project[] = [
  {
    id: 1,
    title: "AI-Powered Traffic Prediction & Optimal Route System",
    subtitle: "AI · FULL-STACK · INTELLIGENT ROUTE PLANNING",
    categories: ["AI & Machine Learning", "Web Application"],
    description:
      "A full-stack intelligent traffic management and route-planning application combining machine learning, route optimization, live traffic information and weather data.",
    focus:
      "Making smarter navigation decisions using traffic forecasting and real-time contextual information.",
    solution:
      "A web-based system combining React.js, FastAPI, PostgreSQL and XGBoost to bring traffic prediction and route-planning capabilities together.",
    features: [
      "Machine learning-based traffic forecasting",
      "Optimal route planning",
      "Live traffic information integration",
      "Weather data integration",
      "Frontend and backend integration",
    ],
    contribution:
      "Independently developed the project across its frontend, backend, database and machine learning components.",
    technologies: [
      "React.js",
      "FastAPI",
      "PostgreSQL",
      "Python",
      "XGBoost",
    ],
    visual: "traffic",
  },
  {
    id: 2,
    title: "Manob Sebar Jubo Dipshikha",
    subtitle: "FIREBASE · ORGANIZATION MANAGEMENT",
    categories: ["Web Application"],
    description:
      "A Firebase-powered organizational management application designed to simplify digital member management, payment tracking, donor records and administrative workflows.",
    focus:
      "Bringing important organizational records and administrative activities into one digital platform.",
    solution:
      "A web application using Firebase and Cloud Firestore to support member records, payment information, donor management and printable documents.",
    features: [
      "Digital member management",
      "Payment tracking",
      "Donor record management",
      "Administrative workflows",
      "Printable member identification cards",
      "Printable receipts",
    ],
    contribution:
      "Independently developed the application and its Firebase-powered organizational management workflows.",
    technologies: [
      "Firebase",
      "Cloud Firestore",
      "Firebase Authentication",
      "JavaScript",
      "Web Application",
    ],
    visual: "organization",
  },
  {
    id: 3,
    title: "eDoc - Doctor Appointment Management System",
    subtitle: "HEALTHCARE · PHP · MYSQL",
    categories: ["Healthcare", "Web Application"],
    description:
      "A PHP and MySQL-based healthcare application with separate role-based interfaces for administrators, doctors and patients.",
    focus:
      "Organizing doctor appointments, scheduling and patient management through a structured healthcare application.",
    solution:
      "A database-driven application providing different interfaces and workflows for administrators, doctors and patients.",
    features: [
      "Role-based access",
      "Appointment booking",
      "Doctor scheduling",
      "Patient management",
      "Administrator interface",
      "Doctor and patient interfaces",
    ],
    contribution:
      "Independently developed the PHP and MySQL application, including its role-based workflows and appointment management functionality.",
    technologies: [
      "PHP",
      "MySQL",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Role-Based Access",
    ],
    visual: "healthcare",
  },
];

type ProjectScreenshot = {
  src: string;
  title: string;
  alt: string;
};

const trafficScreenshots: ProjectScreenshot[] = [
  {
    src: "/projects/traffic-prediction/admin-dashboard.png",
    title: "Admin Dashboard",
    alt: "Traffic prediction admin dashboard",
  },
  {
    src: "/projects/traffic-prediction/traffic-route-finder.png",
    title: "Traffic Route Finder",
    alt: "Live traffic route finder interface",
  },
  {
    src: "/projects/traffic-prediction/map-intelligence.png",
    title: "Map Intelligence",
    alt: "Interactive route planning map",
  },
  {
    src: "/projects/traffic-prediction/route-history.png",
    title: "Route History",
    alt: "Recent route queries and history",
  },
];

const edocScreenshots: ProjectScreenshot[] = [
  {
    src: "/projects/edoc/edoc-homepage.png",
    title: "eDoc Homepage",
    alt: "eDoc healthcare homepage",
  },
  {
    src: "/projects/edoc/admin-dashboard.png",
    title: "Admin Dashboard",
    alt: "eDoc admin dashboard",
  },
  {
    src: "/projects/edoc/doctor-dashboard.png",
    title: "Doctor Dashboard",
    alt: "eDoc doctor dashboard",
  },
  {
    src: "/projects/edoc/patient-dashboard.png",
    title: "Patient Dashboard",
    alt: "eDoc patient dashboard",
  },
];

function ArrowIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function ProjectArtwork({
  type,
}: {
  type: Project["visual"];
}) {
  return (
    <div className="relative flex min-h-[230px] items-center justify-center overflow-hidden rounded-t-[20px] border-b border-[#e7e4df] bg-[#f2f1f8] p-6 sm:min-h-[260px]">
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(126,130,160,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(126,130,160,.12)_1px,transparent_1px)] [background-size:30px_30px]" />

      {type === "traffic" && (
        <div className="relative w-full max-w-[460px] rounded-xl border border-[#e7e4df] bg-white p-5 shadow-[0_14px_40px_rgba(23,35,63,0.10)]">
          <div className="mb-5 flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-[.2em] text-[#7587d8]">
              TRAFFIC INTELLIGENCE
            </span>
            <span className="rounded-full border border-[#b7aaf0]/50 px-3 py-1 text-[9px] text-[#7587d8]">
              ROUTE SYSTEM
            </span>
          </div>

          <div className="relative h-[115px] overflow-hidden rounded-lg border border-[#e7e4df] bg-[#f5f4fa]">
            <svg
              viewBox="0 0 420 115"
              className="h-full w-full"
              preserveAspectRatio="none"
            >
              <path
                d="M-10 95 L90 60 L165 78 L245 20 L330 52 L440 5"
                stroke="#c8c7d4"
                strokeWidth="15"
                fill="none"
              />
              <path
                d="M-10 95 L90 60 L165 78 L245 20 L330 52 L440 5"
                stroke="#7184d8"
                strokeWidth="3"
                strokeDasharray="7 5"
                fill="none"
              />
              <path
                d="M80 -5 L125 40 L175 15 L230 115"
                stroke="#c8c7d4"
                strokeWidth="9"
                fill="none"
              />
              <circle cx="90" cy="60" r="5" fill="#b39ef1" />
              <circle cx="330" cy="52" r="5" fill="#7f90df" />
            </svg>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {["Traffic Forecast", "Route Planning", "Weather Data"].map(
              (item) => (
                <div
                  key={item}
                  className="rounded-md border border-[#e7e4df] bg-[#faf9fd] p-2 text-center text-[9px] text-[#53617b]"
                >
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      )}

      {type === "organization" && (
        <div className="relative grid w-full max-w-[460px] grid-cols-[45px_1fr] overflow-hidden rounded-xl border border-[#e7e4df] bg-white shadow-[0_14px_40px_rgba(23,35,63,0.10)]">
          <div className="flex flex-col items-center gap-5 border-r border-[#e7e4df] bg-[#f5f3fb] py-5">
            <span className="h-3 w-3 rounded bg-[#a895eb]" />
            <span className="h-2 w-4 rounded bg-[#d7d5df]" />
            <span className="h-2 w-4 rounded bg-[#d7d5df]" />
            <span className="h-2 w-4 rounded bg-[#d7d5df]" />
          </div>

          <div className="space-y-4 p-5">
            <div>
              <p className="text-[9px] tracking-widest text-[#7587d8]">
                ORGANIZATION DASHBOARD
              </p>
              <div className="mt-2 h-2 w-32 rounded bg-[#c6c4d0]" />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {["Members", "Payments", "Donors"].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-[#e7e4df] bg-[#faf9fd] p-3"
                >
                  <div className="mb-2 h-2 w-5 rounded bg-[#a895eb]/70" />
                  <p className="text-[9px] text-[#53617b]">{item}</p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-[#e7e4df] p-3">
              <p className="mb-3 text-[9px] text-[#66728a]">
                MANAGEMENT WORKFLOWS
              </p>
              <div className="space-y-2">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-2 rounded-full bg-[#e2e0e9]"
                    style={{ width: `${100 - item * 12}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {type === "healthcare" && (
        <div className="relative z-10 w-full max-w-[460px] overflow-hidden rounded-xl border border-[#e7e4df] bg-white shadow-[0_14px_40px_rgba(23,35,63,0.10)]">
          <img
            src="/projects/edoc/edoc-homepage.png"
            alt="eDoc Doctor Appointment Management System"
            className="block h-auto w-full object-contain"
          />
        </div>
      )}

      {type !== "healthcare" && (
        <span className="absolute bottom-4 right-5 text-[9px] font-semibold tracking-widest text-[#8b93a5]">
          ILLUSTRATIVE PROJECT PREVIEW
        </span>
      )}
    </div>
  );
}

export default function EngineeringPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const [lightboxImage, setLightboxImage] =
    useState<ProjectScreenshot | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;

    return projects.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f7f3] text-[#17233f]">

      {/* HERO */}
      <section className="relative border-b border-[#e7e4df] bg-[radial-gradient(ellipse_at_85%_30%,rgba(169,151,239,0.16),transparent_38%)] px-6 py-24 sm:px-10 sm:py-28 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_250px]">

          <div>
            <p className="mb-10 flex items-center gap-3 text-[11px] font-bold tracking-[.24em] text-[#7587d8]">
              <span className="h-px w-7 bg-[#7184d8]" />
              01 / ENGINEERING DIVISION
            </p>

            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b7aaf0]/50 bg-[#eeeafb] text-2xl text-[#7587d8]">
              {"</>"}
            </div>

            <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-[-.055em] sm:text-6xl lg:text-7xl">
              Turning ideas into
              <span className="block bg-gradient-to-r from-[#b49ff1] via-[#8196e2] to-[#8e82df] bg-clip-text text-transparent">
                working software.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#66728a] sm:text-base">
              A collection of independently developed websites, web
              applications and intelligent software projects. Explore
              the problems, technical approaches and functionality
              behind my work.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#7184d8] px-6 py-4 text-sm font-bold text-[#17233f] transition hover:bg-[#8e9de0]"
              >
                Discuss a project <ArrowIcon />
              </Link>

              <span className="text-[10px] tracking-[.2em] text-[#8b93a5]">
                CODE · SYSTEMS · EXPERIENCE
              </span>
            </div>
          </div>

          <div className="hidden text-center lg:block">
            <p className="text-[10px] font-bold tracking-[.25em] text-[#7587d8]">
              ENGINEERING
            </p>

            <p className="mt-1 text-[120px] font-black leading-none tracking-[-.09em] text-[#7587d8]/75">
              03
            </p>

            <p className="text-[9px] tracking-[.25em] text-[#8b93a5]">
              INDEPENDENT PROJECTS
            </p>
          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="px-6 py-20 sm:px-10 sm:py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">

          <p className="mb-5 flex items-center gap-3 text-[10px] font-bold tracking-[.24em] text-[#7587d8]">
            <span className="h-px w-7 bg-[#7184d8]" />
            ENGINEERING PROJECTS
          </p>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-extrabold tracking-[-.045em] sm:text-5xl">
                Selected technical work.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#66728a]">
                Explore my software projects, their purpose,
                functionality and underlying technologies.
              </p>
            </div>

            <span className="text-xs text-[#8b93a5]">
              {filteredProjects.length} Projects Available
            </span>
          </div>

          {/* FILTERS */}
          <div className="mt-10 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-5 py-3 text-xs transition ${
                  activeFilter === filter
                    ? "border-[#7184d8] bg-[#7184d8] text-[#17233f]"
                    : "border-[#e7e4df] bg-[#f6f5fa] text-[#53617b] hover:border-[#9d90e2] hover:text-[#7587d8]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* PROJECT CARDS */}
          <div className="mt-9 grid gap-7 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-[20px] border border-[#e7e4df] bg-white shadow-[0_12px_36px_rgba(23,35,63,0.06)] transition duration-300 hover:-translate-y-1 hover:border-[#a99be8]/70"
              >
                <ProjectArtwork type={project.visual} />

                <div className="p-6 sm:p-8">

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[10px] font-bold tracking-[.17em] text-[#7587d8]">
                      {String(project.id).padStart(2, "0")} /{" "}
                      {project.subtitle}
                    </span>

                    <span className="rounded-full border border-[#e7e4df] px-3 py-1 text-[9px] text-[#66728a]">
                      Independent Project
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold leading-snug tracking-tight text-[#17233f] sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#66728a]">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#e7e4df] bg-[#f8f7fb] px-3 py-2 text-[10px] text-[#53617b]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-[#e7e4df] pt-5">
                    <span className="text-[10px] tracking-widest text-[#8b93a5]">
                      PROJECT {String(project.id).padStart(2, "0")}
                    </span>

                    <Link
                      href={
                        project.id === 1
                          ? "/engineering/traffic-prediction"
                          : project.id === 2
                          ? "/engineering/organization-management"
                          : "/engineering/edoc"
                      }
                      className="inline-flex items-center gap-3 rounded-full bg-[#7184d8] px-5 py-3 text-xs font-bold text-[#17233f] transition hover:bg-[#8e9de0]"
                    >
                      Explore Case Study <ArrowIcon />
                    </Link>
                  </div>

                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* CASE STUDY MODAL */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            className="relative my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#e7e4df] bg-white p-6 shadow-[0_14px_40px_rgba(23,35,63,0.10)] sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e7e4df] text-xl text-[#53617b] transition hover:border-[#7184d8] hover:text-[#7587d8]"
            >
              ×
            </button>

            <p className="mb-5 text-[10px] font-bold tracking-[.2em] text-[#7587d8]">
              PROJECT {String(selectedProject.id).padStart(2, "0")} /
              CASE STUDY
            </p>

            <h2
              id="project-title"
              className="max-w-2xl pr-8 text-2xl font-extrabold leading-tight sm:text-4xl"
            >
              {selectedProject.title}
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#66728a]">
              {selectedProject.description}
            </p>

            {/* PROJECT SCREENSHOT GALLERY */}
            {(selectedProject.id === 1 || selectedProject.id === 3) && (
              <section className="mt-9">
                <div className="mb-5">
                  <h3 className="text-lg font-bold text-[#7587d8]">
                    Project Screenshots
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#66728a]">
                    {selectedProject.id === 1
                      ? "Explore the main interfaces of the traffic prediction and route-planning system."
                      : "Explore the homepage, administrator dashboard, doctor dashboard and patient dashboard of the eDoc healthcare system."}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {(selectedProject.id === 1
                    ? trafficScreenshots
                    : edocScreenshots
                  ).map((screenshot, index) => (
                    <button
                      type="button"
                      key={screenshot.src}
                      onClick={() => setLightboxImage(screenshot)}
                      className="group overflow-hidden rounded-xl border border-[#e7e4df] bg-white text-left transition hover:border-[#9d90e2] focus:outline-none focus:ring-2 focus:ring-[#9b8ce2]/70"
                      aria-label={`View ${screenshot.title} screenshot`}
                    >
                      <div className="relative aspect-video overflow-hidden bg-white">
                        <Image
                          src={screenshot.src}
                          alt={screenshot.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="object-contain p-1 transition duration-300 group-hover:scale-[1.02]"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-3 p-3">
                        <span className="text-xs font-semibold text-[#53617b]">
                          {String(index + 1).padStart(2, "0")} / {screenshot.title}
                        </span>

                        <span className="shrink-0 text-xs font-semibold text-[#7587d8]">
                          View ↗
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* PROJECT DETAILS */}
            <div className="mt-8 space-y-7">

              <div>
                <h3 className="text-sm font-bold text-[#7587d8]">
                  Project Focus
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#66728a]">
                  {selectedProject.focus}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#7587d8]">
                  Technical Approach
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#66728a]">
                  {selectedProject.solution}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#7587d8]">
                  Key Features
                </h3>

                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {selectedProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 rounded-lg border border-[#e7e4df] bg-[#f7f6fb] p-3 text-sm text-[#53617b]"
                    >
                      <span className="text-[#7587d8]">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#7587d8]">
                  My Development Contribution
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#66728a]">
                  {selectedProject.contribution}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#7587d8]">
                  Technology Stack
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#ded8f3] bg-[#f3f0fc] px-3 py-2 text-xs text-[#8b80d9]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            <div className="mt-9 border-t border-[#e7e4df] pt-6">
              <p className="mb-4 text-xs text-[#8b93a5]">
                GitHub and live demo links can be added when the project
                URLs are available.
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#7184d8] px-6 py-3 text-sm font-bold text-[#17233f] transition hover:bg-[#8e9de0]"
              >
                Discuss a project <ArrowIcon />
              </Link>
            </div>

          </div>
        </div>
      )}

      {/* FULL-SCREEN SCREENSHOT VIEWER */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
          onClick={() => setLightboxImage(null)}
          role="presentation"
        >
          <div
            className="relative w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close screenshot viewer"
              className="absolute -top-12 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-xl text-white transition hover:border-[#7184d8] hover:text-[#b49ff1]"
            >
              ×
            </button>

            <Image
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              width={1600}
              height={900}
              priority
              className="mx-auto max-h-[82vh] w-auto max-w-full rounded-lg object-contain"
            />

            <p className="mt-4 text-center text-sm font-medium text-[#e8e8ef]">
              {lightboxImage.title}
            </p>

          </div>
        </div>
      )}

      {/* BOTTOM CTA */}
      <section className="border-t border-[#e7e4df] bg-[#f2f1f7] px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-2xl border border-[#ded8f3] bg-white bg-[radial-gradient(ellipse_at_90%_50%,rgba(169,151,239,0.16),transparent_40%)] p-8 shadow-[0_12px_36px_rgba(23,35,63,0.05)] sm:p-12 md:flex-row md:items-center">

          <div>
            <p className="text-[10px] font-bold tracking-[.22em] text-[#7587d8]">
              HAVE AN IDEA?
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Let&apos;s build something
              <span className="block bg-gradient-to-r from-[#b49ff1] to-[#8e82df] bg-clip-text text-transparent">
                meaningful.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[#66728a]">
              I&apos;m open to software engineering opportunities,
              internships, collaborations and interesting development
              challenges.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#7184d8] px-7 py-4 text-sm font-bold text-[#17233f] transition hover:bg-[#8e9de0]"
          >
            Get In Touch <ArrowIcon />
          </Link>

        </div>
      </section>

    </main>
  );
}