import { useState, useEffect, useRef } from "react";
import logo from "../assets/w.png";
import { FaLinkedin, FaGithub, FaBars, FaTimes } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_PAGES } from "../routes/navConfig";
import { useSmoothScroll } from "../context/SmoothScrollContext";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isNavigatingRef = useRef(false);
  const navTimerRef = useRef(null);
  const { scrollTo, scrollToTop } = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (isNavigatingRef.current) return;
      const current = NAV_PAGES.find((item) => {
        const el = document.getElementById(item.id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 140 && rect.bottom >= 140;
      });
      if (current) setActiveSection(current.id);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    isNavigatingRef.current = true;
    if (navTimerRef.current) clearTimeout(navTimerRef.current);
    navTimerRef.current = setTimeout(() => {
      isNavigatingRef.current = false;
    }, 1500);

    if (id === "home") {
      scrollToTop(false);
      return;
    }
    scrollTo(`#${id}`, {
      offset: -80,
      duration: 1.45,
      onComplete: () => {
        isNavigatingRef.current = false;
      },
    });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-obsidian/90 backdrop-blur-md border-b border-muted-gray/20"
          : "bg-obsidian/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <motion.img
            whileHover={{ scale: 1.08, rotate: 5 }}
            transition={{ duration: 0.3 }}
            className="w-11 lg:w-12 cursor-pointer flex-shrink-0 [filter:sepia(18%)_saturate(85%)_brightness(96%)]"
            src={logo}
            alt="logo"
            onClick={() => scrollToSection("home")}
          />

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {NAV_PAGES.map((item, i) => {
              const isActive = activeSection === item.id;
              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                  onClick={() => scrollToSection(item.id)}
                  whileHover={{ y: -1 }}
                  className={`relative whitespace-nowrap text-xs xl:text-sm font-medium tracking-wide transition-colors duration-200 py-1 ${
                    isActive
                      ? "text-ivory"
                      : "text-muted-gray hover:text-champagne"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-champagne rounded-full"
                      initial={false}
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Social Links */}
          <div className="hidden lg:flex items-center gap-4 text-lg text-muted-gray flex-shrink-0">
            {[
              { href: "https://www.linkedin.com/in/sheikh-waseem/", Icon: FaLinkedin, label: "LinkedIn" },
              { href: "https://github.com/Sheikhwaseem28", Icon: FaGithub, label: "GitHub" },
              { href: "https://leetcode.com/u/sheikhwaseem/", Icon: SiLeetcode, label: "LeetCode" },
            ].map(({ href, Icon, label }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.45 + i * 0.08, type: "spring" }}
                whileHover={{ scale: 1.25, color: "#C6A66B" }}
                whileTap={{ scale: 0.9 }}
                className="hover:text-champagne transition-colors"
              >
                <Icon />
              </motion.a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="lg:hidden text-xl text-champagne z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {mobileMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FaTimes />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FaBars />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28 }}
              className="lg:hidden mt-4 overflow-hidden"
            >
              <div className="glass-card rounded-2xl p-4 space-y-1">
                {NAV_PAGES.map((item, i) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ delay: i * 0.03 }}
                      onClick={() => scrollToSection(item.id)}
                      className={`flex items-center justify-between w-full text-left py-2.5 px-4 rounded-xl text-sm transition-colors ${
                        isActive
                          ? "bg-champagne/15 text-champagne font-medium"
                          : "text-muted-gray hover:bg-ivory/5 hover:text-ivory"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] font-mono text-muted-gray">
                        {item.index}
                      </span>
                    </motion.button>
                  );
                })}

                <div className="flex justify-center gap-6 text-lg pt-3 border-t border-muted-gray/20 mt-2">
                  {[
                    { href: "https://www.linkedin.com/in/sheikh-waseem/", Icon: FaLinkedin, label: "LinkedIn" },
                    { href: "https://github.com/Sheikhwaseem28", Icon: FaGithub, label: "GitHub" },
                    { href: "https://leetcode.com/u/sheikhwaseem/", Icon: SiLeetcode, label: "LeetCode" },
                  ].map(({ href, Icon, label }, i) => (
                    <motion.a
                      key={i}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      whileHover={{ scale: 1.2 }}
                      className="text-muted-gray hover:text-champagne transition-colors"
                    >
                      <Icon />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
