import { useEffect, useRef } from "react";
import gsap from "gsap";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import { Experience } from "./components/Experience";
import { Achievements } from "./components/Achievements";
import Education from "./components/Education";
import { Contact } from "./components/Contact";
import MessagePage from "./pages/MessagePage";
import ScrollProgress from "./components/ScrollProgress";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import { SmoothScrollProvider } from "./context/SmoothScrollContext";

function App() {
  const glowRef = useRef(null);

  // GPU-composited cursor glow via gsap.quickTo (fine pointer devices only)
  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const glow = glowRef.current;

    if (!isFinePointer || prefersReducedMotion || !glow) return;

    gsap.set(glow, { xPercent: -50, yPercent: -50, opacity: 1 });
    const xTo = gsap.quickTo(glow, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(glow, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <SmoothScrollProvider>
      <div className="relative bg-obsidian text-ivory antialiased min-h-screen flex flex-col">
        {/* Compositor-driven cursor glow */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="cursor-glow will-change-transform opacity-0"
          style={{ top: 0, left: 0 }}
        />

        <ScrollProgress />
        <BackToTop />

        {/* Full-width navbar */}
        <Navbar />

        {/* Combined full-width page content */}
        <main className="relative z-10 flex-1 w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <Education />
          <Contact />
          <MessagePage />
        </main>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}

export default App;
