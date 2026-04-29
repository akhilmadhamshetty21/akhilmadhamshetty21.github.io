import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { personal } from "../data/portfolio";

const roles = [
  "Senior Software Developer",
  "Full Stack Engineer",

];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden"
    >
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6c63ff]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#6c63ff]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center gap-6 max-w-2xl">
        {/* Avatar */}
        <div className="relative animate-float">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#6c63ff] to-[#a78bfa] p-0.5 animate-glow">
            <img
              src="/profile-photo.jpg"
              alt="Akhil Madhamshetty"
              className="w-full h-full rounded-full object-cover object-top"
            />
          </div>

        </div>

        {/* Greeting */}
        <div className="fade-in-up" style={{ animationDelay: "0.1s" }}>

          <h1 className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            {personal.firstName}{" "}
            <span className="text-[#6c63ff]">Madhamshetty</span>
          </h1>
        </div>

        {/* Typewriter role */}
        <div
          className="fade-in-up bg-[#6c63ff] rounded-xl px-6 py-3 min-w-[280px] sm:min-w-[360px]"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="text-white font-semibold text-lg sm:text-xl tracking-wide">
            {displayed}
            <span className="inline-block w-0.5 h-5 bg-white ml-0.5 align-middle animate-[typing-cursor_1s_step-end_infinite]" />
          </span>
        </div>

        {/* Tagline */}
        <p
          className="fade-in-up text-gray-400 italic text-base sm:text-lg max-w-md leading-relaxed"
          style={{ animationDelay: "0.3s" }}
        >
          " {personal.tagline} "
        </p>

        {/* CTA buttons */}
        <div
          className="fade-in-up flex flex-wrap items-center justify-center gap-3 mt-2"
          style={{ animationDelay: "0.4s" }}
        >
          <a
            href={personal.socials.email}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#6c63ff] text-white font-semibold text-sm hover:bg-[#5a52e0] transition-all hover:shadow-lg hover:shadow-[#6c63ff]/30 hover:-translate-y-0.5"
          >
            Get in touch <ArrowRight size={15} />
          </a>
          <a
            href="#projects"
            className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/10 text-gray-300 text-sm hover:border-[#6c63ff]/50 hover:text-white transition-all hover:-translate-y-0.5"
          >
            <Sparkles size={14} className="text-[#6c63ff]" />
            View my work
          </a>
        </div>

        {/* Available badge */}
        <div
          className="fade-in-up flex items-center gap-2 text-sm text-green-400 bg-green-400/10 border border-green-400/20 px-4 py-1.5 rounded-full"
          style={{ animationDelay: "0.5s" }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for collaborations
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
        <span className="text-xs text-gray-500 tracking-widest uppercase">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-500 to-transparent" />
      </div>
    </section>
  );
}
