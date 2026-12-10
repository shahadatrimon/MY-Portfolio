import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
} from "lucide-react";

type Screenshot = {
  src: string;
  title: string;
  alt: string;
};

type CaseStudy = {
  number: string;
  title: string;
  category: string;
  description: string;
  focus: string;
  approach: string;
  outcome: string;
  contribution: string;
  features: string[];
  technologies: string[];
  screenshots?: Screenshot[];
};

const caseStudies: Record<string, CaseStudy> = {
  "traffic-prediction": {
    number: "01",
    title: "AI-Powered Traffic Prediction & Optimal Route System",
    category: "AI & Machine Learning",
    description:
      "A full-stack intelligent traffic management and route-planning application combining machine learning, route optimization, live traffic information and weather data.",
    focus:
      "Making smarter navigation decisions using traffic forecasting and real-time contextual information.",
    approach:
      "A web-based system combining React.js, FastAPI, PostgreSQL and XGBoost to bring traffic prediction and route-planning capabilities together.",
    outcome:
      "The application brings traffic forecasting, route planning, live traffic information and weather data into one platform.",
    contribution:
      "Independently developed the project across its frontend, backend, database and machine learning components.",
    features: [
      "Machine learning-based traffic forecasting",
      "Optimal route planning",
      "Live traffic information integration",
      "Weather data integration",
      "Frontend and backend integration",
    ],
    technologies: [
      "React.js",
      "FastAPI",
      "PostgreSQL",
      "Python",
      "XGBoost",
    ],
    screenshots: [
      {
        src: "/projects/traffic-prediction/admin-dashboard.png",
        title: "Admin Dashboard",
        alt: "Traffic prediction admin dashboard",
      },
      {
        src: "/projects/traffic-prediction/traffic-route-finder.png",
        title: "Traffic Route Finder",
        alt: "Traffic route finder interface",
      },
      {
        src: "/projects/traffic-prediction/map-intelligence.png",
        title: "Map Intelligence",
        alt: "Interactive route planning map",
      },
      {
        src: "/projects/traffic-prediction/route-history.png",
        title: "Route History",
        alt: "Traffic route history interface",
      },
    ],
  },

  "organization-management": {
    number: "02",
    title: "Manob Sebar Jubo Dipshikha",
    category: "Web Application",
    description:
      "A Firebase-powered organizational management application designed to simplify digital member management, payment tracking, donor records and administrative workflows.",
    focus:
      "Bringing important organizational records and administrative activities into one digital platform.",
    approach:
      "A web application using Firebase and Cloud Firestore to support member records, payment information, donor management and printable documents.",
    outcome:
      "The application brings member management, payment tracking, donor records and administrative workflows together.",
    contribution:
      "Independently developed the application and its Firebase-powered organizational management workflows.",
    features: [
      "Digital member management",
      "Payment tracking",
      "Donor record management",
      "Administrative workflows",
      "Printable member identification cards",
      "Printable receipts",
    ],
    technologies: [
      "Firebase",
      "Cloud Firestore",
      "Firebase Authentication",
      "JavaScript",
      "Web Application",
    ],
  },

  edoc: {
    number: "03",
    title: "eDoc - Doctor Appointment Management System",
    category: "Healthcare Application",
    description:
      "A PHP and MySQL-based healthcare application with separate role-based interfaces for administrators, doctors and patients.",
    focus:
      "Organizing doctor appointments, scheduling and patient management through a structured healthcare application.",
    approach:
      "A database-driven application providing different interfaces and workflows for administrators, doctors and patients.",
    outcome:
      "The application brings appointment booking, doctor scheduling and patient management into one healthcare platform.",
    contribution:
      "Independently developed the PHP and MySQL application, including its role-based workflows and appointment management functionality.",
    features: [
      "Role-based access",
      "Appointment booking",
      "Doctor scheduling",
      "Patient management",
      "Administrator interface",
      "Doctor and patient interfaces",
    ],
    technologies: [
      "PHP",
      "MySQL",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Role-Based Access",
    ],

    screenshots: [
      {
        src: "/projects/edoc/edoc-homepage.png",
        title: "Homepage",
        alt: "eDoc homepage",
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
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies[slug];

  return {
    title: project
      ? `${project.title} | Engineering Portfolio`
      : "Project Not Found",
    description: project?.description,
  };
}

export default async function EngineeringCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = caseStudies[slug];

  if (!project) notFound();

  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#17233f]">

      {/* HERO */}
      <section className="border-b border-[#e7e4df] bg-[radial-gradient(ellipse_at_85%_30%,rgba(169,151,239,0.14),transparent_38%)] px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-6xl">

          <Link
            href="/engineering#projects"
            className="mb-12 inline-flex items-center gap-2 text-sm text-[#66728a] transition hover:text-[#7587d8]"
          >
            <ArrowLeft size={16} />
            Back to engineering projects
          </Link>

          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[.25em] text-[#7587d8]">
            <span className="h-px w-7 bg-[#7184d8]" />
            ENGINEERING / CASE STUDY {project.number}
          </p>

          <h1 className="max-w-5xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            {project.title}
          </h1>

          <p className="mt-7 max-w-3xl text-sm leading-8 text-[#66728a] sm:text-base">
            {project.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-8 border-t border-[#e7e4df] pt-7">

            <div>
              <p className="text-[9px] tracking-widest text-[#8b93a5]">
                PROJECT
              </p>
              <p className="mt-2 text-sm font-semibold">
                {project.number} / 03
              </p>
            </div>

            <div>
              <p className="text-[9px] tracking-widest text-[#8b93a5]">
                CATEGORY
              </p>
              <p className="mt-2 text-sm font-semibold">
                {project.category}
              </p>
            </div>

            <div>
              <p className="text-[9px] tracking-widest text-[#8b93a5]">
                TYPE
              </p>
              <p className="mt-2 text-sm font-semibold">
                Independent Project
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SCREENSHOT GALLERY */}
      {project.screenshots && (
        <section className="px-6 py-20 sm:px-10 lg:px-12">
          <div className="mx-auto max-w-6xl">

            <p className="mb-4 text-[10px] font-bold tracking-[.22em] text-[#7587d8]">
              PROJECT INTERFACE
            </p>

            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Inside the application.
            </h2>

            <p className="mt-4 text-sm text-[#66728a]">
              Explore the actual application interfaces and system screens.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">

              {project.screenshots.map((screenshot, index) => (
                <article
                  key={screenshot.src}
                  className="overflow-hidden rounded-2xl border border-[#e7e4df] bg-white shadow-[0_12px_36px_rgba(23,35,63,0.06)]"
                >
                  <div className="bg-[#efeff6] p-3">
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={1600}
                      height={1000}
                      className="h-auto w-full rounded-lg object-contain"
                    />
                  </div>

                  <div className="flex items-center justify-between p-5">
                    <h3 className="text-sm font-semibold">
                      {String(index + 1).padStart(2, "0")} / {screenshot.title}
                    </h3>
                    <span className="text-xs text-[#7587d8]">
                      Interface
                    </span>
                  </div>
                </article>
              ))}

            </div>
          </div>
        </section>
      )}

      {/* PROJECT OVERVIEW */}
      <section className="border-t border-[#e7e4df] px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.8fr_1.2fr]">

          <div>
            <p className="text-[10px] font-bold tracking-[.22em] text-[#7587d8]">
              01 / PROJECT OVERVIEW
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Understanding the project.
            </h2>
          </div>

          <div className="space-y-10">

            <div>
              <h3 className="text-lg font-bold text-[#17233f]">
                Project Focus
              </h3>
              <p className="mt-4 text-sm leading-8 text-[#66728a]">
                {project.focus}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#17233f]">
                Technical Approach
              </h3>
              <p className="mt-4 text-sm leading-8 text-[#66728a]">
                {project.approach}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#17233f]">
                Project Outcome
              </h3>
              <p className="mt-4 text-sm leading-8 text-[#66728a]">
                {project.outcome}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section className="border-t border-[#e7e4df] bg-[#f2f1f7] px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-6xl">

          <p className="text-[10px] font-bold tracking-[.22em] text-[#7587d8]">
            02 / FUNCTIONALITY
          </p>

          <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
            Key features & capabilities.
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {project.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-[#e7e4df] bg-[#f7f6fb] p-5"
              >
                <Check
                  size={18}
                  className="mt-0.5 shrink-0 text-[#7587d8]"
                />
                <span className="text-sm leading-6 text-[#53617b]">
                  {feature}
                </span>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* DEVELOPMENT CONTRIBUTION */}
      <section className="border-t border-[#e7e4df] px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">

          <div>
            <p className="text-[10px] font-bold tracking-[.22em] text-[#7587d8]">
              03 / DEVELOPMENT
            </p>

            <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
              My development contribution.
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#66728a]">
              {project.contribution}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold">
              Technology Stack
            </h3>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-[#ded8f3] bg-[#f3f0fc] px-4 py-3 text-xs text-[#8b80d9]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-[#e7e4df] bg-[#f2f1f7] px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <p className="text-[10px] font-bold tracking-[.22em] text-[#7587d8]">
              MORE PROJECTS
            </p>

            <h2 className="mt-4 text-3xl font-extrabold">
              Explore more engineering work.
            </h2>
          </div>

          <Link
            href="/engineering#projects"
            className="inline-flex items-center gap-3 rounded-full bg-[#7184d8] px-7 py-4 text-sm font-bold text-[#17233f] transition hover:bg-[#8e9de0]"
          >
            All Projects <ArrowUpRight size={17} />
          </Link>

        </div>
      </section>

    </main>
  );
}