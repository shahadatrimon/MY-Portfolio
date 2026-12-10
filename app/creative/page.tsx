import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Palette } from "lucide-react";
import { ProjectGrid } from "@/components/project-grid";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { creativeProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Creative & Design",
  description: "Graphic design, branding, posters, and visual communication projects.",
};

export default function CreativePage() {
  return (
    <div className="inner-page">
      <section className="inner-hero creative-hero">
        <div className="container inner-hero-content">
          <Reveal>
            <p className="eyebrow"><span className="eyebrow-line violet-line" />02 / CREATIVE DIVISION</p>
            <div className="inner-hero-icon violet-icon"><Palette size={24} /></div>
            <h1>Ideas made<br /><span className="gradient-text violet-text">visible.</span></h1>
            <p className="inner-hero-description">A separate space for graphic design, brand identity, posters, and digital creative work. Explore the thinking, visual systems, and final artwork behind each project.</p>
            <div className="inner-hero-links"><Link href="/contact" className="button button-violet">Start a design brief <ArrowUpRight size={17} /></Link><span>IDENTITY · COMPOSITION · STORY</span></div>
          </Reveal>
          <div className="inner-hero-aside violet-aside"><span>CREATIVE</span><strong>02</strong><i>DESIGN WITH PURPOSE</i></div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container">
          <Reveal><SectionHeading eyebrow="CREATIVE PROJECTS" title="Visual work, thoughtfully made." description="Filter by design category. Open a project to explore the creative brief and visual approach." /></Reveal>
          <ProjectGrid projects={creativeProjects} kind="creative" />
        </div>
      </section>
    </div>
  );
}
