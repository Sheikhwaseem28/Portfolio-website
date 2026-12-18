import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_TEXT } from "../Data.js";
import SectionHeader from "./SectionHeader";
import { useGsapReveal } from "../hooks/useGsapReveal";

gsap.registerPlugin(ScrollTrigger);

const codeLines = [
  { keyPart: "const developer =", valPart: " {" },
  { keyPart: "  name: ", valPart: '"Sheikh Waseem",' },
  { keyPart: "  role: ", valPart: '"MERN Stack Dev",' },
  { keyPart: "  passion: ", valPart: '"Problem Solving",' },
  { keyPart: "  dsa: ", valPart: '"400+ Problems",' },
  { keyPart: "  gfg: ", valPart: '"AIR 343",' },
  { keyPart: "};", valPart: "" },
];

const About = () => {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const codeBodyRef = useRef(null);
  const statBarsRef = useRef([]);

  useGsapReveal(sectionRef);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Parallax drift on the offset champagne frame
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { y: -10 },
          {
            y: 16,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      // Sequential terminal line typewriter reveal
      if (codeBodyRef.current) {
        const lines = codeBodyRef.current.querySelectorAll("[data-code-line]");
        gsap.fromTo(
          lines,
          { opacity: 0, x: -16 },
          {
            opacity: 1,
            x: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: codeBodyRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      // Top champagne bar sweep on stat tiles
      const bars = statBarsRef.current.filter(Boolean);
      if (bars.length) {
        gsap.fromTo(
          bars,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.65,
            stagger: 0.08,
            transformOrigin: "left center",
            ease: "power2.out",
            scrollTrigger: {
              trigger: bars[0],
              start: "top 92%",
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const firstDot = ABOUT_TEXT.indexOf(". ");
  const leadSentence =
    firstDot !== -1 ? ABOUT_TEXT.slice(0, firstDot + 1) : ABOUT_TEXT;
  const remainingBio =
    firstDot !== -1 ? ABOUT_TEXT.slice(firstDot + 2) : "";

  return (
    <section ref={sectionRef} id="about" className="py-8 md:py-12">
      <div data-gsap="hero">
        <SectionHeader title="About" accent="Me" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-stretch">
        {/* Left: Double-Framed Monolith Code Dossier (5 cols) */}
        <div data-gsap="scroll-card" className="lg:col-span-5 relative flex flex-col">
          {/* Parallax Champagne architectural frame */}
          <div
            ref={frameRef}
            className="hidden sm:block absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl border border-champagne/25 pointer-events-none will-change-transform"
          />

          <div className="relative glass-card rounded-2xl overflow-hidden shadow-2xl flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-muted-gray/20 bg-ivory/[0.02]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-champagne/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-muted-gray/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-ivory/40" />
                </div>
                <span className="text-xs text-muted-gray font-mono">about.js</span>
              </div>

              <div
                ref={codeBodyRef}
                className="p-6 font-mono text-xs sm:text-sm space-y-2.5 overflow-x-auto"
              >
                {codeLines.map((line, i) => (
                  <div
                    key={i}
                    data-code-line
                    className="flex items-center gap-4 whitespace-pre"
                  >
                    <span className="text-muted-gray/50 select-none text-xs w-5 text-right">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span
                        className={
                          i === 0 || i === codeLines.length - 1
                            ? "text-champagne"
                            : "text-muted-gray"
                        }
                      >
                        {line.keyPart}
                      </span>
                      <span className="text-ivory">{line.valPart}</span>
                      {i === codeLines.length - 1 && (
                        <span className="inline-block w-1.5 h-4 bg-champagne ml-1.5 align-middle animate-pulse" />
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-muted-gray/20 bg-ivory/[0.02] flex items-center justify-between gap-2">
              <span className="text-[11px] text-muted-gray font-mono">core.stack</span>
              <span className="text-xs font-mono text-champagne">
                MERN · Next.js · FastAPI · C++
              </span>
            </div>
          </div>
        </div>

        {/* Right: Pull-Quote + Bio + Sweeping Stat Tiles (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          <div data-gsap="scroll-card" className="space-y-4">
            <div className="border-l-2 border-champagne pl-5 sm:pl-6 py-1">
              <p className="text-base sm:text-lg text-ivory leading-relaxed">
                {leadSentence}
              </p>
            </div>

            {remainingBio && (
              <p className="text-muted-gray leading-relaxed text-sm sm:text-base lg:text-[17px]">
                {remainingBio}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "DSA Problems", value: "400+" },
              { label: "GFG Rank", value: "AIR 343" },
              { label: "Projects Built", value: "15+" },
              { label: "Availability", value: "Immediate" },
            ].map((item, i) => (
              <div
                key={i}
                data-gsap="scroll-card"
                className="glass-card rounded-xl p-5 hover:border-champagne/40 hover:-translate-y-1 transition-all group"
              >
                <div
                  ref={(el) => (statBarsRef.current[i] = el)}
                  className="h-0.5 w-7 bg-champagne/60 group-hover:w-full transition-all duration-300 mb-3"
                />
                <p className="text-xl sm:text-2xl font-bold text-ivory">
                  {item.value}
                </p>
                <p className="text-xs text-muted-gray mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
