import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { experience } from "../data/portfolio";

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-white">Professional Experience</h2>
          <p className="text-gray-500 text-sm mt-1">
            Where I've worked and what I've built
          </p>
        </div>

        {/* Timeline */}
        <div className="relative pl-6 border-l border-white/5">
          {experience.map((job, i) => (
            <div key={job.company} className="relative mb-8 last:mb-0">
              {/* Timeline dot */}
              <div className="absolute -left-[25px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#6c63ff] border-2 border-[#0d0d0f] shadow-[0_0_10px_#6c63ff88]" />

              <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 hover:border-[#6c63ff]/20 transition-all duration-300">
                {/* Header */}
                <div
                  className="flex items-start justify-between cursor-pointer"
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  <div>
                    <h3 className="text-white font-bold text-lg">{job.company}</h3>
                    <p className="text-[#6c63ff] text-sm font-medium mt-0.5">{job.role}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-gray-500">{job.duration}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-600" />
                      <span className="text-xs text-gray-500">{job.location}</span>
                    </div>
                  </div>
                  <button className="text-gray-500 hover:text-[#6c63ff] transition-colors mt-1">
                    {expanded === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                </div>

                {/* Expandable bullets */}
                {expanded === i && (
                  <ul className="mt-5 space-y-3 border-t border-white/5 pt-5">
                    {job.bullets.map((bullet, bi) => (
                      <li key={bi} className="flex gap-3 text-gray-400 text-sm leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#6c63ff] flex-shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
