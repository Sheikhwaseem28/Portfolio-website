import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "../Data.js";
import { FaGithub, FaExternalLinkAlt, FaStar, FaArrowRight } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import { useGsapReveal } from "../hooks/useGsapReveal";

gsap.registerPlugin(ScrollTrigger);

const cleanPoints = (description) =>
  description
    ? description
        .split("\n")
        .map((p) => p.trim())
        .filter((p) => p.length > 0)
        .map((p) => p.replace(/^[•\s\-*]+/, ""))
    : [];

const Projects = () => {
  const sectionRef = useRef(null);
  const flagshipRef = useRef(null);
  const spotlightRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(1);

  useGsapReveal(sectionRef);

  const flagship = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);
  const activeProject = PROJECTS[activeIndex] || secondaryProjects[0];

  // Converging split entrance on Flagship project
  useEffect(() => {
    const el = flagshipRef.current;
    if (!el) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const left = el.querySelector("[data-flagship-left]");
      const rightItems = el.querySelectorAll("[data-flagship-item]");
      if (left) {
        gsap.fromTo(
          left,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          }
        );
      }
      if (rightItems.length) {
        gsap.fromTo(
          rightItems,
          { opacity: 0, x: 20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  // Multi-part choreographed cascade on Spotlight project change
  useEffect(() => {
    if (!spotlightRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const items = spotlightRef.current.querySelectorAll("[data-spotlight-item]");
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.055,
            ease: "power2.out",
            force3D: true,
            clearProps: "transform",
          }
        );
      }
    }, spotlightRef);
    return () => ctx.revert();
  }, [activeIndex]);

  return (
    <section ref={sectionRef} id="projects" className="py-8 md:py-12">
      <div data-gsap="hero">
        <SectionHeader
          title="Featured"
          accent="Projects"
          rightSlot={
            <div className="inline-flex items-center gap-2.5 glass-card border-champagne/25 rounded-full px-5 py-2">
              <span className="text-lg font-bold text-champagne">
                {String(PROJECTS.length).padStart(2, "0")}
              </span>
              <span className="text-xs text-muted-gray uppercase tracking-wider font-mono">
                Shipped Builds
              </span>
            </div>
          }
        />
      </div>

      {/* Flagship Architectural Banner (Project 01) */}
      {flagship && (
        <article
          ref={flagshipRef}
          className="glass-card rounded-3xl overflow-hidden hover:border-champagne/40 transition-all duration-300 group relative mb-6"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full champagne-glow pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 relative z-10">
            <div
              data-flagship-left
              className="lg:col-span-5 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl sm:text-5xl font-bold text-champagne/25">
                    01
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-champagne/10 border border-champagne/30 rounded-full px-3 py-1 text-[11px] font-mono text-champagne">
                    <FaStar className="text-[9px]" />
                    Flagship Work
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-ivory mb-5 group-hover:text-champagne transition-colors leading-snug">
                  {flagship.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {flagship.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-ivory/[0.04] border border-muted-gray/25 text-muted-gray hover:text-ivory hover:border-champagne/40 px-2.5 py-1 rounded-md transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {flagship.link && (
                  <a
                    href={flagship.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border border-champagne/40 text-ivory text-xs font-medium px-5 py-2.5 rounded-full hover:bg-champagne/10 hover:border-champagne transition-all"
                  >
                    <FaGithub className="text-sm text-champagne" />
                    View Code
                  </a>
                )}
                {flagship.liveLink && (
                  <a
                    href={flagship.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-champagne text-obsidian text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-ivory transition-all shadow-md"
                  >
                    <FaExternalLinkAlt className="text-xs" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-muted-gray/20 lg:pl-10 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                {cleanPoints(flagship.description).map((point, idx) => (
                  <div
                    key={idx}
                    data-flagship-item
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-muted-gray leading-relaxed group-hover:text-ivory/85 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-champagne mt-2 flex-shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {flagship.highlights && (
                <div className="border-t border-muted-gray/20 pt-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {flagship.highlights.map((h, i) => (
                      <div
                        key={i}
                        data-flagship-item
                        className="flex items-center gap-2.5 text-xs text-ivory/85 bg-ivory/[0.03] border border-muted-gray/20 rounded-xl px-3.5 py-2.5"
                      >
                        <span className="text-champagne">✦</span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>
      )}

      {/* Interactive Split Project Showcase (Projects 02 - 05) */}
      {secondaryProjects.length > 0 && (
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div data-gsap="scroll-card" className="lg:col-span-5 space-y-3">
            {secondaryProjects.map((proj, i) => {
              const realIndex = i + 1;
              const isSelected = activeIndex === realIndex;
              return (
                <button
                  key={realIndex}
                  type="button"
                  onClick={() => setActiveIndex(realIndex)}
                  onMouseEnter={() => setActiveIndex(realIndex)}
                  className={`w-full text-left rounded-2xl p-5 sm:p-6 transition-all duration-300 border flex items-start justify-between gap-4 group ${
                    isSelected
                      ? "glass-card border-champagne/60 translate-x-1"
                      : "bg-ivory/[0.02] border-muted-gray/20 hover:border-champagne/30"
                  }`}
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-mono tracking-widest ${
                          isSelected ? "text-champagne" : "text-muted-gray"
                        }`}
                      >
                        {String(realIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[11px] font-mono text-muted-gray truncate">
                        {proj.technologies.slice(0, 3).join(" · ")}
                      </span>
                    </div>
                    <h3
                      className={`text-lg font-bold transition-colors leading-snug ${
                        isSelected
                          ? "text-champagne"
                          : "text-ivory group-hover:text-champagne"
                      }`}
                    >
                      {proj.title}
                    </h3>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                      isSelected
                        ? "bg-champagne text-obsidian"
                        : "bg-ivory/[0.04] text-muted-gray group-hover:text-champagne"
                    }`}
                  >
                    <FaArrowRight className="text-xs" />
                  </span>
                </button>
              );
            })}
          </div>

          {activeProject && (
            <div
              ref={spotlightRef}
              data-gsap="scroll-card"
              className="lg:col-span-7 lg:sticky lg:top-28 glass-card rounded-3xl p-6 sm:p-9 space-y-6 relative overflow-hidden"
            >
              <div className="absolute -bottom-24 -right-24 w-56 h-56 rounded-full champagne-glow pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div data-spotlight-item className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-3xl font-bold text-champagne/40 block mb-1">
                      {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-ivory leading-snug">
                      {activeProject.title}
                    </h3>
                  </div>
                </div>

                <div data-spotlight-item className="flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-ivory/[0.04] border border-muted-gray/25 text-ivory/85 px-3 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="space-y-3 pt-2">
                  {cleanPoints(activeProject.description).map((point, idx) => (
                    <div
                      key={idx}
                      data-spotlight-item
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-muted-gray leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-champagne mt-2 flex-shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                {activeProject.highlights && (
                  <div data-spotlight-item className="border-t border-muted-gray/20 pt-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeProject.highlights.map((h, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-xs text-ivory/85 bg-ivory/[0.03] border border-muted-gray/20 rounded-xl px-3 py-2"
                        >
                          <span className="text-champagne">✦</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div
                  data-spotlight-item
                  className="flex flex-wrap gap-3 pt-4 border-t border-muted-gray/20"
                >
                  {activeProject.link && (
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 border border-champagne/40 text-ivory text-xs font-medium px-5 py-2.5 rounded-full hover:bg-champagne/10 hover:border-champagne transition-all"
                    >
                      <FaGithub className="text-sm text-champagne" />
                      View Code
                    </a>
                  )}
                  {activeProject.liveLink && (
                    <a
                      href={activeProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-champagne text-obsidian text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-ivory transition-all shadow-md"
                    >
                      <FaExternalLinkAlt className="text-xs" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Projects;
