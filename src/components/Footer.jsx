import { CONTACT } from "../Data.js";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { NAV_PAGES } from "../routes/navConfig";
import { useSmoothScroll } from "../context/SmoothScrollContext";

const Footer = () => {
  const { scrollTo, scrollToTop } = useSmoothScroll();

  const handleLinkClick = (id) => {
    if (id === "home") {
      scrollToTop(false);
    } else {
      scrollTo(`#${id}`, { offset: -80, duration: 1.15 });
    }
  };

  return (
    <footer className="relative z-10 border-t border-muted-gray/20 py-7">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="text-center lg:text-left">
          <p className="text-sm font-semibold text-ivory tracking-wide">Sheikh Waseem</p>
          <p className="text-xs text-champagne mt-0.5">
            Software Developer · {CONTACT.availability}
          </p>
        </div>

        {/* Quick Section Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {NAV_PAGES.map((page) => (
            <button
              key={page.id}
              type="button"
              onClick={() => handleLinkClick(page.id)}
              className="text-xs text-muted-gray hover:text-champagne transition-colors"
            >
              {page.label}
            </button>
          ))}
        </div>

        {/* Social */}
        <div className="flex items-center gap-5 text-muted-gray text-base">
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
              className="hover:text-champagne hover:scale-110 transition-all"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
