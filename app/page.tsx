
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  Braces,
  Code2,
  Database,
  Layers3,
  MapPin,
  Palette,
  Workflow,
} from "lucide-react";

import { ProfilePhoto } from "@/components/profile-photo";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/data/site";
import {
  engineeringProjects,
  type PortfolioProject,
} from "@/data/projects";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} — Software Engineering & Creative Portfolio`,
  },
  description: siteConfig.description,
};

const featuredProjects = engineeringProjects.slice(0, 3);

const skillGroups = [
  {
    title: "Programming & Frontend",
    icon: Braces,
    items: [
      "C",
      "C++",
      "Java",
      "JavaScript",
      "PHP",
      "Python",
      "R",
      "HTML5",
      "CSS3",
      "React.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend & Databases",
    icon: Database,
    items: [
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "Firebase",
      "Cloud Firestore",
    ],
  },
  {
    title: "AI & Data Technologies",
    icon: BrainCircuit,
    items: ["XGBoost", "Pandas", "NumPy", "Scikit-learn"],
  },
  {
    title: "Development & Design Tools",
    icon: Workflow,
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "PyCharm",
      "IntelliJ IDEA",
      "XAMPP",
      "Google Colab",
      "UI Development",
      "Graphic Design",
    ],
  },
];


function FeaturedProjectCard({
  project,
  featured = false,
}: {
  project: PortfolioProject;
  featured?: boolean;
}) {
  const visibleTools = featured
    ? project.tools
    : project.tools.slice(0, 5);

  return (
    <article
      className={`home-project-card ${
        featured ? "is-featured" : "is-compact"
      }`}
    >
      <Link
        href="/engineering#projects"
        aria-label={`Explore ${project.title}`}
        className="home-project-link"
      >
        <div className="home-project-artwork">
          <ProjectVisual
  project={project}
  compact={!featured}
/>
<ProjectVisual
  project={project}
  compact={!featured}
/>

          <span className="home-project-badge">
            {featured
              ? "FEATURED PROJECT"
              : `PROJECT ${project.number}`}
          </span>

          <span
            className="home-project-artwork-arrow"
            aria-hidden="true"
          >
            <ArrowUpRight size={19} />
          </span>
        </div>

        <div className="home-project-copy">
          <div className="home-project-main">
            <div className="home-project-description-block">
              <div className="home-project-meta">
                <span>
                  {project.number} / {project.category}
                </span>

                <span className="home-project-role">
                  {project.role}
                </span>
              </div>

              <h3 className="home-project-title">
                {project.title}
              </h3>

              <p className="home-project-summary">
                {project.summary}
              </p>
            </div>

            {featured && (
              <div className="home-project-highlights">
                <p className="home-project-highlights-title">
                  PROJECT HIGHLIGHTS
                </p>

                <ul>
                  {project.highlights.slice(0, 4).map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="home-project-footer">
            <div
              className="home-project-tools"
              aria-label="Technologies used"
            >
              {visibleTools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>

            <div className="home-project-footer-row">
              <span>PROJECT {project.number}</span>

              <span className="home-project-explore">
                Explore project
                <ArrowUpRight size={16} />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}


export default function HomePage() {
  return (
    <main className="home-page home-bento-page">

      {/* MAIN BENTO GRID */}

      <section className="home-bento-hero">
        <div className="container">
          <div className="home-bento-grid">

            {/* INTRODUCTION CARD */}

            <Reveal className="bento-card bento-intro-card">
              <div className="bento-intro-top">
                <span className="bento-kicker">
                  <i />
                  SOFTWARE ENGINEERING × VISUAL DESIGN
                </span>
                <span className="bento-index">01 / PORTFOLIO</span>
              </div>

              <div className="bento-intro-main">
                <h1>
                  Building with <span>logic.</span>
                  <br />
                  Designing with{" "}
                  <span className="bento-purpose">purpose.</span>
                </h1>

                <p>
                  I&apos;m {siteConfig.name}, a Computer Science &amp;
                  Engineering student building websites and web applications,
                  writing code, and creating visual designs.
                </p>

                <div className="bento-intro-actions">
                  <Link
                    href="/engineering"
                    className="bento-button bento-button-primary"
                  >
                    Explore engineering <ArrowUpRight size={17} />
                  </Link>

                  <Link
                    href="/creative"
                    className="bento-button bento-button-secondary"
                  >
                    Explore creative work <ArrowUpRight size={17} />
                  </Link>
                </div>
              </div>

              <div className="bento-intro-footer">
                <span>
                  <MapPin size={14} />
                  {siteConfig.location}
                </span>
                <span>SCROLL TO EXPLORE ↓</span>
              </div>
            </Reveal>

            {/* PROFILE CARD */}

            <Reveal
              className="bento-card bento-profile-card"
              delay={0.08}
            >
              <div className="bento-profile-top">
                <span>PROFILE / 01</span>
                <span className="bento-profile-mark">
                  <Layers3 size={17} />
                </span>
              </div>

              <div className="bento-profile-photo">
                <ProfilePhoto
                  className="bento-profile-image"
                  sizes="(max-width: 700px) 85vw, 360px"
                  priority
                />
              </div>

              <div className="bento-profile-caption">
                <div>
                  <span>THE DEVELOPER</span>
                  <h2>{siteConfig.name}</h2>
                </div>
                <span className="bento-profile-arrow">
                  <ArrowUpRight size={20} />
                </span>
              </div>

              <p>Computer Science &amp; Engineering Student</p>
            </Reveal>

            {/* ENGINEERING CARD */}

            <Reveal className="bento-card bento-discipline-card bento-engineering-card">
              <div className="bento-tile-top">
                <span>02 / ENGINEERING</span>
                <Code2 size={20} />
              </div>

              <div className="bento-tile-icon">
                <Code2 size={23} />
              </div>

              <h2>Software engineering.</h2>

              <p>
                Full-stack websites, intelligent applications, databases
                and API integrations that solve practical problems.
              </p>

              <Link href="/engineering" className="bento-tile-link">
                Explore engineering <ArrowUpRight size={16} />
              </Link>
            </Reveal>

            {/* CREATIVE CARD */}

            <Reveal
              className="bento-card bento-discipline-card bento-creative-card"
              delay={0.08}
            >
              <div className="bento-tile-top">
                <span>03 / CREATIVE</span>
                <Palette size={20} />
              </div>

              <div className="bento-tile-icon">
                <Palette size={23} />
              </div>

              <h2>Creative design.</h2>

              <p>
                Visual communication, responsive interfaces, graphic design
                and considered digital experiences.
              </p>

              <Link href="/creative" className="bento-tile-link">
                Explore creative work <ArrowUpRight size={16} />
              </Link>
            </Reveal>

            {/* CONTACT CARD */}

            <Reveal
              className="bento-card bento-contact-card"
              delay={0.16}
            >
              <span className="bento-contact-number">04 / CONTACT</span>

              <div className="bento-contact-icon">
                <ArrowUpRight size={24} />
              </div>

              <h2>Have an idea?</h2>

              <p>
                Let&apos;s connect and build something meaningful together.
              </p>

              <Link href="/contact" className="bento-contact-link">
                Let&apos;s talk <ArrowUpRight size={16} />
              </Link>
            </Reveal>

          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}

      <section className="bento-content-section bento-project-section">
        <div className="container">

          <Reveal className="bento-section-heading">
            <div>
              <p className="bento-section-eyebrow">
                SELECTED ENGINEERING WORK / 02
              </p>

              <h2>Ideas turned into working software.</h2>

              <p>
                Three independently developed projects across intelligent
                route planning, organization management and healthcare.
              </p>
            </div>

            <Link
              href="/engineering"
              className="bento-section-link"
            >
              All engineering projects <ArrowUpRight size={17} />
            </Link>
          </Reveal>

           
{/* PREMIUM BENTO PROJECT GRID */}

 
<div className="home-project-grid">
  {featuredProjects.map((project, index) => (
    <Reveal
      key={project.slug}
      className={`home-project-item ${
        index === 0
          ? "home-project-item-featured"
          : "home-project-item-compact"
      }`}
      delay={index * 0.08}
    >
      <FeaturedProjectCard
        project={project}
        featured={index === 0}
      />
    </Reveal>
  ))}
</div>



        </div>
      </section>

      {/* SKILLS AND ABOUT */}

      <section className="bento-content-section bento-details-section">
        <div className="container bento-details-grid">

          {/* SKILLS CARD */}

          <Reveal className="bento-card bento-skills-card">
            <div className="bento-skills-intro">
              <p>TECHNICAL TOOLKIT / 03</p>
              <h2>Tools behind the work.</h2>
              <span>
                Technologies and tools used across my development
                and creative projects.
              </span>
            </div>

            <div className="bento-skills-groups">
              {skillGroups.map(
                ({ title, icon: Icon, items }, index) => (
                  <div className="bento-skill-group" key={title}>
                    <div className="bento-skill-heading">
                      <span>0{index + 1}</span>
                      <h3>{title}</h3>
                      <Icon size={18} />
                    </div>

                    <div className="bento-skill-pills">
                      {items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>

            <Link href="/about" className="bento-skills-link">
              More about my skills <ArrowUpRight size={16} />
            </Link>
          </Reveal>

          {/* ABOUT CARD */}

          <Reveal
            className="bento-card bento-about-card"
            delay={0.1}
          >
            <p className="bento-section-eyebrow">
              A LITTLE ABOUT ME / 04
            </p>

            <div className="bento-about-symbol">
              <Layers3 size={27} />
            </div>

            <h2>
              Curious by nature.
              <br />
              A builder by choice.
            </h2>

            <p className="bento-about-description">
              I&apos;m {siteConfig.name}, a Computer Science &amp;
              Engineering student interested in full-stack development,
              AI-powered applications and creative problem-solving.
              I enjoy turning ideas into useful digital experiences
              through code and design.
            </p>

            <div className="bento-about-location">
              <MapPin size={16} />
              {siteConfig.location}
            </div>

            <Link href="/about" className="bento-tile-link">
              Get to know me <ArrowUpRight size={16} />
            </Link>
          </Reveal>

        </div>
      </section>

      {/* FINAL CONTACT STRIP */}

      <section className="bento-bottom-section">
        <div className="container">
          <div className="bento-bottom-card">
            <div>
              <span>LET&apos;S COLLABORATE</span>
              <h2>
                Let&apos;s build something
                <br />
                <strong>meaningful.</strong>
              </h2>
            </div>

            <Link href="/contact" className="bento-bottom-button">
              Get in touch <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
