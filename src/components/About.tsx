import { GithubIcon, LinkedinIcon } from "./Icons";
import { personal } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">About Me</h2>
            <div className="space-y-4">
              {personal.about.map((para, i) => (
                <p key={i} className="text-gray-400 leading-relaxed text-sm">
                  {para}
                </p>
              ))}
            </div>

            <div className="flex items-center gap-4 mt-8">
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#6c63ff]/30 text-[#6c63ff] text-sm hover:bg-[#6c63ff]/10 transition-all"
              >
                <LinkedinIcon size={14} /> LinkedIn
              </a>
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-gray-400 text-sm hover:border-white/30 hover:text-white transition-all"
              >
                <GithubIcon size={14} /> GitHub
              </a>
            </div>
          </div>

          {/* Stats card */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "9+", label: "Years of Experience" },
              { value: "20+", label: "Web Apps Built" },
              { value: "1M+", label: "Containers Monitored" },
              { value: "MS", label: "Computer Science, UNCC" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/[0.03] border border-white/5 rounded-2xl p-5 hover:border-[#6c63ff]/30 hover:bg-[#6c63ff]/5 transition-all duration-300 group"
              >
                <div className="text-3xl font-extrabold text-[#6c63ff] group-hover:scale-105 transition-transform">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 mt-1 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
