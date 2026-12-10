
import SocialMediaGallery from "@/components/creative/SocialMediaGallery";
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Layers3,
  Package,
  PanelsTopLeft,
  Coffee,
} from "lucide-react";

import { ProjectVisual } from "@/components/project-visual";
import { creativeProjects } from "@/data/projects";

// ==========================================
// STATIC PARAMS & METADATA
// ==========================================

export function generateStaticParams() {
  return creativeProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = creativeProjects.find((item) => item.slug === slug);

  return {
    title: project
      ? `${project.title} | Creative Portfolio`
      : "Creative Project",
    description: project?.summary,
  };
}

// ==========================================
// SHARED STYLES
// ==========================================

const colors = {
  green: "#183F34",
  cream: "#F2EBDD",
  terracotta: "#C46B4A",
  charcoal: "#292622",
  muted: "#A9B5A9",
};

const cardStyle: CSSProperties = {
  overflow: "hidden",
  border: "1px solid #263241",
  borderRadius: 18,
  background: "#101722",
};

const stageStyle: CSSProperties = {
  minHeight: 290,
  padding: 22,
  display: "grid",
  placeItems: "center",
  overflow: "hidden",
};

const labelStyle: CSSProperties = {
  fontSize: 9,
  fontWeight: 700,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
};

// ==========================================
// REUSABLE GALLERY CARD
// ==========================================

function GalleryCard({
  number,
  title,
  description,
  icon,
  children,
}: {
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <article style={cardStyle}>
      {children}

      <div style={{ padding: "20px 22px 23px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <span
            style={{
              ...labelStyle,
              color: "#B49AFF",
            }}
          >
            {number} / BRAND APPLICATION
          </span>

          <span style={{ color: "#72D9F1" }}>
            {icon}
          </span>
        </div>

        <h3
          style={{
            fontSize: 19,
            fontWeight: 600,
            letterSpacing: "-0.04em",
            color: "#F2F4F8",
            marginBottom: 9,
          }}
        >
          {title}
        </h3>

        <p
          style={{
            fontSize: 13,
            lineHeight: 1.8,
            color: "#9EADC0",
          }}
        >
          {description}
        </p>
      </div>
    </article>
  );
}

// ==========================================
// MORIVA VISUAL COMPONENTS
// ==========================================

function LeafMark() {
  return (
    <svg
      width="32"
      height="36"
      viewBox="0 0 32 36"
      fill="none"
      aria-label="MORIVA botanical emblem"
    >
      <path
        d="M16 2C27 7 30 20 17 33C4 29 1 15 16 2Z"
        fill="#A9B68B"
      />
      <path
        d="M8 28L23 7"
        stroke="#183F34"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BrandIdentityVisual() {
  return (
    <div
      style={{
        ...stageStyle,
        background: "#14212C",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 390,
          minHeight: 245,
          padding: 25,
          background: colors.cream,
          color: colors.green,
          borderRadius: 12,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            ...labelStyle,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>MORIVA / 01</span>
          <span>BRAND IDENTITY</span>
        </div>

        <div>
          <LeafMark />

          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(35px, 7vw, 55px)",
              fontWeight: 700,
              letterSpacing: "0.015em",
              lineHeight: 1.1,
              marginTop: 8,
            }}
          >
            MORIVA
          </div>

          <p
            style={{
              ...labelStyle,
              marginTop: 8,
              letterSpacing: "0.27em",
            }}
          >
            SPECIALTY COFFEE
          </p>
        </div>

        <div
          style={{
            borderTop: "1px solid #C9BEA9",
            paddingTop: 13,
            display: "flex",
            justifyContent: "space-between",
            gap: 10,
            fontSize: 9,
            letterSpacing: "0.1em",
          }}
        >
          <span>EST. 2026</span>
          <span>ROOTED IN NATURE</span>
        </div>
      </div>
    </div>
  );
}

function PackagingVisual() {
  return (
    <div
      style={{
        ...stageStyle,
        background: colors.green,
      }}
    >
      <div style={{ width: "100%", maxWidth: 390 }}>
        <div
          style={{
            ...labelStyle,
            display: "flex",
            justifyContent: "space-between",
            color: colors.cream,
            marginBottom: 25,
          }}
        >
          <span>MORIVA</span>
          <span>ORIGIN SERIES</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            gap: 13,
          }}
        >
          <div
            style={{
              width: "48%",
              minHeight: 195,
              background: colors.cream,
              color: colors.green,
              borderRadius: "8px 8px 13px 13px",
              padding: 17,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform: "rotate(-4deg)",
              boxShadow: "0 10px 25px #0002",
            }}
          >
            <span style={{ ...labelStyle, fontSize: 8 }}>
              MORIVA / COFFEE
            </span>

            <div>
              <strong
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: 21,
                }}
              >
                MORIVA
              </strong>

              <p style={{ fontSize: 9, marginTop: 8 }}>
                SINGLE ORIGIN
              </p>
            </div>

            <span style={{ fontSize: 8 }}>
              WHOLE BEAN / 250G
            </span>
          </div>

          <div
            style={{
              width: "42%",
              minHeight: 165,
              background: colors.terracotta,
              color: "#FFF5E8",
              borderRadius: "8px 8px 13px 13px",
              padding: 15,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform: "rotate(3deg)",
              boxShadow: "0 10px 25px #0002",
            }}
          >
            <span style={{ ...labelStyle, fontSize: 8 }}>
              MORIVA
            </span>

            <div>
              <strong
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: 21,
                  fontStyle: "italic",
                }}
              >
                Slow
              </strong>

              <p style={{ fontSize: 9, marginTop: 5 }}>
                ROASTED COFFEE
              </p>
            </div>

            <span style={{ fontSize: 8 }}>
              FRESH / 250G
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StationeryVisual() {
  return (
    <div
      style={{
        ...stageStyle,
        background: "#DAD2C4",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 390,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 13,
          alignItems: "center",
        }}
      >
        <div
          style={{
            background: colors.cream,
            color: colors.green,
            aspectRatio: "1.25 / 1",
            padding: 17,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 12px 25px #0002",
            transform: "rotate(-5deg)",
          }}
        >
          <span style={{ ...labelStyle, fontSize: 7 }}>
            MORIVA / STUDIO
          </span>

          <div>
            <strong
              style={{
                fontFamily: "Georgia, serif",
                fontSize: 25,
              }}
            >
              MORIVA
            </strong>

            <p style={{ ...labelStyle, fontSize: 7 }}>
              SPECIALTY COFFEE
            </p>
          </div>

          <span style={{ fontSize: 8 }}>
            ROOTED IN NATURE
          </span>
        </div>

        <div
          style={{
            background: colors.green,
            color: colors.cream,
            minHeight: 180,
            padding: 18,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 12px 25px #0002",
            transform: "rotate(4deg)",
          }}
        >
          <span style={{ ...labelStyle, fontSize: 8 }}>
            BRAND NOTE
          </span>

          <div>
            <LeafMark />
            <p
              style={{
                fontFamily: "Georgia, serif",
                fontSize: 20,
                fontStyle: "italic",
                lineHeight: 1.3,
                marginTop: 12,
              }}
            >
              A Slower Kind of Coffee.
            </p>
          </div>

          <span style={{ fontSize: 8 }}>
            MORIVA / 2026
          </span>
        </div>
      </div>
    </div>
  );
}

function SocialVisual() {
  return (
    <div
      style={{
        ...stageStyle,
        background: "#14212C",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 390,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10,
        }}
      >
        <div
          style={{
            gridRow: "span 2",
            minHeight: 225,
            background: colors.cream,
            color: colors.green,
            padding: 17,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span style={{ ...labelStyle, fontSize: 8 }}>
            MORIVA / SOCIAL
          </span>

          <div>
            <LeafMark />
            <strong
              style={{
                display: "block",
                fontFamily: "Georgia, serif",
                fontSize: 27,
                lineHeight: 1.1,
                marginTop: 12,
              }}
            >
              A Slower
              <br />
              Kind of
              <br />
              Coffee.
            </strong>
          </div>

          <span style={{ ...labelStyle, fontSize: 7 }}>
            SPECIALTY COFFEE
          </span>
        </div>

        <div
          style={{
            minHeight: 105,
            background: colors.terracotta,
            color: "#FFF5E8",
            padding: 16,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span style={{ ...labelStyle, fontSize: 8 }}>
            MORIVA
          </span>

          <strong style={{ fontSize: 21 }}>
            SLOW
            <br />
            DOWN.
          </strong>
        </div>

        <div
          style={{
            minHeight: 105,
            background: colors.green,
            color: colors.cream,
            padding: 16,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span style={{ ...labelStyle, fontSize: 8 }}>
            ORIGIN SERIES
          </span>

          <strong
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 22,
            }}
          >
            01
          </strong>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MORIVA GALLERY
// ==========================================

function MorivaGallery() {
  return (
    <section
      className="section-padding"
      aria-labelledby="moriva-gallery-heading"
    >
      <div className="container">
        <div style={{ marginBottom: 35 }}>
          <p
            className="eyebrow"
            style={{ color: "#B49AFF" }}
          >
            <span className="eyebrow-line violet-line" />
            THE BRAND PRESENTATION
          </p>

          <h2
            id="moriva-gallery-heading"
            style={{
              fontSize: "clamp(27px, 4vw, 42px)",
              fontWeight: 650,
              letterSpacing: "-0.055em",
              marginTop: 15,
            }}
          >
            A visual identity,
            <br />
            <span style={{ color: "#B49AFF" }}>
              brought to life.
            </span>
          </h2>

          <p
            style={{
              color: "#9EADC0",
              fontSize: 14,
              lineHeight: 1.8,
              maxWidth: 570,
              marginTop: 14,
            }}
          >
            Explore the MORIVA visual identity through its logo,
            packaging concepts, stationery and digital brand
            applications.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: 20,
          }}
        >
          <GalleryCard
            number="01"
            title="Brand Identity"
            description="The primary wordmark, botanical emblem and visual foundation of MORIVA."
            icon={<Layers3 size={17} />}
          >
            <BrandIdentityVisual />
          </GalleryCard>

          <GalleryCard
            number="02"
            title="Coffee Packaging"
            description="Specialty coffee packaging concepts for single-origin and roasted coffee products."
            icon={<Package size={17} />}
          >
            <PackagingVisual />
          </GalleryCard>

          <GalleryCard
            number="03"
            title="Stationery Design"
            description="A coordinated stationery direction that carries the brand identity into printed communication."
            icon={<PanelsTopLeft size={17} />}
          >
            <StationeryVisual />
          </GalleryCard>

          <GalleryCard
            number="04"
            title="Social Media Identity"
            description="A consistent visual direction for digital communication and social media branding."
            icon={<PanelsTopLeft size={17} />}
          >
            <SocialVisual />
          </GalleryCard>
        </div>

        <div
          style={{
            marginTop: 22,
            padding: "15px 18px",
            border: "1px solid #273646",
            borderRadius: 12,
            display: "flex",
            alignItems: "flex-start",
            gap: 12,
            background: "#101722",
          }}
        >
          <Coffee
            size={18}
            color="#B49AFF"
            style={{ flexShrink: 0, marginTop: 2 }}
          />

          <p
            style={{
              color: "#9EADC0",
              fontSize: 12,
              lineHeight: 1.8,
            }}
          >
            These are concept presentation mockups created for
            the MORIVA self-initiated brand identity project.
            They illustrate the proposed visual direction and
            are not photographs of commercially produced items.
          </p>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// SHIKORY - NATURAL HONEY GALLERY
// ==========================================

 
function ShikoryGallery() {
  return (
    <section
      className="section-padding"
      aria-labelledby="shikory-gallery-heading"
    >
      <div className="container">

        {/* GALLERY INTRODUCTION */}
        <div style={{ marginBottom: 35 }}>
          <p
            className="eyebrow"
            style={{ color: "#FDC407" }}
          >
            <span
              className="eyebrow-line"
              style={{ background: "#FDC407" }}
            />
            SHIKORY / PACKAGING DETAILS
          </p>

          <h2
            id="shikory-gallery-heading"
            style={{
              fontSize: "clamp(27px, 4vw, 42px)",
              fontWeight: 650,
              letterSpacing: "-0.055em",
              marginTop: 15,
            }}
          >
            Thoughtful details.
            <br />
            <span style={{ color: "#FDC407" }}>
              A natural identity.
            </span>
          </h2>

          <p
            style={{
              color: "#9EADC0",
              fontSize: 14,
              lineHeight: 1.8,
              maxWidth: 620,
              marginTop: 14,
            }}
          >
            A closer look at the SHIKORY honey packaging
            label system, brand elements and the colour
            palette that brings the identity together.
          </p>
        </div>

        {/* ARTWORK 02 - HONEY LABEL SYSTEM */}
        <div
          style={{
            maxWidth: 1050,
            margin: "0 auto",
          }}
        >
          <article
            style={{
              ...cardStyle,
              border: "1px solid #018F3444",
              borderRadius: 16,
            }}
          >
            <a
              href="/projects/shikory-honey-packaging/02-label-system.png"
              target="_blank"
              rel="noreferrer"
              aria-label="Open SHIKORY honey label system artwork"
              style={{
                display: "block",
                background: "#F2EBDD",
                padding: 12,
              }}
            >
              <Image
                src="/projects/shikory-honey-packaging/02-label-system.png"
                alt="SHIKORY natural honey packaging label system"
                width={1648}
                height={930}
                sizes="(max-width: 1100px) 100vw, 1050px"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  objectFit: "contain",
                }}
              />
            </a>

            <div style={{ padding: "22px 24px 25px" }}>
              <div
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  color: "#FDC407",
                  marginBottom: 12,
                }}
              >
                02 / LABEL SYSTEM
              </div>

              <h3
                style={{
                  fontSize: 21,
                  fontWeight: 600,
                  letterSpacing: "-0.04em",
                  color: "#F2F4F8",
                  marginBottom: 10,
                }}
              >
                Honey Label System
              </h3>

              <p
                style={{
                  fontSize: 13,
                  lineHeight: 1.8,
                  color: "#9EADC0",
                  maxWidth: 720,
                }}
              >
                A detailed packaging label presentation
                showcasing the front and back label designs,
                typography, colour palette and brand elements.
                The system maintains a consistent visual identity
                across the SHIKORY natural honey packaging.
              </p>

              <p
                style={{
                  fontSize: 11,
                  color: "#018F34",
                  marginTop: 15,
                  fontWeight: 600,
                }}
              >
                Click image to view full size ↗
              </p>
            </div>
          </article>
        </div>

        {/* BRAND COLOUR SYSTEM */}
        <div
          style={{
            marginTop: 24,
            padding: "24px",
            border: "1px solid #263A32",
            borderRadius: 15,
            background: "#101722",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
              marginBottom: 20,
            }}
          >
            <p
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.16em",
                color: "#FDC407",
              }}
            >
              SHIKORY / BRAND COLOUR SYSTEM
            </p>

            <span
              style={{
                fontSize: 10,
                color: "#9EADC0",
              }}
            >
              PRIMARY BRAND PALETTE
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(140px, 1fr))",
              gap: 16,
            }}
          >
            {[
              {
                name: "Natural Green",
                hex: "#018F34",
              },
              {
                name: "Honey Yellow",
                hex: "#FDC407",
              },
              {
                name: "Charcoal",
                hex: "#30292D",
              },
            ].map((color) => (
              <div key={color.hex}>
                <div
                  style={{
                    height: 65,
                    borderRadius: 10,
                    background: color.hex,
                    border: "1px solid #ffffff22",
                    marginBottom: 11,
                  }}
                />

                <p
                  style={{
                    fontSize: 12,
                    color: "#F2F4F8",
                    fontWeight: 600,
                  }}
                >
                  {color.name}
                </p>

                <p
                  style={{
                    fontSize: 11,
                    color: "#9EADC0",
                    marginTop: 4,
                  }}
                >
                  {color.hex}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PROJECT NOTE */}
        <div
          style={{
            marginTop: 22,
            padding: "17px 19px",
            border: "1px solid #263A32",
            borderRadius: 12,
            background: "#101722",
            display: "flex",
            alignItems: "flex-start",
            gap: 13,
          }}
        >
          <Package
            size={19}
            color="#FDC407"
            style={{
              flexShrink: 0,
              marginTop: 2,
            }}
          />

          <p
            style={{
              color: "#9EADC0",
              fontSize: 12,
              lineHeight: 1.8,
            }}
          >
            This presentation highlights the SHIKORY
            natural honey packaging design, including
            its label system, typography, brand colours
            and visual identity.
          </p>
        </div>

      </div>
    </section>
  );
}


// ==========================================
// MAIN CREATIVE CASE STUDY PAGE
// ==========================================

export default async function CreativeCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = creativeProjects.find(
    (item) => item.slug === slug
  );

  if (!project) notFound();

  const isMoriva =
    project.slug === "brand-identity-project";

  const isSocialMedia =
    project.slug === "social-media-design-system";

  const isShikory =
    project.slug === "shikory-honey-packaging-design";

  return (
    <div
  className={`case-study-page creative-case-study ${
    isMoriva ? "moriva-case-study" : ""
  }`}
>

      {/* PROJECT HERO */}

      <section className="case-study-hero">
        <div className="container">

          <Link href="/creative" className="back-link">
            <ArrowLeft size={16} />
            Back to creative work
          </Link>

           
<p
  className="eyebrow"
  style={isShikory ? { color: "#018F34" } : undefined}
>
  <span
    className={`eyebrow-line ${isShikory ? "" : "violet-line"}`}
    style={
      isShikory
        ? { backgroundColor: "#018F34" }
        : undefined
    }
  />
  CREATIVE / CASE STUDY {project.number}
</p>

<h1
  style={
    isShikory
      ? { color: "#183F34" }
      : undefined
  }
>
  {project.title}
</h1>

<p
  className="case-study-summary"
  style={
    isShikory
      ? { color: "#53665B" }
      : undefined
  }
>
  {project.summary}
</p>


          <div className="case-study-meta">
            <span>
              <small>ROLE</small>
              {project.role}
            </span>

            <span>
              <small>YEAR</small>
              {project.year}
            </span>

            <span>
              <small>TYPE</small>
              {project.category}
            </span>
          </div>

          <div className="case-study-visual">
            <ProjectVisual project={project} />
          </div>

        </div>
      </section>

      {/* MORIVA PRESENTATION GALLERY */}

      {isMoriva && <MorivaGallery />}

      {/* SOCIAL MEDIA GALLERY */}

      {isSocialMedia && <SocialMediaGallery />}

      {/* SHIKORY PACKAGING GALLERY */}

      {isShikory && <ShikoryGallery />}

      {/* PROJECT DETAILS */}

      <section className="section-padding">
        <div className="container case-study-grid">

           
<aside className="case-study-sidebar">
  <span
    className="eyebrow"
    style={isShikory ? { color: "#536B59" } : undefined}
  >
    TOOLS & SOFTWARE
  </span>

  <div className="tag-list">
    {(project.tools ?? []).map((tool) => (
      <span
        className="tag"
        key={tool}
        style={
          isShikory
            ? {
                color: "#315D3D",
                backgroundColor: "#EDF4EA",
                border: "1px solid #D8E5D5",
              }
            : undefined
        }
      >
        {tool}
      </span>
    ))}
  </div>

  {(isMoriva || isShikory) && (
    <div style={{ marginTop: 35 }}>
      <span
        className="eyebrow"
        style={isShikory ? { color: "#536B59" } : undefined}
      >
        PROJECT STATUS
      </span>

      <p
        style={{
          fontSize: 13,
          color: isShikory ? "#52665A" : "#A9B5C5",
          lineHeight: 1.8,
          marginTop: 10,
        }}
      >
        Self-initiated
        <br />
        {isShikory
          ? "Natural honey packaging concept"
          : "Brand identity concept"}
      </p>
    </div>
  )}
</aside>


           
<div className="case-study-body">

  {project.placeholder ? (
    <div className="starter-warning">
      <strong>Starter content:</strong> Replace this
      case study with your real design brief, artwork,
      and process in{" "}
      <code>data/projects.ts</code> before publishing.
    </div>
  ) : null}

  {/* 01 PROJECT OVERVIEW */}
  <section
    style={
      isShikory
        ? {
            marginBottom: 34,
            paddingBottom: 28,
            borderBottom: "1px solid #E2E9E1",
          }
        : undefined
    }
  >
    <span
      className="case-section-number"
      style={isShikory ? { color: "#39834A" } : undefined}
    >
      01 / THE BRIEF
    </span>

    <h2
      style={isShikory ? { color: "#183F34" } : undefined}
    >
      Project overview
    </h2>

    <p
      style={
        isShikory
          ? {
              color: "#53645A",
              fontSize: 15,
              lineHeight: 1.9,
              maxWidth: 780,
            }
          : undefined
      }
    >
      {project.overview}
    </p>
  </section>

  {/* 02 THE CHALLENGE */}
  <section
    style={
      isShikory
        ? {
            marginBottom: 34,
            paddingBottom: 28,
            borderBottom: "1px solid #E2E9E1",
          }
        : undefined
    }
  >
    <span
      className="case-section-number"
      style={isShikory ? { color: "#39834A" } : undefined}
    >
      02 / THE CHALLENGE
    </span>

    <h2
      style={isShikory ? { color: "#183F34" } : undefined}
    >
      The challenge
    </h2>

    <p
      style={
        isShikory
          ? {
              color: "#53645A",
              fontSize: 15,
              lineHeight: 1.9,
              maxWidth: 780,
            }
          : undefined
      }
    >
      {project.challenge}
    </p>
  </section>

  {/* 03 CREATIVE APPROACH */}
  <section
    style={
      isShikory
        ? {
            marginBottom: 34,
            paddingBottom: 28,
            borderBottom: "1px solid #E2E9E1",
          }
        : undefined
    }
  >
    <span
      className="case-section-number"
      style={isShikory ? { color: "#39834A" } : undefined}
    >
      {isShikory
        ? "03 / THE PACKAGING SYSTEM"
        : "03 / THE CREATIVE DIRECTION"}
    </span>

    <h2
      style={isShikory ? { color: "#183F34" } : undefined}
    >
      {isShikory
        ? "Packaging design approach"
        : "Creative approach"}
    </h2>

    <p
      style={
        isShikory
          ? {
              color: "#53645A",
              fontSize: 15,
              lineHeight: 1.9,
              maxWidth: 780,
            }
          : undefined
      }
    >
      {project.approach}
    </p>

    <ul
      style={
        isShikory
          ? {
              listStyle: "none",
              padding: 0,
              margin: "22px 0 0",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 12,
            }
          : undefined
      }
    >
      {(project.highlights ?? []).map((item) => (
        <li
          key={item}
          style={
            isShikory
              ? {
                  padding: "14px 16px",
                  background: "#F1F6EF",
                  border: "1px solid #DCE8D9",
                  borderRadius: 10,
                  color: "#365440",
                  fontSize: 13,
                  lineHeight: 1.7,
                  fontWeight: 500,
                }
              : undefined
          }
        >
          {item}
        </li>
      ))}
    </ul>
  </section>

  {/* 04 FINAL OUTCOME */}
  <section
    style={
      isShikory
        ? {
            marginBottom: 30,
          }
        : undefined
    }
  >
    <span
      className="case-section-number"
      style={isShikory ? { color: "#39834A" } : undefined}
    >
      {isShikory
        ? "04 / THE FINAL PRESENTATION"
        : "04 / THE RESULT"}
    </span>

    <h2
      style={isShikory ? { color: "#183F34" } : undefined}
    >
      {isShikory
        ? "Final outcome"
        : "Outcome & learnings"}
    </h2>

    <p
      style={
        isShikory
          ? {
              color: "#53645A",
              fontSize: 15,
              lineHeight: 1.9,
              maxWidth: 780,
            }
          : undefined
      }
    >
      {project.outcome}
    </p>
  </section>

  <Link
    href="/contact"
    className="button button-violet"
    style={
      isShikory
        ? {
            background: "#183F34",
            borderColor: "#183F34",
            color: "#FFFFFF",
          }
        : undefined
    }
  >
    Discuss a design project
    <ArrowUpRight size={17} />
  </Link>

</div>

        </div>
      </section>

    </div>
  );
}
