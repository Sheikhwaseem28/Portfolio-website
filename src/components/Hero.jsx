import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { HERO_CONTENT } from "../Data.js";
import { FaDownload, FaArrowRight } from "react-icons/fa";
import { SiReact, SiNodedotjs, SiMongodb, SiTailwindcss, SiJavascript, SiExpress } from "react-icons/si";
import resumePDF from "./Sheikh_Waseem_Resume.pdf";
import { useGsapReveal } from "../hooks/useGsapReveal";
import { useSmoothScroll } from "../context/SmoothScrollContext";

const techIcons = [
  { Icon: SiReact, label: "React" },
  { Icon: SiNodedotjs, label: "Node.js" },
  { Icon: SiMongodb, label: "MongoDB" },
  { Icon: SiTailwindcss, label: "Tailwind" },
  { Icon: SiJavascript, label: "JavaScript" },
  { Icon: SiExpress, label: "Express" },
];

const heroStats = [
  { target: 400, prefix: "", suffix: "+", label: "Problems Solved" },
  { target: 15, prefix: "", suffix: "+", label: "Projects Built" },
  { target: 343, prefix: "AIR ", suffix: "", label: "GFG Ranking" },
];

const Hero = () => {
  const sectionRef = useRef(null);
  const floatRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const orbitStageRef = useRef(null);
  const statRefs = useRef([]);
  const [hoveredTech, setHoveredTech] = useState(null);
  const { scrollTo } = useSmoothScroll();

  useGsapReveal(sectionRef);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (floatRef.current) {
        gsap.to(floatRef.current, {
          y: -12,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      if (outerRingRef.current) {
        gsap.to(outerRingRef.current, {
          rotation: 360,
          duration: 42,
          repeat: -1,
          ease: "none",
        });
      }
      if (innerRingRef.current) {
        gsap.to(innerRingRef.current, {
          rotation: -360,
          duration: 30,
          repeat: -1,
          ease: "none",
        });
      }

      // Count-up stats animation
      heroStats.forEach((stat, i) => {
        const el = statRefs.current[i];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.target,
          duration: 1.5,
          delay: 0.35 + i * 0.12,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${stat.prefix}${Math.round(counter.val)}${stat.suffix}`;
          },
        });
      });

      // Subtle 3D tilt parallax on orbital emblem with fine pointer
      const stage = orbitStageRef.current;
      if (stage && window.matchMedia("(pointer: fine)").matches) {
        gsap.set(stage, { transformPerspective: 800 });
        const rotX = gsap.quickTo(stage, "rotationX", { duration: 0.5, ease: "power3.out" });
        const rotY = gsap.quickTo(stage, "rotationY", { duration: 0.5, ease: "power3.out" });

        const handleMove = (e) => {
          const rect = stage.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
          const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
          rotY(Math.max(-1, Math.min(1, dx)) * 7);
          rotX(Math.max(-1, Math.min(1, -dy)) * 7);
        };
        const handleLeave = () => {
          rotX(0);
          rotY(0);
        };
        stage.addEventListener("mousemove", handleMove, { passive: true });
        stage.addEventListener("mouseleave", handleLeave);
        return () => {
          stage.removeEventListener("mousemove", handleMove);
          stage.removeEventListener("mouseleave", handleLeave);
        };
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleResumeDownload = () => {
    const link = document.createElement("a");
    link.href = resumePDF;
    link.download = "Sheikh_Waseem_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section ref={sectionRef} id="home" className="flex items-center relative">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 xl:gap-12 pt-24 pb-10 lg:pt-28 lg:pb-12">
        {/* ── Left Content (7 cols) ─────────────────── */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <h1
            data-gsap="hero"
            className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-ivory leading-tight mb-3 md:mb-4"
          >
            Sheikh Waseem
          </h1>

          <div data-gsap="hero" className="mb-5">
            <span className="shimmer-text text-xl sm:text-2xl font-medium tracking-wide">
              Software Developer
            </span>
          </div>

          <p
            data-gsap="hero"
            className="max-w-2xl text-muted-gray text-sm sm:text-base lg:text-[17px] leading-relaxed mb-6"
          >
            {HERO_CONTENT}
          </p>

          <div
            data-gsap="hero"
            className="flex flex-wrap justify-center lg:justify-start gap-4"
          >
            <button
              onClick={handleResumeDownload}
              className="flex items-center gap-2.5 bg-champagne text-obsidian font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-ivory hover:scale-[1.03] active:scale-[0.98] transition-all shadow-lg shadow-obsidian/50"
            >
              <FaDownload className="text-xs" />
              Download Resume
            </button>

            <button
              type="button"
              onClick={() => scrollTo("#contact", { offset: -80, duration: 1.45 })}
              className="flex items-center gap-2.5 border border-champagne/40 text-ivory font-medium text-sm px-7 py-3.5 rounded-full hover:bg-champagne/10 hover:border-champagne hover:scale-[1.03] active:scale-[0.98] transition-all"
            >
              Let's Talk
              <FaArrowRight className="text-xs text-champagne" />
            </button>
          </div>

          {/* Count-up Architectural Stat Strip */}
          <div
            data-gsap="hero"
            className="w-full max-w-2xl grid grid-cols-3 divide-x divide-muted-gray/20 mt-8 pt-6 border-t border-muted-gray/20"
          >
            {heroStats.map((stat, i) => (
              <div key={i} className="px-3 first:pl-0 text-center lg:text-left">
                <p
                  ref={(el) => (statRefs.current[i] = el)}
                  className="text-2xl font-bold text-ivory"
                >
                  {stat.prefix}
                  {stat.target}
                  {stat.suffix}
                </p>
                <p className="text-xs text-muted-gray mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right 3D Interactive Kinetic Crest (5 cols) ──────────── */}
        <div
          data-gsap="hero"
          className="lg:col-span-5 flex items-center justify-center lg:pr-8 xl:pr-14 relative"
        >
          <div className="absolute w-80 h-80 sm:w-[26rem] sm:h-[26rem] rounded-full champagne-glow pointer-events-none" />

          <div
            ref={orbitStageRef}
            className="relative w-72 h-72 sm:w-80 sm:h-80 xl:w-[25rem] xl:h-[25rem] [--orbit-r:122px] sm:[--orbit-r:146px] xl:[--orbit-r:172px] will-change-transform"
          >
            <div
              ref={outerRingRef}
              className="absolute inset-0 rounded-full border border-dashed border-champagne/40 will-change-transform"
            />
            <div
              ref={innerRingRef}
              className="absolute inset-5 rounded-full border border-muted-gray/30 will-change-transform"
            />
            <div className="absolute inset-14 rounded-full border border-champagne/15 pointer-events-none" />

            <div
              ref={floatRef}
              className="absolute inset-0 flex items-center justify-center will-change-transform"
            >
              <div className="text-center select-none px-4">
                <p className="text-6xl sm:text-7xl font-thin text-ivory/90 leading-none">
                  &lt;/&gt;
                </p>
                <p className="text-[11px] sm:text-xs text-champagne mt-2.5 tracking-[0.22em] font-mono uppercase transition-all">
                  {hoveredTech || "SOFTWARE DEVELOPER"}
                </p>
              </div>
            </div>

            {techIcons.map(({ Icon, label }, i) => {
              const angle = (i / techIcons.length) * 360;
              const rad = (angle * Math.PI) / 180;
              const cosVal = Math.cos(rad).toFixed(4);
              const sinVal = Math.sin(rad).toFixed(4);
              return (
                <div
                  key={label}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: `translate(calc(-50% + ${cosVal} * var(--orbit-r)), calc(-50% + ${sinVal} * var(--orbit-r)))`,
                  }}
                >
                  <div
                    onMouseEnter={() => setHoveredTech(label)}
                    onMouseLeave={() => setHoveredTech(null)}
                    className="w-11 h-11 xl:w-12 xl:h-12 rounded-2xl bg-obsidian border border-champagne/30 flex items-center justify-center text-muted-gray hover:text-champagne hover:border-champagne hover:scale-125 transition-all shadow-lg shadow-obsidian/70 cursor-pointer"
                    title={label}
                  >
                    <Icon className="text-lg" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
