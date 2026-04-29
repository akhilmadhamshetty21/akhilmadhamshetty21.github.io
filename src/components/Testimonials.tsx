import { Quote } from "lucide-react";
import { LinkedinIcon } from "./Icons";
import { testimonials } from "../data/portfolio";

export default function Testimonials() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-white">What People Say</h2>
          <p className="text-gray-500 text-sm mt-1">
            Words from colleagues who've worked with me
          </p>
        </div>

        <div className="grid md:grid-cols-1 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative bg-white/[0.03] border border-white/5 rounded-2xl p-8 hover:border-[#6c63ff]/20 transition-all duration-300 max-w-3xl"
            >
              {/* Quote icon */}
              <Quote
                size={36}
                className="absolute top-6 right-6 text-[#6c63ff]/15"
              />

              {/* Avatar + info */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6c63ff] to-[#a78bfa] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-white font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{t.role}</p>
                  <a
                    href={t.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#6c63ff] hover:underline mt-0.5"
                  >
                    <LinkedinIcon size={11} /> View on LinkedIn
                  </a>
                </div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed italic">
                "{t.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
