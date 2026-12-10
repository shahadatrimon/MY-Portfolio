"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Code2, Layers3, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ProfilePhoto } from "@/components/profile-photo";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-section">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <motion.div
            className="hero-kicker"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="availability-dot" /> SOFTWARE ENGINEERING × VISUAL DESIGN
          </motion.div>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
          >
            Building with <span className="gradient-text">logic.</span><br />
            Designing with <span className="gradient-text violet-text">purpose.</span>
          </motion.h1>
          <motion.p
            className="hero-description"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
          >
            I&apos;m {siteConfig.name}, a Computer Science & Engineering student building websites and web applications, writing code, and creating visual designs.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
          >
            <Link href="/engineering" className="button button-primary">Explore engineering <ArrowUpRight size={17} /></Link>
            <Link href="/creative" className="button button-secondary">Explore creative work <ArrowUpRight size={17} /></Link>
          </motion.div>
          <motion.div
            className="hero-bottom-note"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={reduceMotion ? undefined : { opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <span>SCROLL TO EXPLORE</span><ArrowDown size={14} />
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-glow" />
          <div className="hero-profile-card" aria-label={`${siteConfig.name} profile photo`}>
            <ProfilePhoto
              className="hero-profile-image"
              sizes="(max-width: 700px) 135px, 155px"
              priority
            />
            <div className="hero-profile-caption">
              <span>THE DEVELOPER</span>
              <strong>{siteConfig.name}</strong>
            </div>
          </div>
          <div className="code-card">
            <div className="code-card-top"><div className="window-dots"><i /><i /><i /></div><span>creative-developer.tsx</span><span className="code-card-status">LIVE</span></div>
            <div className="code-card-body">
              <div className="code-line"><span>01</span><em>const</em> creator = <strong>{"{"}</strong></div>
              <div className="code-line indent"><span>02</span>mindset: <b>&quot;curious&quot;</b>,</div>
              <div className="code-line indent"><span>03</span>focus: <b>&quot;building&quot;</b>,</div>
              <div className="code-line indent"><span>04</span>skills: <strong>[</strong></div>
              <div className="code-line indent deeper"><span>05</span><b>&quot;engineering&quot;</b>,</div>
              <div className="code-line indent deeper"><span>06</span><b>&quot;development&quot;</b>,</div>
              <div className="code-line indent deeper"><span>07</span><b>&quot;design&quot;</b></div>
              <div className="code-line indent"><span>08</span><strong>]</strong></div>
              <div className="code-line"><span>09</span><strong>{"}"}</strong>;</div>
              <div className="code-line code-comment"><span>10</span>// always learning, always building.</div>
            </div>
            <div className="code-card-bottom"><span><i className="availability-dot" /> READY TO BUILD</span><span>v1.0.0</span></div>
          </div>
          <div className="floating-chip chip-engineering"><Code2 size={15} /> Engineering</div>
          <div className="floating-chip chip-creative"><Sparkles size={15} /> Creative</div>
          <div className="visual-caption"><Layers3 size={14} /> TWO DISCIPLINES. ONE CREATIVE MIND.</div>
        </motion.div>
      </div>
      <div className="container hero-index"><span>01 — PORTFOLIO</span><span>BASED IN {siteConfig.location.toUpperCase()}</span><span>SCROLL / 2026</span></div>
    </section>
  );
}
