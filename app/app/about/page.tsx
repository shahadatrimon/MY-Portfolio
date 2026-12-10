import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  Braces,
  CheckCircle2,
  CloudCog,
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
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Meet Shahadat Hossen Rimon, a Computer Science and Engineering student focused on software engineering, full-stack web development, AI-powered applications, and creative problem-solving.",
};

const expertise = [
  {
    icon: Code2,
    number: "01",
    title: "Full-Stack Web Development",
    text: "Building complete web applications by connecting user-facing interfaces with backend functionality and data-driven workflows.",
  },
  {
    icon: MonitorSmartphone,
    number: "02",
    title: "Frontend Engineering",
    text: "Creating responsive, interactive, and user-friendly interfaces with React.js, JavaScript, Tailwind CSS, and Bootstrap.",
  },
  {
    icon: Server,
    number: "03",
    title: "Backend Development",
    text: "Developing application logic, REST APIs, and server-side functionality with Python, FastAPI, and PHP.",
  },
  {
    icon: Database,
    number: "04",
    title: "Database Management",
    text: "Structuring and working with application data using PostgreSQL, MySQL, and Firebase Cloud Firestore.",
  },
  {
    icon: BrainCircuit,
    number: "05",
    title: "AI & Machine Learning Integration",
    text: "Connecting predictive machine-learning models with practical software applications and data-driven features.",
  },
  {
    icon: CloudCog,
    number: "06",
    title: "API & Cloud Integration",
    text: "Integrating external services, authentication systems, mapping platforms, and cloud-based functionality.",
  },
];

const projects = [
  {
    number: "01",
    category: "AI · FULL-STACK · ROUTE PLANNING",
    title: "AI-Powered Traffic Prediction & Optimal Route System",
    description:
      "A full-stack intelligent traffic management and route-planning application built with React.js, FastAPI, PostgreSQL, and XGBoost. It combines machine-learning-based traffic forecasting, route optimization, live traffic information, and weather data integration to support smarter navigation decisions.",
    tools: ["React.js", "FastAPI", "PostgreSQL", "XGBoost"],
    accent: "cyan",
  },
  {
    number: "02",
    category: "FIREBASE · ORGANIZATION MANAGEMENT",
    title: "Manob Sebar Jubo Dipshikha — Organization Management System",
    description:
      "A Firebase-powered web application designed to simplify organizational operations through digital member management, payment tracking, donor records, administrative workflows, and printable identification cards and receipts.",
    tools: ["Firebase", "Cloud Firestore", "Web Application", "Print Workflows"],
    accent: "violet",
  },
  {
    number: "03",
    category: "HEALTHCARE · PHP · MYSQL",
    title: "eDoc — Doctor Appointment Management System",
    description:
      "A PHP and MySQL-based healthcare application featuring role-based interfaces for administrators, doctors, and patients, with appointment booking, doctor scheduling, and patient management functionality.",
    tools: ["PHP", "MySQL", "Role-Based Access", "Appointment Booking"],
    accent: "lime",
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
    title: "Frontend",
    items: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "Bootstrap", "Vite"],
  },
  {
    icon: Server,
    title: "Backend",
    items: ["Python", "FastAPI", "PHP", "REST APIs", "Firebase Authentication"],
  },
  {
    icon: Database,
    title: "Databases",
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
    title: "Understand before building",
    text: "I start by understanding the problem, the people using the solution, and the practical constraints around it.",
  },
  {
    icon: Workflow,
    title: "Build with structure",
    text: "I value clean code, thoughtful architecture, reliable data flows, and interfaces that are clear to use.",
  },
  {
    icon: Target,
    title: "Improve continuously",
    text: "I learn by building, testing ideas, troubleshooting unfamiliar problems, and improving with every project.",
  },
];

export default function AboutPage() {
  return (
    <div className="inner-page about-page">
      <section className="inner-hero about-hero about-hero-expanded">
        <div className="container inner-hero-content about-hero-layout">
          <Reveal className="about-hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" />ABOUT ME · SOFTWARE ENGINEERING</p>
            <h1>Hi, I&apos;m<br /><span className="gradient-text">{siteConfig.name}.</span></h1>
            <p className="about-role">Software Engineer &amp; Web Developer</p>
            <p className="about-tagline">Building Intelligent Solutions Through Code, Creativity &amp; Innovation.</p>
            <p className="inner-hero-description">
              I&apos;m a Computer Science &amp; Engineering student focused on full-stack web development, backend engineering, database management, and AI-powered application development. I enjoy turning complex problems into practical, intuitive software experiences.
            </p>
            <p className="about-location"><MapPin size={15} /> {siteConfig.location}</p>
            <div className="about-hero-actions">
              <Link href="/engineering" className="button button-primary">Explore my projects <ArrowUpRight size={17} /></Link>
              <Link href="/contact" className="button button-secondary">Get in touch <ArrowUpRight size={17} /></Link>
            </div>
          </Reveal>

          <Reveal className="about-hero-side" delay={0.1}>
            <ProfilePhoto className="about-monogram about-photo about-portrait" sizes="(max-width: 700px) 150px, 230px" />
            <div className="about-education-card">
              <div className="about-education-heading"><GraduationCap size={17} /><span>EDUCATION</span></div>
              <h2>B.Sc. (Honours) in Computer Science &amp; Engineering</h2>
              <p>University of Science &amp; Technology Chittagong (USTC)</p>
              <div className="about-education-stats">
                <div><strong>3.50</strong><span>CGPA</span></div>
                <div><strong>8th</strong><span>SEMESTER</span></div>
                <div><strong>2027</strong><span>EXPECTED GRADUATION</span></div>
              </div>
              <span className="about-student-status"><i /> Final-year student</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container about-content-grid about-intro-grid">
          <Reveal>
            <p className="eyebrow"><span className="eyebrow-line" />MY APPROACH</p>
            <h2 className="section-title">Beyond writing code.<br /><span className="gradient-text">Solving real problems.</span></h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="about-prose">
              <p>
                My approach to software development goes beyond writing code. I enjoy understanding complex problems, designing effective solutions, and building applications that are functional, thoughtfully structured, and intuitive to use.
              </p>
              <p>
                As a final-year CSE student in my 8th semester at the University of Science &amp; Technology Chittagong, I&apos;m focused on turning academic knowledge into practical engineering skills through independently undertaken software projects. My current CGPA is 3.50, and my expected graduation year is 2027.
              </p>
              <p>
                I&apos;m especially interested in the connection between frontend experiences, backend systems, databases, and intelligent features. I also enjoy creative design, because strong visual communication can make a digital product clearer and easier to use.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding section-muted">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="WHAT I DO"
              title="From interface to intelligence."
              description="My technical interests and practical development experience cover the core parts of modern, database-driven web applications."
            />
          </Reveal>
          <div className="about-expertise-grid">
            {expertise.map(({ icon: Icon, number, title, text }, index) => (
              <Reveal key={number} delay={index * 0.045} className="about-expertise-card">
                <div className="about-card-top"><span>{number}</span><Icon size={20} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="SELECTED SOFTWARE PROJECTS"
              title="Turning ideas into real-world applications."
              description="Three independently undertaken projects that have helped me practice application architecture, frontend-backend integration, database operations, API communication, and software problem-solving."
            />
          </Reveal>
          <div className="about-project-list">
            {projects.map((project, index) => (
              <Reveal key={project.number} delay={index * 0.07} className={`about-project-card about-project-${project.accent}`}>
                <div className="about-project-index">{project.number}</div>
                <div className="about-project-main">
                  <div className="about-project-category">{project.category}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="about-project-tools">
                    {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                </div>
                <div className="about-project-mark" aria-hidden="true"><ArrowUpRight size={22} /></div>
              </Reveal>
            ))}
          </div>
          <p className="about-project-footnote"><CheckCircle2 size={14} /> Project descriptions reflect the features and technologies provided by me.</p>
        </div>
      </section>

      <section className="section-padding section-muted">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="MY TECHNICAL FOUNDATION"
              title="The tools I work with."
              description="A grouped overview of my programming languages, development frameworks, databases, tools, and data technologies."
            />
          </Reveal>
          <div className="about-skills-grid">
            {skillGroups.map(({ icon: Icon, title, items }, index) => (
              <Reveal key={title} delay={index * 0.035} className="about-skill-card">
                <div className="about-skill-heading"><Icon size={18} /><h3>{title}</h3></div>
                <div className="skill-pills">{items.map((item) => <span key={item}>{item}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="MINDSET & DIRECTION"
              title="Clarity, curiosity, and continuous growth."
              description="I approach development with analytical thinking, attention to detail, adaptability, and a commitment to learning."
            />
          </Reveal>
          <div className="about-principles-grid">
            {principles.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 0.07} className="about-principle-card">
                <div className="about-principle-icon"><Icon size={21} /></div>
                <span className="about-principle-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
          <div className="about-vision-panel">
            <div className="about-vision-icon"><Target size={22} /></div>
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />MY CAREER VISION</p>
              <h2>Keep learning. Keep building. Create meaningful technology.</h2>
              <p>
                My ambition is to grow into a software engineer who can design and develop reliable, modern, and intelligent software systems. I want to deepen my skills in full-stack engineering, backend architecture, artificial intelligence, machine learning, and data-driven development. I&apos;m also interested in exploring where software engineering connects with Data Science and Bioinformatics, and in contributing to challenging products alongside experienced engineering teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container about-final-cta">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />LET&apos;S BUILD SOMETHING MEANINGFUL</p>
            <h2>Have a problem to solve<br /><span className="gradient-text">or an idea to build?</span></h2>
            <p>
              I&apos;m open to software engineering opportunities, internships, collaborative projects, and opportunities to learn from experienced development teams. I&apos;d be glad to connect and explore what we can create together.
            </p>
            <div className="about-hero-actions">
              <Link href="/engineering" className="button button-primary">Explore my projects <ArrowUpRight size={17} /></Link>
              {siteConfig.resumeUrl ? (
                <a href={siteConfig.resumeUrl} className="button button-secondary" target="_blank" rel="noreferrer">Download resume <ArrowUpRight size={17} /></a>
              ) : null}
              <Link href="/contact" className="button button-secondary">Get in touch <ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <div className="about-final-mark" aria-hidden="true"><span>SHR</span><i>CODE · CREATE · GROW</i></div>
        </div>
      </section>
    </div>
  );
}
