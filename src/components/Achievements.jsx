import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ACHIEVEMENTS, STATS } from "../Data.js";
import { FaCertificate, FaTrophy, FaAward, FaStar, FaBook, FaChartLine } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import { useGsapReveal } from "../hooks/useGsapReveal";

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  trophy: FaTrophy,
  award: FaAward,
  certificate: FaCertificate,
  chart: FaChartLine,
  star: FaStar,
  book: FaBook,
};

export const Achievements = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  useGsapReveal(sectionRef);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 3D perspective card settle
      const cards = grid.querySelectorAll("[data-ach-card]");
      if (cards.length) {
        gsap.set(cards, { opacity: 0, y: 26, rotationX: 10, transformPerspective: 900 });
        ScrollTrigger.batch(cards, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              rotationX: 0,
              duration: 0.8,
              stagger: 0.09,
              ease: "power3.out",
              force3D: true,
              clearProps: "transform",
            }),
        });
      }

      // Celebratory subtle icon pop
      const icons = grid.querySelectorAll("[data-ach-icon]");
      icons.forEach((icon, i) => {
        gsap.fromTo(
          icon,
          { scale: 0.7, rotation: -18 },
          {
            scale: 1,
            rotation: 0,
            duration: 0.6,
            delay: (i % 3) * 0.08,
            ease: "back.out(1.8)",
            scrollTrigger: { trigger: icon, start: "top 90%", once: true },
          }
        );
      });

      // Scrubbed vertical parallax on oversized watermark numerals
      const nums = grid.querySelectorAll("[data-ach-num]");
      nums.forEach((num) => {
        gsap.fromTo(
          num,
          { y: 18 },
          {
            y: -16,
            ease: "none",
            scrollTrigger: {
              trigger: num.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="achievements" className="py-8 md:py-12">
      <div data-gsap="hero">
        <SectionHeader
          title="Achievements &"
          accent="Certifications"
          rightSlot={
            <div className="inline-flex items-center gap-2.5 glass-card border-champagne/25 rounded-full px-5 py-2">
              <span className="text-lg font-bold text-champagne">
                {STATS.certifications}+
              </span>
              <span className="text-xs text-muted-gray uppercase tracking-wider font-mono">
                Certifications
              </span>
            </div>
          }
        />
      </div>

      <div
        ref={gridRef}
        className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5"
      >
        {ACHIEVEMENTS.map((ach, index) => {
          const Icon = iconMap[ach.icon] || FaCertificate;
          const spanClass =
            index === 0
              ? "lg:col-span-7"
              : index === 1
              ? "lg:col-span-5"
              : index === 4
              ? "md:col-span-2 lg:col-span-4"
              : "lg:col-span-4";

          return (
            <div
              key={index}
              data-ach-card
              className={`glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-champagne/45 hover:-translate-y-1 transition-all duration-300 cursor-default group overflow-hidden relative h-full ${spanClass}`}
            >
              <span
                data-ach-num
                aria-hidden="true"
                className="pointer-events-none select-none text-7xl sm:text-8xl font-bold text-champagne/[0.07] group-hover:text-champagne/[0.14] transition-colors absolute -bottom-3 right-4 leading-none will-change-transform"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    data-ach-icon
                    className="w-11 h-11 rounded-xl bg-champagne/10 border border-champagne/25 flex items-center justify-center flex-shrink-0 group-hover:bg-champagne group-hover:text-obsidian text-champagne transition-all"
                  >
                    <Icon className="text-lg" />
                  </div>
                  {ach.category && (
                    <span className="inline-block text-[10px] tracking-widest uppercase font-semibold text-champagne bg-champagne/10 border border-champagne/25 px-3 py-1 rounded-full">
                      {ach.category}
                    </span>
                  )}
                </div>

                <p className="text-muted-gray text-sm sm:text-base leading-relaxed group-hover:text-ivory/95 transition-colors pr-6">
                  {ach.description}
                </p>
              </div>

              <div className="relative z-10 h-0.5 w-10 bg-champagne/40 group-hover:w-24 transition-all duration-300 rounded-full" />
            </div>
          );
        })}
      </div>
    </section>
  );
};
