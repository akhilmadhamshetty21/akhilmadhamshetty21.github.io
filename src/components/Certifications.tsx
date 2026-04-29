import { BadgeCheck } from "lucide-react";
import { certifications } from "../data/portfolio";

export default function Certifications() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-white">Certifications</h2>
          <p className="text-gray-500 text-sm mt-1">
            Industry-recognized credentials
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="group flex items-center gap-5 bg-white/[0.03] border border-white/5 rounded-2xl p-5 hover:border-[#6c63ff]/30 hover:bg-[#6c63ff]/[0.04] transition-all duration-300"
            >
              {/* Logo */}
              <div
                className="w-14 h-14 rounded-xl flex-shrink-0 flex items-center justify-center"
                style={{ background: `${cert.color}18`, border: `1px solid ${cert.color}33` }}
              >
                <img
                  src={cert.logo}
                  alt={cert.issuer}
                  className="w-8 h-8 object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="text-white font-semibold text-sm leading-snug">
                    {cert.title}
                  </p>
                  <BadgeCheck size={15} className="text-[#6c63ff] flex-shrink-0" />
                </div>
                <p className="text-gray-400 text-xs mt-0.5">{cert.subtitle}</p>
                <p className="text-gray-600 text-xs mt-1">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
