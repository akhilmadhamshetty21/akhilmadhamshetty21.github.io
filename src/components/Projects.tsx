import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-white">My Projects</h2>
          <p className="text-gray-500 text-sm mt-1">
            Things I've built and shipped
          </p>
        </div>

        <div className="space-y-6">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group relative bg-white/[0.03] border border-white/5 rounded-2xl p-6 hover:border-[#6c63ff]/30 hover:bg-[#6c63ff]/[0.04] transition-all duration-300"
            >
              {/* Live badge */}
              {project.live && (
                <div className="absolute top-5 right-5 flex items-center gap-1.5 text-xs text-green-400 bg-green-400/10 border border-green-400/20 px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Live
                </div>
              )}

              <div className="flex gap-6 items-start">
                {/* Folder icon */}
                <div
                  className="w-16 h-16 rounded-xl flex-shrink-0 flex items-center justify-center text-2xl"
                  style={{ background: `${project.color}22`, border: `1px solid ${project.color}33` }}
                >
                  <span style={{ color: project.color }}>📁</span>
                </div>

                <div className="flex-1 min-w-0 pr-16">
                  <h3 className="text-white font-bold text-lg mb-1">
                    <span style={{ color: project.color }}>{project.name}</span>
                    {" — "}
                    <span className="text-white">{project.tagline}</span>
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-gray-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-gray-400 text-sm hover:border-white/30 hover:text-white transition-all"
                      >
                        <GithubIcon size={14} /> View on GitHub
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#6c63ff]/30 text-[#6c63ff] text-sm hover:bg-[#6c63ff]/10 transition-all"
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More projects placeholder */}
        <div className="mt-8 text-center">
          <a
            href={`https://github.com/akhilmadhamshetty21`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#6c63ff] transition-colors"
          >
            <GithubIcon size={14} />
            More projects on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}
