"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Copy, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!siteConfig.email) {
      setStatus("Before publishing, add your email in data/site.ts. Your message has not been sent.");
      return;
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nReply email: ${email}\n\n${message}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with the message prepared. Please send it from there.");
  }

  async function copyEmail() {
    if (!siteConfig.email) {
      setStatus("Add your real email in data/site.ts first.");
      return;
    }
    await navigator.clipboard.writeText(siteConfig.email);
    setStatus("Email address copied.");
  }

  return (
    <div className="contact-layout">
      <div className="contact-side-card">
        <p className="eyebrow"><span className="eyebrow-line" />LET'S CONNECT</p>
        <h2>Have a project<br />in mind<span className="text-cyan">?</span></h2>
        <p>Tell me what you are building, what needs to improve, or what kind of collaboration you have in mind.</p>
        <button type="button" className="contact-email-button" onClick={copyEmail}>
          <Mail size={17} /> {siteConfig.email || "Add your email address"} <Copy size={15} />
        </button>
        <div className="contact-availability"><span className="availability-dot" /> Open to thoughtful conversations</div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-heading"><span>01</span><h3>Send a message</h3></div>
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Jane Smith" required />
        <label htmlFor="contact-email">Your email</label>
        <input id="contact-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="jane@company.com" required />
        <label htmlFor="contact-message">How can I help?</label>
        <textarea id="contact-message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="A little context about your project..." rows={5} required />
        <button className="button button-primary form-submit" type="submit">Prepare message <ArrowUpRight size={17} /></button>
        {status ? <p className="form-status" role="status"><CheckCircle2 size={15} />{status}</p> : null}
        <p className="form-disclaimer">This form opens your email application. It does not send or store messages on a server.</p>
      </form>
    </div>
  );
}
