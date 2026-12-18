import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCES } from "../Data.js";
import { FaBriefcase, FaCalendarAlt } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import { useGsapReveal } from "../hooks/useGsapReveal";

gsap.registerPlugin(ScrollTrigger);

const impactMetrics = [
  { target: 20, prefix: "+", suffix: "%", label: "Customer Retention", accent: true },
  { target: 30, prefix: "-", suffix: "%", label: "Page Load Time", accent: false },
  { target: 25, prefix: "-", suffix: "%", label: "Manual Reconciliation", accent: true },
];

export const Experience = () => {
  const sectionRef = useRef(null);
  const progressRailRef = useRef(null);
  const timelineRef = useRef(null);
  const metricRefs = useRef([]);
  useGsapReveal(sectionRef);

  useEffect(() => {
    const rail = progressRailRef.current;
    const container = sectionRef.current;
    if (!rail || !container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Scrubbed vertical champagne rail
      gsap.fromTo(
        rail,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: rail.parentElement,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.55,
          },
        }
      );

      // Elastic dot pops & horizontal card glides
      if (timelineRef.current) {
        const dots = timelineRef.current.querySelectorAll("[data-exp-dot]");
        dots.forEach((dot) => {
          gsap.fromTo(
            dot,
            { scale: 0 },
            {
              scale: 1,
              duration: 0.55,
              ease: "back.out(2.2)",
              scrollTrigger: { trigger: dot, start: "top 86%", once: true },
            }
          );
        });

        const cards = timelineRef.current.querySelectorAll("[data-exp-card]");
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, x: 26 },
            {
              opacity: 1,
              x: 0,
              duration: 0.7,
              ease: "power3.out",
              force3D: true,
              clearProps: "transform",
              scrollTrigger: { trigger: card, start: "top 88%", once: true },
            }
          );
        });
      }

      // Impact metric count-ups
      impactMetrics.forEach((m, i) => {
        const el = metricRefs.current[i];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: m.target,
          duration: 1.2,
          delay: i * 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = `${m.prefix}${Math.round(counter.val)}${m.suffix}`;
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="py-8 md:py-12">
      <div data-gsap="hero">
        <SectionHeader
          title="Professional"
          accent="Experience"
          rightSlot={
            <div className="inline-flex items-center gap-2.5 glass-card border-champagne/25 rounded-full px-5 py-2">
              <span className="text-lg font-bold text-champagne">
                {EXPERIENCES.length}+
              </span>
              <span className="text-xs text-muted-gray uppercase tracking-wider font-mono">
                Roles & Training
              </span>
            </div>
          }
        />
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
        <aside data-gsap="scroll-card" className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-ivory">
                Production Engineering & Delivery
              </h3>
              <p className="text-sm text-muted-gray leading-relaxed mt-3">
                Shipped analytics dashboards, automated SMTP workflows, and responsive React interfaces across production internships and intensive full-stack training.
              </p>
            </div>

            <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 pt-5 border-t border-muted-gray/20">
              {impactMetrics.map((m, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-ivory/[0.03] border border-muted-gray/20 p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between"
                >
                  <p
                    ref={(el) => (metricRefs.current[i] = el)}
                    className={`text-xl sm:text-2xl font-bold ${
                      m.accent ? "text-champagne" : "text-ivory"
                    }`}
                  >
                    {m.prefix}
                    {m.target}
                    {m.suffix}
                  </p>
                  <p className="text-xs text-muted-gray mt-0.5 lg:mt-0">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <div ref={timelineRef} className="lg:col-span-8">
          <div className="relative pl-8 md:pl-12">
            <div className="absolute left-0 md:left-4 top-0 bottom-0 w-px bg-muted-gray/25" />
            <div
              ref={progressRailRef}
              className="absolute left-0 md:left-4 top-0 bottom-0 w-[2px] bg-champagne will-change-transform"
              style={{ transform: "scaleY(0)" }}
            />

            <div className="space-y-5">
              {EXPERIENCES.map((exp, index) => (
                <div key={index} className="relative group">
                  <div
                    data-exp-dot
                    className="absolute -left-8 md:-left-[3.25rem] top-7 w-4 h-4 rounded-full bg-champagne border-4 border-obsidian shadow-lg group-hover:scale-125 transition-transform"
                  />

                  <div
                    data-exp-card
                    className="glass-card rounded-3xl p-6 sm:p-8 hover:border-champagne/40 hover:translate-x-1 transition-all duration-300"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-champagne/10 border border-champagne/25 flex items-center justify-center flex-shrink-0">
                          <FaBriefcase className="text-champagne text-sm" />
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold text-ivory leading-tight">
                            {exp.role}
                          </h3>
                          <p className="text-sm text-champagne font-medium mt-0.5">
                            {exp.company}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-ivory/85 bg-ivory/[0.04] border border-muted-gray/25 rounded-full px-3.5 py-1.5 self-start sm:self-auto font-mono">
                        <FaCalendarAlt className="text-[10px] text-champagne" />
                        {exp.year}
                      </div>
                    </div>

                    <div className="whitespace-pre-line text-muted-gray text-sm sm:text-[15px] leading-relaxed mb-6 group-hover:text-ivory/85 transition-colors duration-300">
                      {exp.description}
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-muted-gray/15">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs bg-ivory/[0.04] border border-muted-gray/25 text-muted-gray hover:text-ivory hover:border-champagne/40 px-3 py-1 rounded-full transition-all cursor-default"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
