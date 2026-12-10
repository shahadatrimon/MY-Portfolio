
import {
  Code2,
  Layers3,
  LayoutDashboard,
  PanelsTopLeft,
  Sparkles,
  Package,
} from "lucide-react";

import type { PortfolioProject } from "@/data/projects";

export function ProjectVisual({
  project,
  compact = false,
}: {
  project: PortfolioProject;
  compact?: boolean;
}) {
  const visualClass = `project-visual visual-${project.visual} accent-${project.accent}`;

// ==========================================
// COMPACT ORGANIZATION MANAGEMENT PREVIEW
// ==========================================

if (compact && project.slug === "organization-management") {
  return (
    <div className={visualClass} aria-label="Organization dashboard preview">
      <div className="w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#0b111c]">

        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <div>
            <p className="text-[8px] font-bold tracking-[.2em] text-violet-300">
              ORGANIZATION MANAGEMENT
            </p>
            <h3 className="mt-1 text-xs font-bold text-white">
              Administration Dashboard
            </h3>
          </div>
          <span className="rounded-md bg-violet-400/10 px-3 py-2 text-[8px] text-violet-300">
            FIREBASE
          </span>
        </div>

        <div className="grid grid-cols-[1.15fr_.85fr] gap-2 p-3">

          <div className="min-w-0">
            <p className="mb-2 text-[8px] font-bold text-white">
              MANAGEMENT OVERVIEW
            </p>

            <div className="grid grid-cols-3 gap-1.5">
              {[
                ["MEMBERS", "Member records"],
                ["PAYMENTS", "Payment records"],
                ["DONORS", "Donor records"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="min-w-0 rounded-md border border-white/10 bg-[#172437] p-2"
                >
                  <p className="truncate text-[7px] font-bold text-violet-300">
                    {label}
                  </p>
                  <p className="mt-2 text-[8px] font-semibold leading-tight text-white">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div className="rounded-md bg-violet-400/10 p-2">
                <p className="text-[7px] text-violet-300">DOCUMENTS</p>
                <p className="mt-1 text-[8px] text-white">Member ID Cards</p>
              </div>
              <div className="rounded-md bg-violet-400/10 p-2">
                <p className="text-[7px] text-violet-300">DOCUMENTS</p>
                <p className="mt-1 text-[8px] text-white">Payment Receipts</p>
              </div>
            </div>
          </div>

          <div className="min-w-0 rounded-lg border border-white/10 p-2">
            <div className="mb-1.5 flex items-center justify-between gap-1">
              <span className="text-[8px] font-bold text-white">
                RECORD MANAGEMENT
              </span>
              <span className="text-[7px] text-violet-300">03</span>
            </div>

            {[
              "Member information",
              "Payment tracking",
              "Donor information",
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-center justify-between gap-1 border-t border-white/5 py-2"
              >
                <span className="text-[8px] text-slate-300">
                  {item}
                </span>
                <span className="text-[7px] text-violet-300">
                  0{index + 1}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPACT EDOC HEALTHCARE PREVIEW
// ==========================================

if (compact && project.slug === "edoc-doctor-appointment-management") {
  return (
    <div className={visualClass} aria-label="eDoc healthcare preview">
      <div className="w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#0b1420]">

        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <div>
            <p className="text-[8px] font-bold tracking-[.2em] text-emerald-300">
              eDoc / HEALTHCARE
            </p>
            <h3 className="mt-1 text-xs font-bold text-white">
              Appointment Management
            </h3>
          </div>
          <span className="rounded-full border border-emerald-300/30 px-3 py-2 text-[8px] text-emerald-300">
            SYSTEM PREVIEW
          </span>
        </div>

        <div className="grid grid-cols-[1.2fr_.8fr] gap-2 p-3">

          <div className="min-w-0 rounded-lg border border-white/10 bg-[#111e2c] p-2">

            <div className="flex items-center justify-between gap-1">
              <span className="text-[8px] font-bold text-white">
                APPOINTMENT SCHEDULE
              </span>
              <span className="text-[7px] text-emerald-300">
                CALENDAR
              </span>
            </div>

            <div className="mt-2 grid grid-cols-7 gap-1">
              {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                <div
                  key={`${day}-${i}`}
                  className="text-center text-[7px] text-slate-500"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="mt-1 grid grid-cols-7 gap-1">
              {Array.from({ length: 14 }, (_, i) => i + 1).map((day) => (
                <div
                  key={day}
                  className={`flex h-4 items-center justify-center rounded-sm text-[7px] ${
                    day === 10
                      ? "bg-emerald-400 font-bold text-[#07111b]"
                      : "bg-white/[.05] text-slate-400"
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="mt-2 border-t border-white/10 pt-2">
              <p className="text-[7px] font-bold text-slate-400">
                APPOINTMENT RECORDS
              </p>
              <div className="mt-1 flex flex-wrap gap-1">
                {["Patient booking", "Doctor visit", "Scheduling"].map((item) => (
                  <span
                    key={item}
                    className="rounded bg-white/[.05] px-1.5 py-1 text-[7px] text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

          </div>

          <div className="min-w-0 space-y-2">

            <div className="rounded-lg border border-white/10 bg-[#142334] p-2">
              <p className="text-[8px] font-bold text-emerald-300">
                USER ROLES
              </p>

              {[
                ["01", "Administrator"],
                ["02", "Doctor"],
                ["03", "Patient"],
              ].map(([number, role]) => (
                <div
                  key={number}
                  className="mt-1.5 flex items-center gap-2 border-b border-white/5 pb-1.5 last:border-0"
                >
                  <span className="rounded-full bg-emerald-400/10 px-1.5 py-1 text-[7px] text-emerald-300">
                    {number}
                  </span>
                  <span className="text-[8px] text-white">
                    {role}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-white/10 bg-[#142334] p-2">
              <p className="text-[8px] font-bold text-emerald-300">
                SYSTEM MODULES
              </p>

              <div className="mt-1.5 flex flex-wrap gap-1">
                {["Booking", "Scheduling", "Patients"].map((item) => (
                  <span
                    key={item}
                    className="rounded bg-white/[.05] px-1.5 py-1 text-[7px] text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}


  // ==========================================
  // ENGINEERING PROJECT 01 - TRAFFIC SYSTEM
  // ==========================================

  if (project.slug === "traffic-prediction") {
    return (
      <div className={visualClass}>
        <div className="w-full max-w-4xl rounded-xl border border-white/10 bg-[#0b1420] p-4 sm:p-6">

          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold tracking-[.2em] text-cyan-300">
                TRAFFIC INTELLIGENCE
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                Route Planning Overview
              </p>
            </div>
            <span className="rounded-full border border-cyan-300/30 px-3 py-2 text-[9px] text-cyan-300">
              SYSTEM PREVIEW
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.5fr_.8fr]">

            <div className="relative min-h-[210px] overflow-hidden rounded-xl border border-white/10 bg-[#122333] p-3">

              <div className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: "linear-gradient(#64748b 1px, transparent 1px), linear-gradient(90deg, #64748b 1px, transparent 1px)",
                  backgroundSize: "25px 25px",
                }}
              />

              <svg viewBox="0 0 420 210" className="relative h-full min-h-[190px] w-full" preserveAspectRatio="none">
                <path d="M-10 170 L80 115 L150 145 L220 65 L300 100 L430 15"
                  stroke="#64748b" strokeWidth="17" fill="none" />
                <path d="M-10 170 L80 115 L150 145 L220 65 L300 100 L430 15"
                  stroke="#22d3ee" strokeWidth="3" strokeDasharray="8 6" fill="none" />
                <path d="M60 0 L130 70 L175 55 L250 210"
                  stroke="#475569" strokeWidth="10" fill="none" />
                <circle cx="80" cy="115" r="7" fill="#67e8f9" />
                <circle cx="300" cy="100" r="7" fill="#a78bfa" />
              </svg>

              <span className="absolute left-4 top-4 rounded bg-[#0b1420]/90 px-3 py-2 text-[9px] text-cyan-300">
                ORIGIN
              </span>

              <span className="absolute bottom-4 right-4 rounded bg-[#0b1420]/90 px-3 py-2 text-[9px] text-violet-300">
                DESTINATION
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3">

              {[
                ["01", "TRAFFIC FORECAST", "Prediction model"],
                ["02", "ROUTE PLANNING", "Optimal route"],
                ["03", "WEATHER DATA", "Contextual information"],
              ].map(([number, title, detail]) => (
                <div key={number}
                  className="rounded-lg border border-white/10 bg-white/[.03] p-4">
                  <span className="text-[9px] text-cyan-300">{number}</span>
                  <p className="mt-2 text-[10px] font-bold text-white">
                    {title}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    {detail}
                  </p>
                </div>
              ))}

            </div>
          </div>
        </div>

        <span className="visual-label">
          <LayoutDashboard size={13} /> Traffic system preview
        </span>
      </div>
    );
  }

  // ==========================================
  // ENGINEERING PROJECT 02 - ORGANIZATION
  // ==========================================

  if (project.slug === "organization-management") {
    return (
      <div className={visualClass}>
        <div className="w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#0b111c]">

          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div>
              <p className="text-[9px] font-bold tracking-[.2em] text-violet-300">
                ORGANIZATION MANAGEMENT
              </p>
              <h3 className="mt-2 text-sm font-bold text-white">
                Administration Dashboard
              </h3>
            </div>
            <span className="rounded-lg bg-violet-400/10 px-3 py-2 text-[9px] text-violet-300">
              FIREBASE
            </span>
          </div>

          <div className="grid grid-cols-[48px_1fr]">

            <div className="flex flex-col items-center gap-6 border-r border-white/10 bg-[#101b2a] py-6">
              <span className="h-4 w-4 rounded bg-violet-400" />
              <span className="h-3 w-3 rounded bg-slate-600" />
              <span className="h-3 w-3 rounded bg-slate-600" />
              <span className="h-3 w-3 rounded bg-slate-600" />
              <span className="h-3 w-3 rounded bg-slate-600" />
            </div>

            <div className="min-w-0 p-4 sm:p-6">

              <p className="mb-4 text-xs font-semibold text-white">
                Management Overview
              </p>

              <div className="grid grid-cols-3 gap-2">

                {[
                  ["MEMBERS", "Member records"],
                  ["PAYMENTS", "Payment records"],
                  ["DONORS", "Donor records"],
                ].map(([title, value]) => (
                  <div key={title}
                    className="rounded-lg border border-white/10 bg-[#172437] p-3">
                    <p className="text-[8px] font-bold tracking-wider text-violet-300">
                      {title}
                    </p>
                    <p className="mt-3 text-[10px] font-semibold text-white">
                      {value}
                    </p>
                  </div>
                ))}

              </div>

              <div className="mt-5 rounded-lg border border-white/10 p-4">

                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-white">
                    RECORD MANAGEMENT
                  </span>
                  <span className="text-[9px] text-violet-300">
                    OVERVIEW
                  </span>
                </div>

                {[
                  "Member information",
                  "Payment tracking",
                  "Donor information",
                  "Administrative records",
                ].map((item, index) => (
                  <div key={item}
                    className="flex items-center justify-between border-t border-white/5 py-3">
                    <span className="text-[10px] text-slate-300">
                      {item}
                    </span>
                    <span className="text-[9px] text-violet-300">
                      0{index + 1}
                    </span>
                  </div>
                ))}

              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-violet-400/10 p-3">
                  <p className="text-[9px] text-violet-300">DOCUMENTS</p>
                  <p className="mt-2 text-[10px] text-white">
                    Member ID Cards
                  </p>
                </div>
                <div className="rounded-lg bg-violet-400/10 p-3">
                  <p className="text-[9px] text-violet-300">DOCUMENTS</p>
                  <p className="mt-2 text-[10px] text-white">
                    Payment Receipts
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        <span className="visual-label">
          <LayoutDashboard size={13} /> Organization dashboard preview
        </span>
      </div>
    );
  }

  // ==========================================
  // ENGINEERING PROJECT 03 - EDOC
  // ==========================================

  if (project.slug === "edoc-doctor-appointment-management") {
    return (
      <div className={visualClass}>
        <div className="w-full max-w-4xl rounded-xl border border-white/10 bg-[#0b1420] p-4 sm:p-6">

          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[.2em] text-emerald-300">
                eDoc / HEALTHCARE
              </p>
              <h3 className="mt-2 text-sm font-bold text-white">
                Appointment Management
              </h3>
            </div>
            <span className="rounded-full border border-emerald-300/30 px-3 py-2 text-[9px] text-emerald-300">
              SYSTEM PREVIEW
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-[1.3fr_.8fr]">

            <div className="rounded-lg border border-white/10 bg-[#111e2c] p-4">

              <div className="mb-4 flex items-center justify-between">
                <span className="text-[10px] font-bold text-white">
                  APPOINTMENT SCHEDULE
                </span>
                <span className="text-[9px] text-emerald-300">
                  CALENDAR
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1">
                {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                  <div key={i}
                    className="py-2 text-center text-[9px] text-slate-500">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 14 }, (_, i) => (
                  <div key={i}
                    className={`flex aspect-square items-center justify-center rounded-md text-[9px] ${
                      i === 9
                        ? "bg-emerald-400 font-bold text-[#07111b]"
                        : "bg-white/[.04] text-slate-400"
                    }`}>
                    {i + 1}
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="mb-3 text-[9px] font-bold tracking-wider text-slate-400">
                  APPOINTMENT RECORDS
                </p>
                {["Patient appointment", "Doctor consultation", "Schedule management"].map((item, i) => (
                  <div key={item}
                    className="mb-2 flex items-center gap-3 rounded-md bg-white/[.04] p-3">
                    <span className="h-2 w-2 rounded-full bg-emerald-300" />
                    <span className="text-[9px] text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">

              <div className="rounded-lg border border-white/10 bg-[#142334] p-4">
                <p className="text-[9px] font-bold tracking-wider text-emerald-300">
                  USER ROLES
                </p>
                {["Administrator", "Doctor", "Patient"].map((item, i) => (
                  <div key={item}
                    className="mt-3 flex items-center gap-3 border-b border-white/5 pb-3 last:border-0">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-400/10 text-[10px] text-emerald-300">
                      0{i + 1}
                    </span>
                    <span className="text-[10px] text-white">{item}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-white/10 bg-[#142334] p-4">
                <p className="text-[9px] font-bold text-emerald-300">
                  SYSTEM MODULES
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Booking", "Scheduling", "Patients"].map(item => (
                    <span key={item}
                      className="rounded-md bg-white/[.05] px-2 py-2 text-[9px] text-slate-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

        <span className="visual-label">
          <PanelsTopLeft size={13} /> eDoc healthcare preview
        </span>
      </div>
    );
  }

  // ENGINEERING: DASHBOARD
  if (project.visual === "dashboard") {
    return (
      <div className={visualClass} aria-label="Dashboard preview">
        <div className="mock-window">
          <div className="mock-topbar">
            <i /><i /><i /><span>workspace / overview</span>
          </div>
          <div className="mock-dashboard">
            <div className="mock-sidebar"><b /><b /><b /><b /></div>
            <div className="mock-content">
              <div className="mock-title-line" />
              <div className="mock-stat-row"><i /><i /><i /></div>
              <div className="mock-chart">
                <span /><span /><span /><span /><span /><span /><span />
              </div>
              <div className="mock-table"><i /><i /><i /></div>
            </div>
          </div>
        </div>
        <span className="visual-label">
          <LayoutDashboard size={13} /> Interface preview
        </span>
      </div>
    );
  }

  // ENGINEERING: API
  if (project.visual === "api") {
    return (
      <div className={visualClass} aria-label="Code editor preview">
        <div className="code-window">
          <div className="mock-topbar">
            <i /><i /><i /><span>solution.ts</span>
          </div>
          <div className="code-lines">
            <span><b>01</b><em>const</em> system = <strong>{"{"}</strong></span>
            <span><b>02</b>&nbsp;&nbsp;purpose: <strong>&quot;solve a problem&quot;</strong>,</span>
            <span><b>03</b>&nbsp;&nbsp;logic: <em>build</em>Workflow(),</span>
            <span><b>04</b>&nbsp;&nbsp;quality: <strong>&quot;reliable&quot;</strong></span>
            <span><b>05</b><strong>{"}"}</strong>;</span>
            <span><b>06</b><i className="code-cursor" /></span>
          </div>
        </div>
        <span className="visual-label">
          <Code2 size={13} /> Code preview
        </span>
      </div>
    );
  }

  // ENGINEERING: BROWSER
  if (project.visual === "browser") {
    return (
      <div className={visualClass} aria-label="Browser preview">
        <div className="browser-card">
          <div className="mock-topbar">
            <i /><i /><i /><span>your-product.com</span>
          </div>
          <div className="browser-hero">
            <span>MAKE IT<br />MATTER.</span><i />
          </div>
          <div className="browser-blocks"><i /><i /><i /></div>
        </div>
        <span className="visual-label">
          <PanelsTopLeft size={13} /> Web experience
        </span>
      </div>
    );
  }

  // PROJECT 04: SHIKORY HONEY PACKAGING
  // Display the actual main artwork.
  if (project.slug === "shikory-honey-packaging-design") {
    return (
      <div
        className={visualClass}
        aria-label="SHIKORY natural honey packaging artwork"
      >
        <div
          style={{
            width: "min(96%, 1050px)",
            aspectRatio: "3 / 2",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            borderRadius: 14,
            background: "#F5F0E5",
            boxShadow: "0 18px 45px rgba(0,0,0,0.20)",
          }}
        >
          <img
            src="/projects/shikory-honey-packaging/01-main-artwork.png"
            alt="SHIKORY natural honey packaging main artwork"
            loading="eager"
            decoding="async"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center",
            }}
          />
        </div>

        <span className="visual-label">
          <Package size={13} /> SHIKORY main packaging artwork
        </span>
      </div>
    );
  }

  // PROJECT 01: MORIVA BRAND IDENTITY
  if (project.slug === "brand-identity-project") {
    return (
      <div
        className={visualClass}
        aria-label="MORIVA specialty coffee brand identity preview"
      >
        <div
          style={{
            width: "min(90%, 900px)",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 270px), 1fr))",
            gap: "clamp(10px, 2vw, 22px)",
          }}
        >
          <div
            style={{
              background: "#F3EBDD",
              color: "#183A32",
              borderRadius: 12,
              padding: "clamp(16px, 3vw, 34px)",
              minHeight: 260,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 20,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                flexWrap: "wrap",
                fontSize: 9,
                letterSpacing: "0.16em",
                fontWeight: 700,
              }}
            >
              <span>MORIVA / 01</span>
              <span>BRAND IDENTITY</span>
            </div>

            <div>
              <div
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: "clamp(30px, 4vw, 48px)",
                  fontWeight: 700,
                }}
              >
                MORIVA
              </div>
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: "0.29em",
                  fontWeight: 700,
                  marginTop: 8,
                }}
              >
                SPECIALTY COFFEE
              </div>
            </div>

            <div>
              <div
                style={{
                  fontFamily: "Georgia, serif",
                  fontStyle: "italic",
                  fontSize: 15,
                }}
              >
                A Slower Kind of Coffee.
              </div>
              <div
                style={{
                  borderTop: "1px solid #C9BEA9",
                  marginTop: 16,
                  paddingTop: 10,
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 8,
                  fontSize: 8,
                  letterSpacing: "0.12em",
                }}
              >
                <span>EST. 2026</span>
                <span>ROOTED IN NATURE</span>
              </div>
            </div>
          </div>

          <div
            style={{
              background: "#183A32",
              color: "#F3EBDD",
              borderRadius: 12,
              padding: 20,
              minHeight: 260,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxSizing: "border-box",
            }}
          >
            <span style={{ fontSize: 9, letterSpacing: "0.15em" }}>
              MORIVA / ORIGIN SERIES
            </span>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  background: "#F3EBDD",
                  color: "#183A32",
                  padding: 18,
                  minHeight: 125,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <strong style={{ fontFamily: "Georgia, serif", fontSize: 20 }}>
                  MORIVA
                </strong>
                <span style={{ fontSize: 8 }}>SINGLE ORIGIN / 250G</span>
              </div>

              <div
                style={{
                  background: "#C46B4A",
                  color: "#F3EBDD",
                  padding: 18,
                  minHeight: 125,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <strong style={{ fontFamily: "Georgia, serif", fontSize: 18 }}>
                  Slow
                </strong>
                <span style={{ fontSize: 8 }}>ROASTED COFFEE</span>
              </div>
            </div>

            <span style={{ fontSize: 9, letterSpacing: "0.12em" }}>
              COFFEE PACKAGING CONCEPT
            </span>
          </div>
        </div>

        <span className="visual-label">
          <Layers3 size={13} /> MORIVA identity preview
        </span>
      </div>
    );
  }

  // POSTER DESIGN
  if (project.visual === "poster") {
    return (
      <div className={visualClass} aria-label="Poster design preview">
        <div className="poster-art">
          <span className="poster-kicker">A NEW PERSPECTIVE</span>
          <div className="poster-orb" />
          <strong>
            CREATE<br />WITHOUT<br /><em>LIMITS.</em>
          </strong>
          <span className="poster-foot">ART DIRECTION / 2026</span>
        </div>
        <span className="visual-label">
          <Sparkles size={13} /> Poster preview
        </span>
      </div>
    );
  }

  // SOCIAL MEDIA DESIGN
  return (
    <div
      className={visualClass}
      aria-label="Social media design preview"
    >
      <div className="social-collage">
        <div className="social-tile social-tile-one">
          <small>STAY<br />CURIOUS</small><i />
        </div>
        <div className="social-tile social-tile-two">
          <span>NEW<br />DROP</span>
        </div>
        <div className="social-tile social-tile-three">
          <b>01</b><span>DESIGN<br />SYSTEM</span>
        </div>
      </div>
      <span className="visual-label">
        <Sparkles size={13} /> Social design preview
      </span>
    </div>
  );
}
