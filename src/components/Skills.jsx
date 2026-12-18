import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaCode, FaServer, FaCloud, FaTools, FaBook, FaLayerGroup } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import { useGsapReveal } from "../hooks/useGsapReveal";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    id: "frameworks",
    category: "Frameworks & Tech",
    icon: FaServer,
    skills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Scikit-Learn",
    ],
  },
  {
    id: "languages",
    category: "Languages",
    icon: FaCode,
    skills: ["C++", "JavaScript", "SQL", "Python", "C"],
  },
  {
    id: "core",
    category: "Core CS",
    icon: FaBook,
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
    ],
  },
  {
    id: "cloud",
    category: "Cloud & DevOps",
    icon: FaCloud,
    skills: ["REST APIs", "Microservices", "Google Cloud (GCP)"],
  },
  {
    id: "tools",
    category: "Developer Tools",
    icon: FaTools,
    skills: ["VS Code", "GitHub", "Postman"],
  },
];

const marqueeItems = skillCategories.flatMap((c) => c.skills);

const Skills = () => {
  const sectionRef = useRef(null);
  const marqueeTrackRef = useRef(null);
  const panelRef = useRef(null);
  const [activeTab, setActiveTab] = useState("all");

  useGsapReveal(sectionRef);

  // Velocity-reactive GSAP horizontal marquee
  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 32,
        repeat: -1,
        ease: "none",
      });

      const velocityTrigger = ScrollTrigger.create({
        onUpdate: (self) => {
          const boost = 1 + Math.min(2.6, Math.abs(self.getVelocity()) / 450);
          gsap.to(tween, { timeScale: boost, duration: 0.25, overwrite: true });
          gsap.to(tween, {
            timeScale: 1,
            duration: 0.85,
            delay: 0.15,
            ease: "power2.out",
          });
        },
      });

      const pause = () => tween.pause();
      const resume = () => tween.resume();
      track.addEventListener("mouseenter", pause);
      track.addEventListener("mouseleave", resume);

      return () => {
        velocityTrigger.kill();
        track.removeEventListener("mouseenter", pause);
        track.removeEventListener("mouseleave", resume);
      };
    }, track);

    return () => ctx.revert();
  }, []);

  // Diagonal wave cascade on skill chips when switching tabs
  useEffect(() => {
    if (!panelRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const chips = panelRef.current.querySelectorAll("[data-skill-chip]");
      if (chips.length) {
        gsap.fromTo(
          chips,
          { opacity: 0, y: 14, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.36,
            stagger: 0.025,
            ease: "power2.out",
            force3D: true,
            clearProps: "transform",
            onComplete: () => ScrollTrigger.refresh(),
          }
        );
      }
    }, panelRef);
    return () => ctx.revert();
  }, [activeTab]);

  const displayedCategories =
    activeTab === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeTab);

  return (
    <section ref={sectionRef} id="skills" className="py-8 md:py-12">
      <div data-gsap="hero">
        <SectionHeader title="Technical" accent="Skills" />
      </div>

      {/* Velocity-Reactive GSAP Kinetic Marquee Ribbon */}
      <div
        data-gsap="scroll-card"
        className="w-full overflow-hidden rounded-2xl border border-muted-gray/20 bg-ivory/[0.02] py-3.5 mb-6 select-none"
      >
        <div
          ref={marqueeTrackRef}
          className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
        >
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span className="text-sm sm:text-base font-semibold tracking-wider text-ivory/80 hover:text-champagne transition-colors">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-champagne/60" />
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 12-Col Category Selector + Matrix */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside
          data-gsap="scroll-card"
          className="lg:col-span-4 lg:sticky lg:top-28 glass-card rounded-2xl p-3 space-y-1.5"
        >
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm transition-all ${
              activeTab === "all"
                ? "bg-champagne text-obsidian font-semibold"
                : "text-muted-gray hover:bg-ivory/[0.04] hover:text-ivory"
            }`}
          >
            <span className="flex items-center gap-3">
              <FaLayerGroup className="text-xs" />
              All Capabilities
            </span>
            <span className="text-xs font-mono opacity-80">
              {String(marqueeItems.length).padStart(2, "0")}
            </span>
          </button>

          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm transition-all ${
                  isSelected
                    ? "bg-champagne text-obsidian font-semibold"
                    : "text-muted-gray hover:bg-ivory/[0.04] hover:text-ivory"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="text-xs" />
                  {cat.category}
                </span>
                <span className="text-xs font-mono opacity-80">
                  {String(cat.skills.length).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </aside>

        <div
          ref={panelRef}
          data-gsap="scroll-card"
          className="lg:col-span-8 glass-card rounded-2xl p-6 sm:p-7 space-y-5"
        >
          {displayedCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className={
                  idx !== 0 ? "pt-5 border-t border-muted-gray/20" : ""
                }
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-champagne/10 border border-champagne/25 flex items-center justify-center text-champagne">
                      <Icon className="text-xs" />
                    </span>
                    <h3 className="text-lg font-bold text-ivory">
                      {cat.category}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-champagne">
                    {String(cat.skills.length).padStart(2, "0")} Skills
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      data-skill-chip
                      className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-ivory/[0.03] border border-muted-gray/20 hover:border-champagne/50 hover:bg-champagne/10 hover:-translate-y-0.5 transition-all group cursor-default"
                    >
                      <span className="text-sm text-ivory/90 group-hover:text-ivory font-medium">
                        {skill}
                      </span>
                      <span className="text-[10px] font-mono text-muted-gray group-hover:text-champagne transition-colors">
                        {String(sIdx + 1).padStart(2, "0")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
