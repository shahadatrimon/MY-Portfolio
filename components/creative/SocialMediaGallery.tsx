
"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";

type Design = {
  title: string;
  description: string;
  src: string;
};

const socialDesigns: Design[] = [
  {
    title: "Main Artwork",
    description: "The primary visual direction and identity.",
    src: "/projects/social-media-design-system/01-main-artwork.png",
  },
  {
    title: "Carousel Cover",
    description: "An engaging opening visual for carousel content.",
    src: "/projects/social-media-design-system/02-carousel-cover.png",
  },
  {
    title: "Design Pillars",
    description: "The core visual principles behind the system.",
    src: "/projects/social-media-design-system/03-design-pillars.png",
  },
  {
    title: "Content Flow",
    description: "A structured approach to social content.",
    src: "/projects/social-media-design-system/04-content-flow.png",
  },
  {
    title: "Story Template",
    description: "A reusable visual format for Instagram stories.",
    src: "/projects/social-media-design-system/05-story-template.png",
  },
  {
    title: "Visual Notes",
    description: "Additional visual references and creative direction.",
    src: "/projects/social-media-design-system/06-visual-notes.png",
  },
];

export default function SocialMediaGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // NEXT ARTWORK
  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? 0 : (current + 1) % socialDesigns.length
    );
  }, []);

  // PREVIOUS ARTWORK
  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null
        ? 0
        : (current - 1 + socialDesigns.length) % socialDesigns.length
    );
  }, []);

  // KEYBOARD NAVIGATION
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowRight") {
        showNext();
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, showNext, showPrevious]);

  return (
    <section className="section-padding">
      <div className="container">

        {/* SECTION INTRO */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line violet-line" />
              THE VISUAL COLLECTION
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">
              One identity.
              <br />
              <span className="text-[#B49AFF]">
                Six visual expressions.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
              A closer look at the visual language, content layouts and
              creative elements developed for the STAY CURIOUS design system.
            </p>
          </div>

          <div className="w-fit rounded-full border border-white/10 px-5 py-3 text-xs font-semibold tracking-widest text-slate-300">
            06 ARTWORKS / 2026
          </div>
        </div>

        {/* ARTWORK GRID */}
        <div className="grid grid-cols-1 gap-4 md:auto-rows-[190px] md:grid-cols-12">
          {socialDesigns.map((design, index) => {
            const layout =
              index === 0
                ? "md:col-span-7 md:row-span-2"
                : index <= 2
                  ? "md:col-span-5"
                  : "md:col-span-4";

            return (
              <button
                type="button"
                key={design.src}
                onClick={() => setActiveIndex(index)}
                aria-label={`View ${design.title}`}
                className={`group relative min-h-[270px] overflow-hidden rounded-2xl border border-white/10 bg-[#111C29] text-left transition duration-300 hover:border-[#B49AFF]/60 md:min-h-0 ${layout}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#18283A] to-[#0C121D]" />

                <div className="absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-[10px] font-semibold tracking-widest text-white">
                  {String(index + 1).padStart(2, "0")}
                  <Maximize2 size={12} />
                </div>

                <div className="absolute inset-0 p-4 pb-16">
                  <div className="relative h-full w-full">
                    <Image
                      src={design.src}
                      alt={design.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 60vw"
                      className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#080D16] via-[#080D16]/95 to-transparent px-5 pb-5 pt-10">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[9px] font-bold tracking-[0.2em] text-[#B49AFF]">
                        ARTWORK / {String(index + 1).padStart(2, "0")}
                      </p>

                      <h3 className="mt-2 text-base font-semibold text-white">
                        {design.title}
                      </h3>

                      <p className="mt-1 text-xs text-slate-400">
                        {design.description}
                      </p>
                    </div>

                    <span className="shrink-0 text-lg text-[#72D9F1] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* FULLSCREEN IMAGE VIEWER */}
        {activeIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Artwork preview"
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05080D]/95 p-4 backdrop-blur-md"
          >
            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close preview"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X size={21} />
            </button>

            {/* PREVIOUS BUTTON */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous artwork"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 md:left-8"
            >
              <ArrowLeft size={20} />
            </button>

            {/* LARGE IMAGE */}
            <div
              className="relative h-[78vh] w-full max-w-6xl"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={socialDesigns[activeIndex].src}
                alt={socialDesigns[activeIndex].title}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            {/* NEXT BUTTON */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next artwork"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 md:right-8"
            >
              <ArrowRight size={20} />
            </button>

            {/* IMAGE INFORMATION */}
            <div className="absolute bottom-5 left-0 right-0 text-center">
              <p className="text-sm font-semibold text-white">
                {socialDesigns[activeIndex].title}
              </p>

              <p className="mt-2 text-xs tracking-widest text-slate-400">
                {String(activeIndex + 1).padStart(2, "0")} / 06
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
