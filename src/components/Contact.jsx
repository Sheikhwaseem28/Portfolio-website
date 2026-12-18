import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTACT } from "../Data.js";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaLinkedin, FaGithub, FaArrowRight } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import SectionHeader from "./SectionHeader";
import { useGsapReveal } from "../hooks/useGsapReveal";
import { useSmoothScroll } from "../context/SmoothScrollContext";

gsap.registerPlugin(ScrollTrigger);

const handleEmailClick = () => {
  try {
    window.location.href = `mailto:${CONTACT.email}`;
  } catch {
    navigator.clipboard.writeText(CONTACT.email).then(() =>
      alert(`Email copied: ${CONTACT.email}`)
    );
  }
};

export const Contact = () => {
  const sectionRef = useRef(null);
  const monolithsRef = useRef(null);
  const { scrollTo } = useSmoothScroll();
  useGsapReveal(sectionRef);

  useEffect(() => {
    const grid = monolithsRef.current;
    if (!grid) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = grid.querySelectorAll("[data-contact-card]");
      if (cards.length) {
        gsap.set(cards, { opacity: 0, y: 24, rotationY: -8, transformPerspective: 900 });
        ScrollTrigger.batch(cards, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              rotationY: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: "power3.out",
              force3D: true,
              clearProps: "transform",
            }),
        });
      }
    }, grid);

    return () => ctx.revert();
  }, []);

  const cards = [
    { Icon: FaMapMarkerAlt, label: "Location", value: CONTACT.address, link: null },
    { Icon: FaPhoneAlt, label: "Phone", value: CONTACT.phoneNo, link: `tel:${CONTACT.phoneNo}` },
    {
      Icon: FaEnvelope,
      label: "Email",
      value: CONTACT.email,
      link: `mailto:${CONTACT.email}`,
      onClick: handleEmailClick,
    },
  ];

  return (
    <section ref={sectionRef} id="contact" className="py-8 md:py-12">
      <div data-gsap="hero">
        <SectionHeader title="Contact" accent="Me" />
      </div>

      {/* 3-Column Domino Monoliths */}
      <div
        ref={monolithsRef}
        className="w-full grid grid-cols-1 md:grid-cols-3 gap-5 mb-5"
      >
        {cards.map(({ Icon, label, value, link, onClick }, i) => (
          <div
            key={i}
            data-contact-card
            className="glass-card rounded-3xl p-6 sm:p-8 hover:border-champagne/45 hover:-translate-y-1 transition-all group relative overflow-hidden flex flex-col justify-between gap-6"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none select-none text-6xl font-bold text-champagne/[0.08] group-hover:text-champagne/[0.16] transition-colors absolute top-3 right-5 leading-none"
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <div className="w-12 h-12 rounded-2xl bg-champagne/10 border border-champagne/25 flex items-center justify-center flex-shrink-0 group-hover:bg-champagne group-hover:text-obsidian text-champagne transition-all">
              <Icon className="text-lg" />
            </div>

            <div>
              <p className="text-[11px] text-champagne font-mono uppercase tracking-widest mb-1.5">
                {label}
              </p>
              {link ? (
                <a
                  href={link}
                  onClick={
                    onClick
                      ? (e) => {
                          e.preventDefault();
                          onClick();
                        }
                      : undefined
                  }
                  className="text-sm sm:text-base text-ivory hover:text-champagne transition-colors break-all font-medium"
                >
                  {value}
                </a>
              ) : (
                <p className="text-sm sm:text-base text-ivory break-all font-medium">
                  {value}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Social & Direct Action Bar */}
      <div
        data-gsap="scroll-card"
        className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-ivory">
            Open to new projects, full-time roles & collaborations.
          </h3>
          <p className="text-muted-gray text-sm">
            {CONTACT.availability} · Connect across platforms or send an inquiry below.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {[
            { Icon: FaLinkedin, href: CONTACT.linkedin, label: "LinkedIn" },
            { Icon: FaGithub, href: CONTACT.github, label: "GitHub" },
            { Icon: SiLeetcode, href: CONTACT.leetcode, label: "LeetCode" },
          ].map(({ Icon, href, label }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-11 h-11 rounded-xl bg-ivory/[0.04] border border-muted-gray/25 flex items-center justify-center text-muted-gray hover:text-champagne hover:border-champagne/50 hover:scale-110 transition-all text-lg"
            >
              <Icon />
            </a>
          ))}

          <button
            type="button"
            onClick={() => scrollTo("#message", { offset: -80, duration: 1.45 })}
            className="inline-flex items-center gap-2.5 bg-champagne text-obsidian font-semibold text-sm px-6 py-3 rounded-full hover:bg-ivory transition-all"
          >
            Send a Message
            <FaArrowRight className="text-xs" />
          </button>
        </div>
      </div>
    </section>
  );
};
