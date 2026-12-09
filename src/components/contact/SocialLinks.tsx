const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
  { label: "Houzz", href: "https://houzz.com" },
];

export default function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-6">
      {socials.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-grandeur text-[11px] uppercase tracking-[0.3em] text-slate/40 hover:text-crimson transition-colors duration-300 relative group"
          data-hover
        >
          {label}
          <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-crimson transition-all duration-300 group-hover:w-full" />
        </a>
      ))}
    </div>
  );
}