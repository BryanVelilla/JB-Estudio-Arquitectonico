"use client";

export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
      <div className="relative w-5 h-8 border border-bone/20 rounded-full flex items-start justify-center pt-1.5">
        <div className="w-0.5 h-2 bg-crimson rounded-full animate-bounce" />
      </div>
      <p className="font-grandeur text-[9px] uppercase tracking-[0.4em] text-slate/50">
        Scroll
      </p>
    </div>
  );
}