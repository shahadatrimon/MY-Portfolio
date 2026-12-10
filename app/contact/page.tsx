import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about software development, design, and collaboration opportunities.",
};

export default function ContactPage() {
  return (
    <div className="inner-page">
      <section className="contact-page-intro">
        <div className="container">
          <Reveal>
            <p className="eyebrow"><span className="eyebrow-line" />CONTACT / COLLABORATE</p>
            <h1>Let&apos;s start<br /><span className="gradient-text">a conversation.</span></h1>
            <p className="inner-hero-description">Have a development project, a design requirement, or an opportunity worth discussing? Send a message.</p>
          </Reveal>
        </div>
      </section>
      <section className="section-padding contact-section">
        <div className="container"><Reveal><ContactForm /></Reveal></div>
      </section>
    </div>
  );
}
