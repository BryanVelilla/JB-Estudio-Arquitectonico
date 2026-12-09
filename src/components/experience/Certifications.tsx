"use client";

import { CERTIFICATIONS } from "@/lib/Constants";

interface CertificationsProps {
  isVisible: boolean;
}

export default function Certifications({ isVisible }: CertificationsProps) {
  return (
    <div className="flex flex-col gap-4">
      <p className="font-grandeur text-[9px] uppercase tracking-[0.4em] text-slate mb-6">
        Formación Académica
      </p>
      {CERTIFICATIONS.map((cert, i) => (
        <div
          key={i}
          className="group border border-bone/5 p-6 hover:border-crimson/20 transition-colors duration-500 relative overflow-hidden"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.4 + i * 0.1}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.4 + i * 0.1}s`,
          }}
        >
          <div className="absolute top-0 left-0 w-0 h-px bg-crimson group-hover:w-full transition-all duration-700" />

          <div className="flex items-start justify-between gap-4">
            <div>
              <h5
                className="font-beli font-light text-bone mb-1"
                style={{ fontSize: "clamp(1rem, 1.3vw, 1.15rem)" }}
              >
                {cert.title}
              </h5>
              <p className="font-grandeur text-[11px] text-slate/60 tracking-wider">
                {cert.institution}
              </p>
            </div>
            <span className="font-grandeur text-[11px] text-crimson/60 tracking-widest shrink-0 mt-0.5">
              {cert.year}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}