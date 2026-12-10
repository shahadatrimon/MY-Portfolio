import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  Braces,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Lightbulb,
  MapPin,
  MonitorSmartphone,
  Palette,
  Server,
  Target,
  Workflow,
} from "lucide-react";

import { ProfilePhoto } from "@/components/profile-photo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Me | Shahadat Hossen Rimon",
  description:
    "Learn about Shahadat Hossen Rimon, a Software Engineer and Web Developer focused on full-stack development, backend engineering, AI applications and creative problem-solving.",
};

const expertise = [
  {
    icon: Code2,
    title: "Full-Stack Web Development",
    text: "Building complete web applications by connecting frontend interfaces with backend functionality and data-driven workflows.",
  },
  {
    icon: MonitorSmartphone,
    title: "Frontend Engineering",
    text: "Creating responsive, interactive and user-friendly interfaces using React.js, JavaScript, Tailwind CSS and Bootstrap.",
  },
  {
    icon: Server,
    title: "Backend Development",
    text: "Developing application logic, REST APIs and server-side functionality using Python, FastAPI and PHP.",
  },
  {
    icon: Database,
    title: "Database Management",
    text: "Working with PostgreSQL, MySQL and Firebase Cloud Firestore to organize, manage and retrieve application data.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    text: "Integrating predictive machine learning models into practical software applications and intelligent digital solutions.",
  },
  {
    icon: Cloud,
    title: "API & Cloud Integration",
    text: "Connecting external services, authentication systems, mapping platforms and cloud-based functionality.",
  },
];

const projects = [
  {
    number: "01",
    category: "AI · FULL-STACK · ROUTE PLANNING",
    title: "AI-Powered Traffic Prediction & Optimal Route System",
    description:
      "A full-stack intelligent traffic management and route-planning application built with React.js, FastAPI, PostgreSQL and XGBoost. It combines machine learning-based traffic forecasting, route optimization, live traffic information and weather data integration to support smarter navigation decisions.",
    tools: ["React.js", "FastAPI", "PostgreSQL", "XGBoost"],
    color: "cyan",
  },
  {
    number: "02",
    category: "FIREBASE · ORGANIZATION MANAGEMENT",
    title: "Manob Sebar Jubo Dipshikha - Organization Management System",
    description:
      "A Firebase-powered web application designed to simplify organizational operations through digital member management, payment tracking, donor records, administrative workflows and printable identification cards and receipts.",
    tools: ["Firebase", "Cloud Firestore", "Web Application"],
    color: "violet",
  },
  {
    number: "03",
    category: "HEALTHCARE · PHP · MYSQL",
    title: "eDoc - Doctor Appointment Management System",
    description:
      "A PHP and MySQL-based healthcare application featuring role-based interfaces for administrators, doctors and patients, with appointment booking, doctor scheduling and patient management functionality.",
    tools: ["PHP", "MySQL", "Role-Based Access"],
    color: "lime",
  },
];

const skillGroups = [
  {
    icon: Braces,
    title: "Programming Languages",
    items: ["Python", "JavaScript", "PHP", "SQL", "Java", "C", "C++", "R"],
  },
  {
    icon: MonitorSmartphone,
    title: "Frontend Technologies",
    items: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "Bootstrap", "Vite"],
  },
  {
    icon: Server,
    title: "Backend Technologies",
    items: ["Python", "FastAPI", "PHP", "REST APIs", "Firebase Authentication"],
  },
  {
    icon: Database,
    title: "Database Technologies",
    items: ["PostgreSQL", "MySQL", "Firebase Cloud Firestore"],
  },
  {
    icon: Workflow,
    title: "Development Tools",
    items: ["Git", "GitHub", "VS Code", "PyCharm", "IntelliJ IDEA", "XAMPP", "Google Colab"],
  },
  {
    icon: BrainCircuit,
    title: "AI & Data Technologies",
    items: ["XGBoost", "Pandas", "NumPy", "Scikit-learn"],
  },
  {
    icon: Palette,
    title: "Creative & Design Skills",
    items: [
      "Responsive Web Design",
      "UI Development",
      "UX Principles",
      "Dashboard Design",
      "Interactive Interfaces",
      "Data Visualization",
    ],
  },
];

const principles = [
  {
    icon: Lightbulb,
    title: "Understand Before Building",
    text: "I enjoy understanding complex problems, identifying requirements and exploring practical solutions before starting development.",
  },
  {
    icon: Workflow,
    title: "Build With Structure",
    text: "I value clean code, thoughtful architecture, reliable data flows and interfaces that are simple and intuitive to use.",
  },
  {
    icon: Target,
    title: "Keep Improving",
    text: "I learn through independent projects, experimentation, troubleshooting and continuously exploring new technologies.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F7F2] text-[#14213D]">

      {/* HERO SECTION */}
      <section className="relative border-b border-[#14213D]/10 bg-[radial-gradient(ellipse_at_80%_30%,rgba(100,121,203,0.12),transparent_45%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:px-10 lg:grid-cols-[1.3fr_0.7fr] lg:py-28">

          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[#2454E6]">
              <span className="h-px w-8 bg-[#2454E6]" />
              ABOUT ME · SOFTWARE ENGINEERING
            </p>

            <h1 className="text-5xl font-extrabold leading-[1.08] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Hi, I&apos;m
              <br />
              <span className="bg-gradient-to-r from-[#2454E6] to-[#6479CB] bg-clip-text text-transparent">
                {siteConfig.name}.
              </span>
            </h1>

            <h2 className="mt-6 text-xl font-semibold text-[#14213D] sm:text-2xl">
               Computer Science & Engineering Student | AI/ML Researcher | UI/UX Designer | Graphic Designer | Data Visualization Specialist | Dashboard Designer | Computer Vision | Explainable AI (XAI) | Python Developer | Frontend & Backend Developer | Web Designer & Developer | Typography Enthusiast | Open to Internships & Collaborations|
            </h2>

            <p className="mt-3 max-w-2xl text-base font-semibold leading-8 text-[#2454E6]">
              Building Intelligent Solutions Through Code, Creativity & Innovation.
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-[#68758D] sm:text-base">
              I&apos;m a passionate Software Engineer and Web Developer with
              a strong foundation in full-stack web development, backend
              engineering, database management and AI-powered application
              development.
            </p>

            <p className="mt-4 flex items-center gap-2 text-sm text-[#68758D]">
              <MapPin size={17} className="text-[#2454E6]" />
              Sitakunda, Chittagong, Bangladesh
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/engineering"
                className="inline-flex items-center gap-2 rounded-full bg-[#2454E6] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#173FC2]"
              >
                Explore My Projects <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#14213D]/15 px-6 py-3 text-sm font-semibold text-[#14213D] transition hover:border-[#2454E6] hover:text-[#2454E6]"
              >
                Get In Touch <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center gap-6">
            <ProfilePhoto
              className="h-56 w-56 overflow-hidden rounded-full border border-[#2454E6]/30 bg-white shadow-[0_0_70px_rgba(36,84,230,0.10)] sm:h-64 sm:w-64"
              sizes="(max-width: 640px) 224px, 256px"
            />

            <div className="w-full max-w-sm rounded-2xl border border-[#14213D]/10 bg-white p-6">
              <div className="mb-4 flex items-center gap-2 text-xs font-bold tracking-widest text-[#2454E6]">
                <GraduationCap size={19} />
                EDUCATION
              </div>

              <h3 className="text-lg font-bold leading-relaxed text-[#14213D]">
                B.Sc. (Honours) in Computer Science & Engineering
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#68758D]">
                University of Science & Technology Chittagong (USTC)
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#14213D]/10 pt-5">
                <div>
                  <strong className="block text-2xl text-[#14213D]">Awaiting</strong>
                  <span className="text-[9px] font-bold tracking-wider text-[#78849A]">CGPA</span>
                </div>
                <div>
                  <strong className="block text-2xl text-[#14213D]">8th</strong>
                  <span className="text-[9px] font-bold tracking-wider text-[#78849A]">SEMESTER</span>
                </div>
                <div>
                  <strong className="block text-2xl text-[#14213D]">2027</strong>
                  <span className="text-[9px] font-bold tracking-wider text-[#78849A]">GRADUATION</span>
                </div>
              </div>

              <p className="mt-4 text-xs text-[#328B68]">
                ● Final-year student
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT INTRODUCTION */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:px-10 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#2454E6]">
            MY APPROACH
          </p>

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            I enjoy the space between
            <br />
            <span className="bg-gradient-to-r from-[#2454E6] to-[#6479CB] bg-clip-text text-transparent">
              logic and art.
            </span>
          </h2>
        </div>

        <div className="space-y-5 text-sm leading-8 text-[#68758D] sm:text-base">
          <p>
            I&apos;m currently pursuing my B.Sc. (Honours) in Computer Science
            & Engineering at the University of Science & Technology
            Chittagong (USTC). As an 8th-semester student with a CGPA of
            3.50 and an expected graduation year of 2027, I&apos;m focused on
            transforming academic knowledge into practical engineering
            skills through real-world software projects.
          </p>

          <p>
            My approach to software development goes beyond writing code.
            I enjoy understanding complex problems, designing effective
            solutions and building applications that are functional,
            scalable in design and intuitive to use.
          </p>

          <p>
            Alongside development, I enjoy graphic design and visual
            communication. I believe engineering and creativity work
            together to make digital products more useful and engaging.
          </p>
        </div>
      </section>

      {/* WHAT I DO */}
      <section className="border-y border-[#14213D]/10 bg-[#EEF2FA] px-6 py-20 md:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#2454E6]">
            WHAT I DO
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            From interface to intelligence.
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#68758D]">
            I specialize in developing modern, responsive and
            database-driven web applications, combining intuitive
            frontend experiences with efficient backend systems.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map(({ icon: Icon, title, text }, index) => (
              <article
                key={title}
                className="rounded-2xl border border-[#14213D]/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#2454E6]/40"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#78849A]">
                    0{index + 1}
                  </span>
                  <Icon className="text-[#2454E6]" size={23} />
                </div>

                <h3 className="text-lg font-bold text-[#14213D]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#68758D]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:py-28">
        <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#2454E6]">
          SELECTED SOFTWARE PROJECTS
        </p>

        <h2 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          Turning ideas into real-world applications.
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#68758D]">
          My development journey includes three independently undertaken
          software projects that demonstrate my work across different
          technologies and application domains.
        </p>

        <div className="mt-12 space-y-4">
          {projects.map((project) => (
            <article
              key={project.number}
              className="grid gap-5 rounded-2xl border border-[#14213D]/10 bg-white p-6 transition hover:border-[#2454E6]/30 sm:grid-cols-[55px_1fr] sm:p-8"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2454E6]/20 bg-[#2454E6]/10 text-sm font-extrabold text-[#2454E6]">
                {project.number}
              </div>

              <div>
                <p className="text-[10px] font-bold tracking-[0.17em] text-[#78849A]">
                  {project.category}
                </p>

                <h3 className="mt-3 text-xl font-bold leading-snug text-[#14213D] sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-4 max-w-4xl text-sm leading-8 text-[#68758D]">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-[#14213D]/10 bg-[#EEF2FA] px-3 py-2 text-xs text-[#53617A]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 flex items-center gap-2 text-xs text-[#78849A]">
          <CheckCircle2 size={15} className="text-[#328B68]" />
          Project descriptions are based on the details provided by me.
        </p>
      </section>

      {/* TECHNICAL SKILLS */}
      <section className="border-y border-[#14213D]/10 bg-[#EEF2FA] px-6 py-20 md:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#2454E6]">
            MY TECHNICAL FOUNDATION
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            The tools I work with.
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#68758D]">
            A grouped overview of my programming languages, development
            frameworks, databases, tools and data technologies.
          </p>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {skillGroups.map(({ icon: Icon, title, items }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#14213D]/10 bg-white p-6"
              >
                <div className="flex items-center gap-3">
                  <Icon className="text-[#2454E6]" size={21} />
                  <h3 className="font-bold text-[#14213D]">{title}</h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#14213D]/10 px-3 py-2 text-xs text-[#53617A]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MINDSET */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:py-28">
        <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#2454E6]">
          MY MINDSET
        </p>

        <h2 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          Clarity, curiosity and continuous growth.
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#68758D]">
          I believe great software engineering is not just about writing
          code. It is about solving meaningful problems with clarity,
          creativity and purpose.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <article
              key={title}
              className="rounded-2xl border border-[#14213D]/10 bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <Icon className="text-[#2454E6]" size={25} />
                <span className="text-xs font-bold text-[#78849A]">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-7 text-lg font-bold text-[#14213D]">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#68758D]">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#6479CB]/20 bg-[radial-gradient(ellipse_at_90%_10%,rgba(100,121,203,0.12),transparent_45%),#FFFFFF] p-7 sm:p-10">
          <Target className="mb-5 text-[#6479CB]" size={28} />

          <p className="text-xs font-bold tracking-[0.2em] text-[#6479CB]">
            MY CAREER VISION
          </p>

          <h3 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-[#14213D] sm:text-4xl">
            Keep learning. Keep building. Create meaningful technology.
          </h3>

          <p className="mt-5 max-w-4xl text-sm leading-8 text-[#68758D]">
            My ambition is to establish myself as a professional Software
            Engineer capable of designing and developing reliable, modern
            and intelligent software systems. I&apos;m particularly
            interested in advancing my expertise in full-stack engineering,
            backend architecture, artificial intelligence, machine learning
            and data-driven software development. I also aspire to explore
            opportunities where software engineering intersects with Data
            Science and Bioinformatics.
          </p>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-6 pb-20 md:px-10 lg:pb-28">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 rounded-3xl border border-[#2454E6]/20 bg-[radial-gradient(ellipse_at_90%_40%,rgba(100,121,203,0.14),transparent_45%),#EEF2FA] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#2454E6]">
              LET&apos;S BUILD SOMETHING MEANINGFUL
            </p>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[#14213D] sm:text-5xl">
              Have a problem to solve?
              <br />
              <span className="bg-gradient-to-r from-[#2454E6] to-[#6479CB] bg-clip-text text-transparent">
                Let&apos;s build something.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#68758D]">
              I&apos;m open to software engineering opportunities,
              internships, collaborative projects and opportunities to learn
              from experienced development teams.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/engineering"
                className="inline-flex items-center gap-2 rounded-full bg-[#2454E6] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#173FC2]"
              >
                Explore My Projects <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#14213D]/20 px-6 py-3 text-sm font-semibold text-[#14213D] transition hover:border-[#2454E6] hover:text-[#2454E6]"
              >
                Get In Touch <ArrowUpRight size={17} />
              </Link>

              {siteConfig.resumeUrl ? (
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#14213D]/20 px-6 py-3 text-sm font-semibold text-[#14213D] transition hover:border-[#6479CB] hover:text-[#6479CB]"
                >
                  Download Resume <ArrowUpRight size={17} />
                </a>
              ) : null}
            </div>
          </div>

          <div className="flex h-36 w-36 shrink-0 flex-col items-center justify-center self-end rounded-full border border-[#2454E6]/25 bg-[#2454E6]/[0.04]">
            <span className="text-4xl font-black tracking-tighter text-[#14213D]">
              SHR
            </span>
            <span className="mt-2 text-[8px] font-bold tracking-[0.2em] text-[#68758D]">
              CODE · CREATE · GROW
            </span>
          </div>
        </div>
      </section>

    </main>
  );
}