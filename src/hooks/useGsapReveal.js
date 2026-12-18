import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Optimized GPU-composited GSAP reveal hook for page/section containers.
 * Uses force3D + clearProps so transforms never block position: sticky.
 */
export const useGsapReveal = (containerRef, deps = []) => {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const heroItems = el.querySelectorAll('[data-gsap="hero"]');
      if (heroItems.length) {
        gsap.fromTo(
          heroItems,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: "power3.out",
            force3D: true,
            clearProps: "transform",
          }
        );
      }

      const scrollCards = el.querySelectorAll('[data-gsap="scroll-card"]');
      if (scrollCards.length) {
        gsap.set(scrollCards, { opacity: 0, y: 22 });
        ScrollTrigger.batch(scrollCards, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.82,
              stagger: 0.08,
              ease: "power2.out",
              force3D: true,
              clearProps: "transform",
            }),
        });
      }

      const linesX = el.querySelectorAll('[data-gsap="line-x"]');
      linesX.forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: "power2.out",
            transformOrigin: "left center",
            force3D: true,
            scrollTrigger: {
              trigger: line,
              start: "top 94%",
              once: true,
            },
          }
        );
      });

      const linesY = el.querySelectorAll('[data-gsap="line-y"]');
      linesY.forEach((line) => {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.0,
            ease: "power2.inOut",
            transformOrigin: "top center",
            force3D: true,
            scrollTrigger: {
              trigger: line,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};
