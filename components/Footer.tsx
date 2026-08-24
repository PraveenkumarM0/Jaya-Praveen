import { Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container-shell flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="text-xl" style={{ fontFamily: "var(--font-display)" }}>
            JP<span className="text-accent-bright">.</span>
          </span>
          <span className="text-text-tertiary text-sm hidden sm:inline">
            Designed &amp; Built by Jayapraveen
          </span>
        </div>

        <div className="flex items-center gap-5">
          {[
            { icon: Phone, href: "tel:+916385757174", label: "Phone" },
            { icon: Mail, href: "mailto:jayapraveen0704@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              data-cursor="link"
              aria-label={label}
              className="text-text-tertiary hover:text-accent-bright transition-colors"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>

        <p className="text-text-tertiary text-xs">
          © 2026 Jayapraveen. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
