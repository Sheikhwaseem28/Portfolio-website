import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaGraduationCap, FaCalendarAlt, FaUniversity, FaCheckCircle } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import { useGsapReveal } from "../hooks/useGsapReveal";

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
  const sectionRef = useRef(null);
  const plaqueRef = useRef(null);
  useGsapReveal(sectionRef);

  useEffect(() => {
    const plaque = plaqueRef.current;
    if (!plaque) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const left = plaque.querySelector("[data-edu-left]");
      const right = plaque.querySelector("[data-edu-right]");
      const stamp = plaque.querySelector("[data-edu-stamp]");

      if (left) {
        gsap.fromTo(
          left,
          { opacity: 0, x: -28 },
          {
            opacity: 1,
            x: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: plaque, start: "top 88%", once: true },
          }
        );
      }

      if (right) {
        gsap.fromTo(
          right,
          { opacity: 0, x: 28 },
          {
            opacity: 1,
            x: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: plaque, start: "top 88%", once: true },
          }
        );
      }

      if (stamp) {
        gsap.fromTo(
          stamp,
          { scale: 1.2, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.65,
            delay: 0.2,
            ease: "back.out(1.7)",
            scrollTrigger: { trigger: plaque, start: "top 88%", once: true },
          }
        );
      }
    }, plaque);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="education" className="py-8 md:py-12">
      <div data-gsap="hero">
        <SectionHeader title="My" accent="Education" />
      </div>

      {/* Unified Architectural Diploma Plaque */}
      <div
        ref={plaqueRef}
        className="w-full glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-champagne/45 transition-all duration-300 group relative"
      >
        {/* Left Degree Side (8 cols) */}
        <div
          data-edu-left
          className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-between gap-6 relative"
        >
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-2xl bg-champagne/10 border border-champagne/25 flex items-center justify-center flex-shrink-0 group-hover:border-champagne transition-colors">
              <FaGraduationCap className="text-champagne text-2xl group-hover:text-ivory transition-colors" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-bold text-ivory group-hover:text-champagne transition-colors">
                Bachelor of Technology (B.Tech)
              </h3>
              <p className="text-lg sm:text-xl text-champagne font-medium">
                Computer Science & Engineering (CSE)
              </p>
            </div>
          </div>

          <div className="flex items-start sm:items-center gap-2.5 text-sm sm:text-base text-muted-gray pt-5 border-t border-muted-gray/20">
            <FaUniversity className="text-xs flex-shrink-0 text-champagne mt-1 sm:mt-0" />
            <span>
              Shri Shankaracharya Institute of Professional Management and Technology, Raipur, Chhattisgarh
            </span>
          </div>
        </div>

        {/* Right Champagne-Tinted Status Block (4 cols) */}
        <div
          data-edu-right
          className="lg:col-span-4 bg-champagne/[0.07] border-t lg:border-t-0 lg:border-l border-champagne/25 p-7 sm:p-10 flex flex-col justify-between gap-6"
        >
          <div data-edu-stamp>
            <p className="text-5xl sm:text-6xl font-bold text-champagne/30 leading-none">
              2025
            </p>
            <div className="flex items-center gap-3 mt-4">
              <FaCheckCircle className="text-champagne text-lg flex-shrink-0" />
              <p className="text-xl font-bold text-ivory">Graduated</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 text-xs text-ivory bg-obsidian/70 border border-champagne/30 rounded-full px-3.5 py-1.5 font-mono">
              <FaCalendarAlt className="text-[10px] text-champagne" />
              Class of 2025
            </span>
            <span className="text-xs font-mono text-obsidian bg-champagne font-semibold px-3.5 py-1.5 rounded-full">
              B.Tech CSE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
