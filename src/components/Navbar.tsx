import { useState, useEffect } from "react";
import { Mail, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { personal } from "../data/portfolio";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Update active nav item based on which section is in view
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            const match = navLinks.find((l) => l.href === `#${id}`);
            if (match) setActive(match.label);
          }
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
        scrolled ? "w-[90%] max-w-3xl" : "w-[85%] max-w-2xl"
      }`}
    >
      <div
        className={`flex items-center justify-between px-5 py-3 rounded-full border transition-all duration-300 ${
          scrolled
            ? "bg-[#111115]/90 backdrop-blur-xl border-white/10 shadow-2xl shadow-black/50"
            : "bg-[#111115]/70 backdrop-blur-md border-white/5"
        }`}
      >
        {/* Logo */}
        <span className="text-sm font-bold text-white tracking-wide hidden sm:block">
          AM
        </span>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                active === link.label
                  ? "bg-[#6c63ff] text-white shadow-md shadow-[#6c63ff]/30"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Social icons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon size={17} />
          </a>
          <a
            href={personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#6c63ff] transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={17} />
          </a>
          <a
            href={personal.socials.email}
            className="text-gray-400 hover:text-[#6c63ff] transition-colors"
            aria-label="Email"
          >
            <Mail size={17} />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden mt-2 bg-[#111115]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex flex-col gap-2 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => { setActive(link.label); setMenuOpen(false); }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                active === link.label
                  ? "bg-[#6c63ff] text-white"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-4 px-4 pt-2 border-t border-white/10 mt-1">
            <a href={personal.socials.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
              <GithubIcon size={17} />
            </a>
            <a href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#6c63ff]">
              <LinkedinIcon size={17} />
            </a>
            <a href={personal.socials.email} className="text-gray-400 hover:text-[#6c63ff]">
              <Mail size={17} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
