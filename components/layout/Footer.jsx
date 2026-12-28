// Footer: one light block that closes every page the way the hero opens it.
// The name once, in full black with its gold stop; every destination
// once; then a single rail for the legal lines.
//
// Nothing here repeats. The full disclaimer lives on /legal, so the footer
// carries only the sentence a visitor needs.

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { footerColumns, legalLinks } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import SocialLinks from "@/components/shared/SocialLinks";

const hasSocials = Object.values(siteConfig.socials).some((url) => url?.trim());

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-alabaster text-ink">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 md:pt-20 lg:px-8">
        {/* The gold stop stays on the surname's line, so the two never part. */}
        <p className="font-display text-[clamp(2.75rem,7.6vw,6.25rem)] leading-[0.95] font-extrabold tracking-[-0.045em]">
          Opeyemi T.{" "}
          <span className="whitespace-nowrap">
            Ojurongbe<span className="text-gold">.</span>
          </span>
        </p>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-ink/15 pt-10 md:mt-14 md:pt-12 lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-x-12">
          <div className="col-span-2 lg:col-span-1">
            <p className="text-[15px] leading-relaxed text-slate">
              {siteConfig.roles.map((role) => (
                <span key={role} className="block">
                  {role}
                </span>
              ))}
              <span className="block">{siteConfig.location}</span>
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group mt-6 inline-flex items-center gap-2 border-b border-gold pb-1 text-base font-semibold transition-colors hover:text-gold-ink sm:text-lg"
            >
              {siteConfig.email}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 text-gold-ink transition-transform duration-300 group-hover:rotate-45"
              />
            </a>
            {hasSocials && <SocialLinks className="mt-8 flex-wrap gap-3" />}
          </div>

          {footerColumns.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="text-[11px] font-bold uppercase tracking-[0.26em] text-gold-ink">
                {column.heading}
              </h2>
              <ul className="mt-4 space-y-1">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-block py-1.5 text-[15px] font-medium transition-colors hover:text-gold-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-ink/15 pt-6 text-xs leading-relaxed text-slate lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Views published
            here are his own.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="inline-block py-1.5 transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
