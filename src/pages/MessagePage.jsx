import { useRef, useEffect, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTACT } from "../Data.js";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaLinkedin, FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import SectionHeader from "../components/SectionHeader";
import ContactForm from "../components/ContactForm";
import { useGsapReveal } from "../hooks/useGsapReveal";

gsap.registerPlugin(ScrollTrigger);

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-32">
    <div className="animate-spin rounded-full h-10 w-10 border-t border-b border-champagne/60" />
  </div>
);

const MessagePage = () => {
  const sectionRef = useRef(null);
  const splitRef = useRef(null);
  useGsapReveal(sectionRef);

  useEffect(() => {
    const split = splitRef.current;
    if (!split) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const left = split.querySelector("[data-msg-left]");
      const right = split.querySelector("[data-msg-right]");
      if (left) {
        gsap.fromTo(
          left,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: split, start: "top 88%", once: true },
          }
        );
      }
      if (right) {
        gsap.fromTo(
          right,
          { opacity: 0, x: 24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: split, start: "top 88%", once: true },
          }
        );
      }
    }, split);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="message" className="py-8 md:py-12">
      <div data-gsap="hero">
        <SectionHeader title="Send Me a" accent="Message" />
      </div>

      <div
        ref={splitRef}
        className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        {/* Left Studio Invite Panel (5 cols) */}
        <div
          data-msg-left
          className="lg:col-span-5 glass-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-8 relative overflow-hidden"
        >
          <div className="absolute -top-24 -left-24 w-56 h-56 rounded-full champagne-glow pointer-events-none" />

          <div className="relative z-10 space-y-5">
            <h3 className="text-2xl sm:text-3xl font-bold text-ivory leading-snug">
              Let's build something{" "}
              <span className="text-champagne font-light">impactful</span>{" "}
              together.
            </h3>

            <p className="text-muted-gray text-sm sm:text-base leading-relaxed">
              Share project details, role opportunities, or technical questions using the form and I will respond promptly.
            </p>

            <div className="space-y-3.5 pt-3 text-sm">
              <div className="flex items-center gap-3 text-muted-gray">
                <FaMapMarkerAlt className="text-champagne flex-shrink-0" />
                <span>{CONTACT.address}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-gray">
                <FaPhoneAlt className="text-champagne flex-shrink-0" />
                <a href={`tel:${CONTACT.phoneNo}`} className="hover:text-ivory transition-colors">
                  {CONTACT.phoneNo}
                </a>
              </div>
              <div className="flex items-center gap-3 text-muted-gray">
                <FaEnvelope className="text-champagne flex-shrink-0" />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-ivory transition-colors break-all"
                >
                  {CONTACT.email}
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-6 border-t border-muted-gray/20 flex items-center justify-between gap-4">
            <span className="text-xs font-mono text-champagne">
              {CONTACT.availability}
            </span>
            <div className="flex items-center gap-3">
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
                  className="w-10 h-10 rounded-xl bg-ivory/[0.04] border border-muted-gray/25 flex items-center justify-center text-muted-gray hover:text-champagne hover:border-champagne/50 hover:scale-110 transition-all text-base"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Form Panel (7 cols) */}
        <div
          data-msg-right
          className="lg:col-span-7 glass-card rounded-3xl p-7 sm:p-9"
        >
          <Suspense fallback={<LoadingSpinner />}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
};

export default MessagePage;
